import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const NEWS_FILE = path.join(DATA_DIR, "scag-news.json");

export const NEWS_CATEGORIES = [
  "Championship",
  "Announcement",
  "PANASA",
  "National",
  "Youth",
];

const SEED_ARTICLES = [
  {
    id: "ghana-independence-cup-2027-announcement",
    slug: "ghana-independence-cup-2027-announcement",
    title: "Ghana Independence Scrabble Cup 2027 Announced for Ghana @ 70 in Accra",
    excerpt:
      "SCAG, PANASA, and the Ghana Tourism Authority unveil the landmark Ghana @ 70 international championship at Wan Shi Gardens with a $5,000 Star Prize.",
    bodyHtml:
      "<p>The Scrabble Association of Ghana (SCAG), in partnership with the Pan African Scrabble Association (PANASA) and the Ghana Tourism Authority, has officially announced the <strong>Ghana Independence Scrabble Cup 2027</strong> celebrating <em>Ghana @ 70</em>.</p><h2>Tournament Highlights</h2><p>Scheduled for <strong>18–21st March, 2027</strong> at <strong>Wan Shi Gardens, Accra</strong>, the four-day international championship is jointly WESPA and PANASA rated across three structured rating divisions:</p><ul><li><strong>Division A (1800 upward)</strong> — Premier Championship bracket contesting the $5,000 Star Prize</li><li><strong>Division B (1600–1799)</strong> — Intermediate Championship bracket</li><li><strong>Division C (1599 downward)</strong> — Rising and open challengers</li></ul><blockquote>Celebrating 70 years of Ghanaian independence by welcoming Africa and the world's finest Scrabble minds to Accra.</blockquote><p>Registration is now open at <strong>$200 USD</strong> via the official tournament portal, with Wire Transfer and Zelle payment options available immediately upon entry.</p>",
    coverImage: "/images/independence-cup-hero.jpg",
    category: "Championship",
    author: "SCAG Media Desk",
    publishedAt: "2026-12-20T10:00:00.000Z",
    featured: true,
    readTime: "3 min read",
  },
  {
    id: "christian-mensah-wins-scag-national-championship",
    slug: "christian-mensah-wins-scag-national-championship",
    title: "Christian Mensah Wins SCAG National Scrabble Championship",
    excerpt:
      "Christian Mensah clinched the national title in commanding fashion after a thrilling final day of championship rounds in Accra.",
    bodyHtml:
      "<p>Christian Mensah has emerged victorious at the Scrabble Association of Ghana (SCAG) National Scrabble Championship, outlasting a fiercely competitive field of Ghana's top-rated players.</p><h2>A Dominant Run on Table One</h2><p>Maintaining composure across high-stakes late rounds, Mensah showcased razor-sharp endgame calculation and deep Collins dictionary vocabulary to seal the national crown.</p><p>SCAG officials praised the high standard of play across all divisions and reaffirmed the association's commitment to expanding rated competitions nationwide ahead of international assignments.</p>",
    coverImage: "/images/news/scrabble_1.png",
    category: "National",
    author: "Khaleel Adedeji",
    publishedAt: "2026-11-12T09:00:00.000Z",
    featured: false,
    readTime: "3 min read",
  },
  {
    id: "my-dreams-for-ghana-sm-quartey",
    slug: "my-dreams-for-ghana-sm-quartey",
    title: "My Dreams for Ghana Scrabble — S.M. Quartey",
    excerpt:
      "A candid reflection on grassroots youth development, school Scrabble clubs, and Ghana's rise on the continental and world stage.",
    bodyHtml:
      "<p>Looking ahead to the next decade of competitive Scrabble in Ghana, S.M. Quartey shared a bold vision centered on youth academies, inter-schools leagues, and sustained international representation.</p><blockquote>When we put a Scrabble board in every basic and senior high school, we are building the next generation of world champions.</blockquote><p>With growing collaboration between SCAG, regional clubs, and continental partners, Ghana's player pool continues to strengthen across every rating tier.</p>",
    coverImage: "/images/news/scrabble_3.png",
    category: "Announcement",
    author: "Mark Benson",
    publishedAt: "2026-10-22T09:00:00.000Z",
    featured: false,
    readTime: "4 min read",
  },
  {
    id: "team-ghana-third-at-african-scrabble-championship",
    slug: "team-ghana-third-at-african-scrabble-championship",
    title: "Team Ghana Places Third at the African Scrabble Championship",
    excerpt:
      "Ghana's national contingent delivered a proud podium finish against Africa's strongest federations at the continental championship.",
    bodyHtml:
      "<p>Team Ghana secured a memorable third-place overall finish at the African Scrabble Championship, underscoring the country's steady ascent among the continent's elite mind-sport nations.</p><p>Representing SCAG with grit and sportsmanship, the Ghanaian squad notched key wins against top seeds throughout the multi-day tournament.</p>",
    coverImage: "/images/news/news_5.jpg",
    category: "PANASA",
    author: "PANASA Desk",
    publishedAt: "2026-09-18T09:00:00.000Z",
    featured: false,
    readTime: "2 min read",
  },
  {
    id: "panasa-world-classics-commences",
    slug: "panasa-world-classics-commences",
    title: "PANASA Continental Rating System & Classics Update",
    excerpt:
      "Key updates on PANASA's continental rating framework and how Ghanaian rated tournaments feed into international qualification.",
    bodyHtml:
      "<p>The Pan African Scrabble Association (PANASA) continues to expand its unified continental rating system, giving Ghanaian players clearer pathways to international championships and continental rankings.</p><p>All SCAG-sanctioned national championships and the upcoming Ghana Independence Scrabble Cup 2027 carry full WESPA and PANASA rating recognition.</p>",
    coverImage: "/images/news/news_6.jpg",
    category: "PANASA",
    author: "David Alvis",
    publishedAt: "2026-08-19T09:00:00.000Z",
    featured: false,
    readTime: "3 min read",
  },
];

function ensureNewsFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(NEWS_FILE)) {
    fs.writeFileSync(NEWS_FILE, JSON.stringify(SEED_ARTICLES, null, 2), "utf8");
  }
}

export function readArticles() {
  ensureNewsFile();
  try {
    const raw = fs.readFileSync(NEWS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_ARTICLES;
  } catch {
    return SEED_ARTICLES;
  }
}

export function writeArticles(list) {
  ensureNewsFile();
  fs.writeFileSync(NEWS_FILE, JSON.stringify(list, null, 2), "utf8");
}

export function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
}

export function stripHtml(html) {
  return String(html || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function estimateReadTime(html) {
  const words = stripHtml(html).split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

export function isSafeImageSrc(src) {
  const val = String(src || "").trim();
  if (!val) return false;

  // Allow safe local public images
  if (val.startsWith("/images/")) {
    return !val.includes("..") && !/\.svg(\?|$)/i.test(val);
  }

  // Allow safe raster base64 uploads only (strictly block SVG/HTML data URIs)
  if (/^data:image\/(jpeg|jpg|png|webp|gif);base64,[a-z0-9+/=\s]+$/i.test(val)) {
    return val.length <= 7_000_000;
  }

  // Allow HTTPS external URLs only, blocking SSRF / private IP / SVG URLs
  try {
    const parsed = new URL(val);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "0.0.0.0" ||
      host.startsWith("127.") ||
      host.startsWith("10.") ||
      host.startsWith("192.168.") ||
      host.startsWith("169.254.") ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      host.endsWith(".local") ||
      host.endsWith(".internal")
    ) {
      return false;
    }
    if (/\.svg(\?|$)/i.test(parsed.pathname)) return false;
    return true;
  } catch {
    return false;
  }
}

export function sanitizePlainText(text, maxLen = 300) {
  return String(text || "")
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .replace(/<[^>]*>/g, "")
    .replace(/(?:javascript|vbscript|data:text\/html):/gi, "")
    .trim()
    .slice(0, maxLen);
}

export function sanitizeHtml(html) {
  let cleaned = String(html || "")
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .replace(
      /<(script|iframe|object|embed|svg|style|form|input|button|textarea|select)[\s\S]*?<\/\1>/gi,
      ""
    )
    .replace(
      /<(script|iframe|object|embed|svg|style|link|meta|base)[^>]*\/?>/gi,
      ""
    )
    .replace(/\son[a-z]+\s*=\s*"[^"]*"/gi, "")
    .replace(/\son[a-z]+\s*=\s*'[^']*'/gi, "")
    .replace(/\son[a-z]+\s*=\s*[^\s>]+/gi, "")
    .replace(/javascript:/gi, "")
    .replace(/vbscript:/gi, "")
    .replace(/data:text\/html/gi, "")
    .replace(/data:image\/svg\+xml/gi, "");

  // Strip any <img> whose src fails isSafeImageSrc (prevents HTML-mode SSRF/XSS bypass)
  cleaned = cleaned.replace(/<img\b[^>]*>/gi, (tag) => {
    const match = tag.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
    if (!match || !isSafeImageSrc(match[1])) {
      return "";
    }
    return tag;
  });

  return cleaned.slice(0, 100_000);
}
