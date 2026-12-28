import Head from "next/head";
import Navbar from "../src/components/Header/Navbar";
import ResourceContainer from "../src/components/Ui/ResourceContainer";

export default function ResourcesPage() {
  return (
    <>
      <Head>
        <title>Player Resources — Ghana Scrabble Association (SCAG)</title>
        <meta
          name="description"
          content="Official SCAG player study library — Collins Scrabble word lists, WESPA Rules v4, youth tutorials, interactive quizzes, and study software."
        />
      </Head>
      <Navbar styleName="inner_menu" />
      <ResourceContainer />
    </>
  );
}
