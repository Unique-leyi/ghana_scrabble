import SeoHead, {
  SITE_URL,
  buildBreadcrumbSchema,
} from "../src/components/SEO/SeoHead";
import Catalogue from "../src/components/Catalogue/Catalogue";
import Navbar from "../src/components/Header/Navbar";

export default function GalleryPage() {
  return (
    <>
      <SeoHead
        title="Championship Photo Gallery — Scrabble Association of Ghana (SCAG)"
        description="Browse official championship photography from Ghana Scrabble tournaments, African Scrabble Championships, youth leagues, and SCAG events in Accra."
        path="/gallery"
        keywords="Ghana Scrabble photos, SCAG gallery, Accra Scrabble tournament photos, PANASA Scrabble gallery"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "ImageGallery",
            name: "SCAG Championship Photo Archive",
            url: `${SITE_URL}/gallery`,
          },
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Gallery", path: "/gallery" },
          ]),
        ]}
      />
      <Navbar styleName="inner_menu" />
      <Catalogue />
    </>
  );
}
