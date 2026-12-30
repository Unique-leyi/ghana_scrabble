import SeoHead, {
  SITE_URL,
  buildBreadcrumbSchema,
} from "../src/components/SEO/SeoHead";
import Navbar from "../src/components/Header/Navbar";
import Blog from "../src/components/Blog/Blog";
import { readArticles } from "../lib/newsStore";
import { fetchArticlesFromBackend } from "../lib/backendClient";

export default function News({ initialArticles }) {
  return (
    <>
      <SeoHead
        title="News & Tournament Stories — Scrabble Association of Ghana (SCAG)"
        description="Official SCAG newsroom covering Ghana Scrabble championships, PANASA & WESPA tournament recaps, national team updates, and youth Scrabble stories."
        path="/news"
        keywords="Ghana Scrabble news, SCAG newsroom, PANASA Scrabble news, African Scrabble Championship, Ghana Independence Scrabble Cup news"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "SCAG Official Newsroom",
            url: `${SITE_URL}/news`,
            description:
              "Official tournament announcements, championship reports, and Scrabble updates from the Scrabble Association of Ghana.",
          },
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "News & Events", path: "/news" },
          ]),
        ]}
      />
      <Navbar styleName="inner_menu" />
      <Blog initialArticles={initialArticles} />
    </>
  );
}

export async function getServerSideProps() {
  const fromBackend = await fetchArticlesFromBackend();
  const articles =
    fromBackend && fromBackend.articles.length > 0
      ? fromBackend.articles
      : readArticles().sort(
          (a, b) =>
            new Date(b.publishedAt || 0).getTime() -
            new Date(a.publishedAt || 0).getTime()
        );
  return {
    props: {
      initialArticles: articles,
    },
  };
}
