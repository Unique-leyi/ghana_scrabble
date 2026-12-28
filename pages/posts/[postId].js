import Head from "next/head";
import Navbar from "../../src/components/Header/Navbar";
import NewsPage from "../../src/components/Ui/NewsPage";
import { readArticles } from "../../lib/newsStore";

export default function PostDetailPage({ article, related }) {
  return (
    <>
      <Head>
        <title>
          {article
            ? `${article.title} — Ghana Scrabble Association`
            : "Article Not Found — Ghana Scrabble Association"}
        </title>
        <meta
          name="description"
          content={
            article?.excerpt ||
            "Official news story from the Scrabble Association of Ghana (SCAG)."
          }
        />
      </Head>
      <Navbar styleName="inner_menu" />
      <NewsPage article={article} related={related} />
    </>
  );
}

export async function getServerSideProps({ params }) {
  const articles = readArticles().sort(
    (a, b) =>
      new Date(b.publishedAt || 0).getTime() -
      new Date(a.publishedAt || 0).getTime()
  );
  const slug = String(params.postId || "");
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
