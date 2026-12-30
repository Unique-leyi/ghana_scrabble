import SeoHead, {
  SITE_URL,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from "../src/components/SEO/SeoHead";
import Navbar from "../src/components/Header/Navbar";
import Info from "../src/components/Ui/Info";

export default function ContactPage() {
  return (
    <div className="relative">
      <SeoHead
        title="Contact SCAG Secretariat in Accra — Scrabble Association of Ghana"
        description="Contact the Scrabble Association of Ghana (SCAG) secretariat at 125 Boundary Road, East Legon, Accra for tournament registrations, school Scrabble clubs, ratings, and sponsorships."
        path="/contact"
        keywords="Contact Ghana Scrabble Association, SCAG Accra address, SCAG phone number, Ghana Scrabble email, join Scrabble club Ghana"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact Scrabble Association of Ghana (SCAG)",
            url: `${SITE_URL}/contact`,
          },
          buildOrganizationSchema(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact Us", path: "/contact" },
          ]),
        ]}
      />
      <Navbar styleName="inner_menu" />
      <Info />
    </div>
  );
}
