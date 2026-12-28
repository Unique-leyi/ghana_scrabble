import Head from "next/head";
import Navbar from "../src/components/Header/Navbar";
import Blog from "../src/components/Blog/Blog";
import { readArticles } from "../lib/newsStore";
import { fetchArticlesFromBackend } from "../lib/backendClient";

export default function News({ initialArticles }) {
  return (
    <>
      <Head>
        <title>News &amp; Events — Ghana Scrabble Association</title>
        <meta
          name="description"
          content="Official newsroom of the Scrabble Association of Ghana (SCAG) — tournament announcements, results, and continental updates."
        />
      </Head>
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
