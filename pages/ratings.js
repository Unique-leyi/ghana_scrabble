import SeoHead, {
  SITE_URL,
  buildBreadcrumbSchema,
} from "../src/components/SEO/SeoHead";
import Navbar from "../src/components/Header/Navbar";
import RatedContainer from "../src/components/Ui/RatedContainer";
import { fetchRatingsFromBackend } from "../lib/backendClient";

export default function RatingsPage({ initialRatings }) {
  const count = Array.isArray(initialRatings) ? initialRatings.length : 0;
  return (
    <>
      <SeoHead
        title="Official Scrabble Player Ratings & Rankings — Ghana Scrabble Association (SCAG)"
        description={`Official Scrabble Association of Ghana (SCAG) player ratings leaderboard${
          count > 0 ? ` featuring ${count} rated players` : ""
        } across Division A (1800+), Division B (1600–1799), and Division C (1599 downward).`}
        path="/ratings"
        keywords="Ghana Scrabble ratings, SCAG player rankings, PANASA Scrabble ratings, WESPA ratings Ghana, Division A Scrabble Ghana"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Official SCAG Player Ratings Leaderboard",
            url: `${SITE_URL}/ratings`,
            description:
              "Official Scrabble Association of Ghana (SCAG) player ratings and division standings.",
          },
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Official Ratings", path: "/ratings" },
          ]),
        ]}
      />
      <Navbar styleName="inner_menu" />
      <RatedContainer initialRatings={initialRatings} />
    </>
  );
}

export async function getServerSideProps() {
  const fromBackend = await fetchRatingsFromBackend();
  return {
    props: {
      initialRatings: fromBackend ? fromBackend.ratings : null,
    },
  };
}
