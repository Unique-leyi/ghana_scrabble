import Head from "next/head";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://ghanascrabble.com"
).replace(/\/+$/, "");

export const SITE_NAME = "Scrabble Association of Ghana (SCAG)";
export const DEFAULT_OG_IMAGE = "/images/independence-cup-hero.jpg";

export function toAbsoluteUrl(pathOrUrl) {
  const val = String(pathOrUrl || "").trim();
  if (!val) return `${SITE_URL}${DEFAULT_OG_IMAGE}`;
  if (val.startsWith("http://") || val.startsWith("https://")) return val;
  if (val.startsWith("data:")) return `${SITE_URL}${DEFAULT_OG_IMAGE}`;
  return `${SITE_URL}${val.startsWith("/") ? val : `/${val}`}`;
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    name: "Scrabble Association of Ghana (SCAG)",
    alternateName: ["SCAG", "Ghana Scrabble Association"],
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo-scag.png`,
    image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    foundingDate: "1988",
    sport: "Scrabble",
    email: "h.adam@ghanascrabble.com",
    telephone: "+233-26-777-1857",
    address: {
      "@type": "PostalAddress",
      streetAddress: "125 Boundary Road, East Legon",
      addressLocality: "Accra",
      addressRegion: "Greater Accra",
      addressCountry: "GH",
    },
    memberOf: [
      {
        "@type": "SportsOrganization",
        name: "World English-Language Scrabble Players Association (WESPA)",
      },
      {
        "@type": "SportsOrganization",
        name: "Pan African Scrabble Association (PANASA)",
      },
      {
        "@type": "SportsOrganization",
        name: "Ghana Olympic Committee (GOC)",
      },
    ],
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: "SCAG Ghana Scrabble",
    url: SITE_URL,
    inLanguage: "en-GH",
  };
}

export function buildBreadcrumbSchema(items = []) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export default function SeoHead({
  title,
  description,
  path = "/",
  image = DEFAULT_OG_IMAGE,
  imageAlt = "Scrabble Association of Ghana (SCAG)",
  type = "website", // "website" | "article"
  keywords = "",
  noIndex = false,
  publishedTime = "",
  modifiedTime = "",
  author = "",
  section = "",
  jsonLd = null,
}) {
  const canonicalUrl = toAbsoluteUrl(path);
  const ogImageUrl = toAbsoluteUrl(image);
  const robotsContent = noIndex
    ? "noindex, nofollow, noarchive"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  const schemas = Array.isArray(jsonLd)
    ? jsonLd.filter(Boolean)
    : jsonLd
    ? [jsonLd]
    : [];

  return (
    <Head>
      <title>{title}</title>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={robotsContent} />
      <meta name="googlebot" content={robotsContent} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Local / Regional Ghana SEO signals */}
      <meta name="geo.region" content="GH-AA" />
      <meta name="geo.placename" content="Accra, Ghana" />
      <meta name="author" content={author || SITE_NAME} />

      {/* Open Graph / Facebook / WhatsApp / LinkedIn */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_GH" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:image:alt" content={imageAlt} />

      {type === "article" && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === "article" && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {type === "article" && author && (
        <meta property="article:author" content={author} />
      )}
      {type === "article" && section && (
        <meta property="article:section" content={section} />
      )}

      {/* Twitter / X Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImageUrl} />
      <meta name="twitter:image:alt" content={imageAlt} />

      {/* JSON-LD Structured Data */}
      {schemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </Head>
  );
}
