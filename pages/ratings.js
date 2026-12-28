import Head from "next/head";
import Navbar from "../src/components/Header/Navbar";
import RatedContainer from "../src/components/Ui/RatedContainer";

export default function RatingsPage() {
  return (
    <>
      <Head>
        <title>Official Player Ratings — Ghana Scrabble Association (SCAG)</title>
        <meta
          name="description"
          content="Official Scrabble Association of Ghana (SCAG) player ratings leaderboard across Division A, Division B, and Division C."
        />
      </Head>
      <Navbar styleName="inner_menu" />
      <RatedContainer />
    </>
  );
}
