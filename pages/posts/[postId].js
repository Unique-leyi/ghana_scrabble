import SeoHead, {
  SITE_URL,
  buildBreadcrumbSchema,
  toAbsoluteUrl,
} from "../../src/components/SEO/SeoHead";
import Navbar from "../../src/components/Header/Navbar";
import NewsPage from "../../src/components/Ui/NewsPage";
import { readArticles } from "../../lib/newsStore";
import { fetchArticleBySlugFromBackend } from "../../lib/backendClient";

export default function PostDetailPage({ article, related }) {
  const articlePath = article ? `/posts/${article.slug}` : "/news";
  const articleTitle = article
    ? `${article.title} — Scrabble Association of Ghana (SCAG)`
    : "Article Not Found — Scrabble Association of Ghana (SCAG)";
  const articleDescription =
    article?.excerpt ||
    "Official news story from the Scrabble Association of Ghana (SCAG).";

  const articleSchema = article
    ? {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        headline: article.title,
        description: articleDescription,
        image: [toAbsoluteUrl(article.coverImage)],
        datePublished: article.publishedAt || undefined,
        dateModified: article.updatedAt || article.publishedAt || undefined,
        articleSection: article.category || "Scrabble News",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${SITE_URL}${articlePath}`,
        },
        author: {
          "@type": "Person",
          name: article.author || "SCAG Media Desk",
        },
        publisher: {
          "@type": "Organization",
          name: "Scrabble Association of Ghana (SCAG)",
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/images/logo-scag.png`,
          },
        },
      }
    : null;

  return (
    <>
      <SeoHead
        title={articleTitle}
        description={articleDescription}
        path={articlePath}
        image={article?.coverImage}
        imageAlt={article?.title || "SCAG News"}
        type={article ? "article" : "website"}
        noIndex={!article}
        publishedTime={article?.publishedAt || ""}
        modifiedTime={article?.updatedAt || article?.publishedAt || ""}
        author={article?.author || "SCAG Media Desk"}
        section={article?.category || "Scrabble News"}
        keywords={
          article
            ? `${article.category || "Scrabble"}, Ghana Scrabble, SCAG, PANASA, WESPA`
            : ""
        }
        jsonLd={
          article
            ? [
                articleSchema,
                buildBreadcrumbSchema([
                  { name: "Home", path: "/" },
                  { name: "News", path: "/news" },
                  { name: article.title, path: articlePath },
                ]),
              ]
            : null
        }
      />
      <Navbar styleName="inner_menu" />
      <NewsPage article={article} related={related} />
    </>
  );
}

export async function getServerSideProps({ params }) {
  const slug = String(params.postId || "");
  const fromBackend = await fetchArticleBySlugFromBackend(slug);

  if (fromBackend && fromBackend.article) {
    return {
      props: {
        article: fromBackend.article,
        related: fromBackend.related || [],
      },
    };
  }

  const articles = readArticles().sort(
    (a, b) =>
      new Date(b.publishedAt || 0).getTime() -
      new Date(a.publishedAt || 0).getTime()
  );
  const article =
    articles.find((a) => a.slug === slug || String(a.id) === slug) || null;
  const related = article
    ? articles.filter((a) => a.slug !== article.slug).slice(0, 3)
    : [];

  return {
    props: {
      article,
      related,
    },
  };
}
