import { ADMIN_PIN } from "../../../lib/independenceCupStore";
import {
  NEWS_CATEGORIES,
  estimateReadTime,
  isSafeImageSrc,
  readArticles,
  sanitizeHtml,
  sanitizePlainText,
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
  const { slug } = req.query;
  const articles = readArticles();
  const idx = articles.findIndex(
    (a) => a.slug === slug || String(a.id) === String(slug)
  );

  if (req.method === "GET") {
    if (idx === -1) {
      return res.status(404).json({ error: "Article not found." });
    }
    const article = articles[idx];
    const related = articles
      .filter((a) => a.slug !== article.slug)
      .slice(0, 3);
    return res.status(200).json({ article, related });
  }

  if (req.method === "PATCH") {
    if (!isAdmin(req)) {
      return res.status(401).json({ error: "Director passcode required." });
    }
    if (idx === -1) {
      return res.status(404).json({ error: "Article not found." });
    }

    const body = req.body || {};
    const current = articles[idx];
    const bodyHtml =
      body.bodyHtml !== undefined
        ? sanitizeHtml(body.bodyHtml)
        : current.bodyHtml;
    const plain = stripHtml(bodyHtml);

    if (
      body.coverImage !== undefined &&
      String(body.coverImage).trim() !== "" &&
      !isSafeImageSrc(body.coverImage)
    ) {
      return res.status(400).json({
        error:
          "Invalid cover image. Only JPG, PNG, WebP, GIF uploads or safe HTTPS image links are permitted.",
      });
    }

    const cleanTitle =
      body.title !== undefined
        ? sanitizePlainText(body.title, 140)
        : current.title;
    if (cleanTitle.length < 5) {
      return res
        .status(400)
        .json({ error: "Article headline must be between 5 and 140 characters." });
    }
    if (plain.length < 20) {
      return res
        .status(400)
        .json({ error: "Article content must be at least 20 characters." });
    }
    const cleanAuthor =
      body.author !== undefined
        ? sanitizePlainText(body.author, 60)
        : current.author;
    if (cleanAuthor.length < 2) {
      return res
        .status(400)
        .json({ error: "Author / credit must be at least 2 characters." });
    }

    const updated = {
      ...current,
      title: cleanTitle,
      excerpt:
        body.excerpt !== undefined
          ? sanitizePlainText(body.excerpt, 320) || plain.slice(0, 170)
          : current.excerpt,
      bodyHtml,
      coverImage:
        body.coverImage !== undefined
          ? String(body.coverImage).trim() || current.coverImage
          : current.coverImage,
      category:
        body.category !== undefined && NEWS_CATEGORIES.includes(body.category)
          ? body.category
          : current.category,
      author: cleanAuthor,
      featured:
        body.featured !== undefined ? Boolean(body.featured) : current.featured,
      readTime: estimateReadTime(bodyHtml),
      updatedAt: new Date().toISOString(),
    };

    const nextList = articles.map((a, i) => {
      if (i === idx) return updated;
      return updated.featured ? { ...a, featured: false } : a;
    });

    writeArticles(nextList);
    return res.status(200).json({ article: updated });
  }

  if (req.method === "DELETE") {
    if (!isAdmin(req)) {
      return res.status(401).json({ error: "Director passcode required." });
    }
    if (idx === -1) {
      return res.status(404).json({ error: "Article not found." });
    }
    const nextList = articles.filter((_, i) => i !== idx);
    writeArticles(nextList);
    return res.status(200).json({ deletedSlug: slug });
  }

  res.setHeader("Allow", ["GET", "PATCH", "DELETE"]);
  return res.status(405).json({ error: `Method ${req.method} not allowed.` });
}
