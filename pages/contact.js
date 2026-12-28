import Head from "next/head";
import Navbar from "../src/components/Header/Navbar";
import Info from "../src/components/Ui/Info";

export default function ContactPage() {
  return (
    <div className="relative">
      <Head>
        <title>Contact Us — Ghana Scrabble Association (SCAG)</title>
        <meta
          name="description"
          content="Contact the Scrabble Association of Ghana (SCAG) secretariat in Accra for tournament registrations, school clubs, ratings, and partnerships."
        />
      </Head>
      <Navbar styleName="inner_menu" />
      <Info />
    </div>
  );
}
