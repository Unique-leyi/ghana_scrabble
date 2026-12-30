import SeoHead, {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from "../src/components/SEO/SeoHead";
import Navbar from "../src/components/Header/Navbar";
import SectionAbout from "../src/components/Ui/SectionAbout";
import Statements from "../src/components/Statement/Statements";
import Teams from "../src/components/Team/Teams";
import { HiStar } from "react-icons/hi2";

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About SCAG & Executive Officers — Scrabble Association of Ghana"
        description="Learn about the Scrabble Association of Ghana (SCAG), established in 1988, its mission, vision, executive officers led by President Haruna Adamu, and affiliations with WESPA, PANASA, GOC, and NSA."
        path="/about"
        keywords="About SCAG, Scrabble Association of Ghana history, Haruna Adamu SCAG, Ghana Scrabble executive officers, WESPA Ghana, PANASA"
        jsonLd={[
          buildOrganizationSchema(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About SCAG", path: "/about" },
          ]),
        ]}
      />

      <Navbar styleName="inner_menu" />

      {/* Architectural Dark Header Band */}
      <section className="relative bg-black bg-grid-forest text-white py-16 sm:py-20 px-5 sm:px-8 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-20 right-0 w-96 h-96 rounded-full opacity-[0.09] blur-3xl"
          style={{ background: "#FFD100" }}
        />
        <div className="relative max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-siteyellow/35 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-siteyellow">
            <HiStar className="w-3.5 h-3.5" />
            <span>Established 1988 · Official Federation</span>
          </div>
          <h1 className="mt-4 font-montserrat text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            About{" "}
            <span className="font-playfair font-normal italic text-siteyellow">
              SCAG
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-white/75 leading-relaxed">
            The sole recognized association mandated to organize, develop, and
            promote competitive Scrabble across Ghana — affiliated with the
            National Sports Authority, GOC, PANASA, and WESPA.
          </p>

          {/* 4 Heritage Highlights */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { value: "1988", label: "Year Established" },
              { value: "2002", label: "MSO World Champion" },
              { value: "3rd", label: "2022 ASC Podium" },
              { value: "WESPA", label: "& PANASA Affiliated" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/[0.06] border border-white/15 px-5 py-4"
              >
                <p className="font-montserrat text-2xl sm:text-3xl font-extrabold text-siteyellow">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="kente-ribbon h-1.5 w-full absolute bottom-0 left-0" />
      </section>

      <SectionAbout />
      <Statements />
      <Teams />
    </>
  );
}
