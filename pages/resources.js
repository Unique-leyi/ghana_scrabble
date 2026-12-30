import SeoHead, {
  SITE_URL,
  buildBreadcrumbSchema,
} from "../src/components/SEO/SeoHead";
import Navbar from "../src/components/Header/Navbar";
import ResourceContainer from "../src/components/Ui/ResourceContainer";

export default function ResourcesPage() {
  return (
    <>
      <SeoHead
        title="Scrabble Study Resources, CSW Word Lists & WESPA Rules — SCAG"
        description="Official SCAG player study library — Collins Scrabble Words (CSW), WESPA Rules v4, youth tutorials, strategy guides, and tournament preparation tools."
        path="/resources"
        keywords="Collins Scrabble Words Ghana, WESPA Rules v4, Scrabble study resources, SCAG player library, competitive Scrabble tutorials"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "SCAG Player Study Resources",
            url: `${SITE_URL}/resources`,
          },
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Resources", path: "/resources" },
          ]),
        ]}
      />
      <Navbar styleName="inner_menu" />
      <ResourceContainer />
    </>
  );
}
