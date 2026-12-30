import SeoHead, {
  buildOrganizationSchema,
  buildWebsiteSchema,
} from "../src/components/SEO/SeoHead";
import About from "../src/components/About/About";
import Header from "../src/components/Header/Header";
import News from "../src/components/News/News";
import Operations from "../src/components/Operations/Operations";
import Resource from "../src/components/Resources/Resource";
import Gallery from "../src/components/Gallery/Gallery";

export default function Home() {
  return (
    <div>
      <SeoHead
        title="Scrabble Association of Ghana (SCAG) | Official Website, Ratings & Tournaments"
        description="Official website of the Scrabble Association of Ghana (SCAG) — national player ratings, WESPA & PANASA sanctioned tournaments, Ghana Independence Scrabble Cup 2027, newsroom, and youth Scrabble development in Ghana."
        path="/"
        keywords="Scrabble Association of Ghana, SCAG, Ghana Scrabble, Ghana Scrabble Ratings, WESPA Ghana, PANASA Ghana, Ghana Independence Scrabble Cup 2027, Accra Scrabble tournament, competitive Scrabble Africa"
        jsonLd={[buildOrganizationSchema(), buildWebsiteSchema()]}
      />
      <Header />
      <About />
      <News />
      <Operations />
      <Gallery />
      <Resource />
    </div>
  );
}