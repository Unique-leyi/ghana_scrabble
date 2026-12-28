import Head from "next/head";
import Catalogue from "../src/components/Catalogue/Catalogue";
import Navbar from "../src/components/Header/Navbar";

export default function GalleryPage() {
  return (
    <>
      <Head>
        <title>Championship Gallery — Ghana Scrabble Association</title>
        <meta
          name="description"
          content="Explore the Scrabble Association of Ghana (SCAG) responsive masonry photo archive and Cinematic Mode theater."
        />
      </Head>
      <Navbar styleName="inner_menu" />
      <Catalogue />
    </>
  );
}
