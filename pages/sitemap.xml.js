import { readArticles } from "../lib/newsStore";
import { fetchArticlesFromBackend } from "../lib/backendClient";
import { SITE_URL } from "../src/components/SEO/SeoHead";

const STATIC_ROUTES = [
  { path: "/", changefreq: "daily", priority: "1.0" },
  { path: "/independence-cup", changefreq: "daily", priority: "0.95" },
  { path: "/independence-cup/register", changefreq: "weekly", priority: "0.9" },
  { path: "/independence-cup/participants", changefreq: "daily", priority: "0.85" },
  { path: "/news", changefreq: "daily", priority: "0.9" },
  { path: "/ratings", changefreq: "weekly", priority: "0.9" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/resources", changefreq: "monthly", priority: "0.8" },
  { path: "/gallery", changefreq: "weekly", priority: "0.75" },
  { path: "/contact", changefreq: "monthly", priority: "0.7" },
];

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildSitemapXml(articles = []) {
  const nowIso = new Date().toISOString();

  const staticEntries = STATIC_ROUTES.map(
    (route) => `  <url>
    <loc>${escapeXml(`${SITE_URL}${route.path}`)}</loc>
    <lastmod>${nowIso}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  );

  const seenSlugs = new Set();
  const articleEntries = [];
  for (const a of articles) {
    const slug = String(a.slug || a.id || "").trim();
    if (!slug || seenSlugs.has(slug)) continue;
    seenSlugs.add(slug);
    const lastmod = a.updatedAt || a.publishedAt || nowIso;
    let formattedDate = nowIso;
    try {
      formattedDate = new Date(lastmod).toISOString();
    } catch {}
    articleEntries.push(`  <url>
    <loc>${escapeXml(`${SITE_URL}/posts/${encodeURIComponent(slug)}`)}</loc>
    <lastmod>${formattedDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticEntries, ...articleEntries].join("\n")}
</urlset>`;
}

export async function getServerSideProps({ res }) {
  const fromBackend = await fetchArticlesFromBackend();
  const articles =
    fromBackend && fromBackend.articles.length > 0
      ? fromBackend.articles
      : readArticles();

  const xml = buildSitemapXml(articles);

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=3600, stale-while-revalidate=86400"
  );
  res.write(xml);
  res.end();

  return { props: {} };
}

export default function SitemapXml() {
  return null;
}
