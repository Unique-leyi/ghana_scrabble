import { ADMIN_PIN } from "../../../lib/independenceCupStore";
import {
  NEWS_CATEGORIES,
  estimateReadTime,
  isSafeImageSrc,
  readArticles,
  sanitizeHtml,
  sanitizePlainText,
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
    const title = sanitizePlainText(body.title, 140);
    const rawHtml = sanitizeHtml(body.bodyHtml || "");
    const plainText = stripHtml(rawHtml);

    if (title.length < 5) {
      return res
        .status(400)
        .json({ error: "Article headline must be between 5 and 140 characters." });
    }
    if (plainText.length < 20) {
      return res.status(400).json({
        error: "Article content must be at least 20 characters before publishing.",
      });
    }

    const existing = readArticles();
    let baseSlug = slugify(title) || `post-${Date.now()}`;
    let finalSlug = baseSlug;
    let counter = 2;
    while (existing.some((a) => a.slug === finalSlug || a.id === finalSlug)) {
      finalSlug = `${baseSlug}-${counter}`;
      counter += 1;
    }

    const cleanExcerpt = sanitizePlainText(body.excerpt, 320);
    const excerpt =
      cleanExcerpt ||
      plainText.slice(0, 170) + (plainText.length > 170 ? "..." : "");
    const category = NEWS_CATEGORIES.includes(body.category)
      ? body.category
      : "Announcement";
    const author = sanitizePlainText(body.author || "SCAG Media Desk", 60);
    if (author.length < 2) {
      return res
        .status(400)
        .json({ error: "Author / credit must be at least 2 characters." });
    }
    const rawCover = String(body.coverImage || "").trim();
    if (rawCover && !isSafeImageSrc(rawCover)) {
      return res.status(400).json({
        error:
          "Invalid cover image. Only JPG, PNG, WebP, GIF uploads or safe HTTPS image links are permitted.",
      });
    }
    const coverImage = rawCover || "/images/news/scrabble_1.png";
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
