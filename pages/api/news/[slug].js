import { ADMIN_PIN } from "../../../lib/independenceCupStore";
import {
  NEWS_CATEGORIES,
  estimateReadTime,
  readArticles,
  sanitizeHtml,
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

    const updated = {
      ...current,
      title:
        body.title !== undefined
          ? String(body.title).trim() || current.title
          : current.title,
      excerpt:
        body.excerpt !== undefined
          ? String(body.excerpt).trim() || plain.slice(0, 170)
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
      author:
        body.author !== undefined
          ? String(body.author).trim() || current.author
          : current.author,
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
