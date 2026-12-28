import { ADMIN_PIN } from "../../../lib/independenceCupStore";
import {
  NEWS_CATEGORIES,
  estimateReadTime,
  readArticles,
  sanitizeHtml,
  slugify,
  stripHtml,
  writeArticles,
} from "../../../lib/newsStore";

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "8mb",
    },
  },
};

function isAdmin(req) {
  const pin = req.headers["x-admin-pin"];
  return typeof pin === "string" && pin.trim() === ADMIN_PIN;
}

export default function handler(req, res) {
  if (req.method === "GET") {
    const articles = readArticles().sort(
      (a, b) =>
        new Date(b.publishedAt || 0).getTime() -
        new Date(a.publishedAt || 0).getTime()
    );
    return res.status(200).json({ articles, categories: NEWS_CATEGORIES });
  }

  if (req.method === "POST") {
    if (!isAdmin(req)) {
      return res.status(401).json({ error: "Director passcode required." });
    }

    const body = req.body || {};
    const title = String(body.title || "").trim();
    const rawHtml = sanitizeHtml(body.bodyHtml || "");
    const plainText = stripHtml(rawHtml);

    if (title.length < 3) {
      return res
        .status(400)
        .json({ error: "Article title must be at least 3 characters." });
    }
    if (plainText.length < 10) {
      return res
        .status(400)
        .json({ error: "Please write some article content before publishing." });
    }

    const existing = readArticles();
    let baseSlug = slugify(title) || `post-${Date.now()}`;
    let finalSlug = baseSlug;
    let counter = 2;
    while (existing.some((a) => a.slug === finalSlug || a.id === finalSlug)) {
      finalSlug = `${baseSlug}-${counter}`;
      counter += 1;
    }

    const excerpt =
      String(body.excerpt || "").trim() ||
      plainText.slice(0, 170) + (plainText.length > 170 ? "..." : "");
    const category = NEWS_CATEGORIES.includes(body.category)
      ? body.category
      : "Announcement";
    const author = String(body.author || "SCAG Media Desk").trim();
    const coverImage =
      String(body.coverImage || "").trim() || "/images/news/scrabble_1.png";
    const featured = Boolean(body.featured);

    const newArticle = {
      id: finalSlug,
      slug: finalSlug,
      title,
      excerpt,
      bodyHtml: rawHtml,
      coverImage,
      category,
      author,
      publishedAt: new Date().toISOString(),
      featured,
      readTime: estimateReadTime(rawHtml),
    };

    const nextList = featured
      ? [
          newArticle,
          ...existing.map((a) => ({ ...a, featured: false })),
        ]
      : [newArticle, ...existing];

    writeArticles(nextList);
    return res.status(201).json({ article: newArticle });
  }

  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).json({ error: `Method ${req.method} not allowed.` });
}
