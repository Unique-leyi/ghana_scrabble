import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import SeoHead, {
  SITE_URL,
  buildBreadcrumbSchema,
} from "../src/components/SEO/SeoHead";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiAward,
  FiCalendar,
  FiCheckCircle,
  FiGlobe,
  FiImage,
  FiMapPin,
  FiShield,
} from "react-icons/fi";
import { IoTicketOutline } from "react-icons/io5";
import { HiStar } from "react-icons/hi2";
import PortalNavbar from "../src/components/IndependenceCup/PortalNavbar";
import PortalFooter from "../src/components/IndependenceCup/PortalFooter";
import {
  ScheduleModal,
  FlyerModal,
} from "../src/components/IndependenceCup/TournamentModals";

const DIVISIONS = [
  {
    id: "division-a",
    code: "DIV A",
    shortTitle: "Division A",
    tierLabel: "Premier Championship",
    title: "Division A (1800 upward)",
    ratingBand: "1800 upward",
    subtitle: "WESPA / PANASA Rated · Premier Championship Bracket",
    badge: "Star Prize Contention · $5,000",
    description:
      "The flagship championship arena for elite rated competitors contesting the Ghana Independence Scrabble Cup 2027 crown and the $5,000 Star Prize.",
    highlights: [
      "WESPA / PANASA Rating 1800 upward",
      "$5,000 Star Prize Contention",
      "Dual WESPA & PANASA Rated",
      "Wan Shi Gardens, Accra",
    ],
    accent: "gold",
  },
  {
    id: "division-b",
    code: "DIV B",
    shortTitle: "Division B",
    tierLabel: "Intermediate Championship",
    title: "Division B (1600–1799)",
    ratingBand: "1600–1799",
    subtitle: "WESPA / PANASA Rated · Intermediate Championship Bracket",
    badge: "Divisional Honours & Prizes",
    description:
      "A fiercely competitive middle tier tailored for established tournament players rated between 1600 and 1799 chasing international rating gains and podium finishes.",
    highlights: [
      "WESPA / PANASA Rating 1600–1799",
      "Divisional Podium & Cash Prizes",
      "Dual WESPA & PANASA Rated",
      "Wan Shi Gardens, Accra",
    ],
    accent: "green",
  },
  {
    id: "division-c",
    code: "DIV C",
    shortTitle: "Division C",
    tierLabel: "Rising & Open Bracket",
    title: "Division C (1599 downward)",
    ratingBand: "1599 downward",
    subtitle: "WESPA / PANASA Rated · Rising & Open Bracket",
    badge: "Open & Emerging Challengers",
    description:
      "Welcoming emerging tournament players rated 1599 downward and unrated entrants stepping onto an international stage during Ghana @ 70.",
    highlights: [
      "WESPA / PANASA Rating 1599 downward",
      "Open to Unrated & Rising Players",
      "Dual WESPA & PANASA Rated",
      "Wan Shi Gardens, Accra",
    ],
    accent: "red",
  },
];

const PARTNERS = [
  {
    acronym: "PANASA",
    name: "Pan African Scrabble Association",
    logo: "/images/partner-panasa.png",
  },
  {
    acronym: "SCAG",
    name: "Scrabble Association of Ghana",
    logo: "/images/partner-scag.png",
  },
  {
    acronym: "GTA",
    name: "Ghana Tourism Authority",
    logo: "/images/partner-gta.png",
  },
];

const MARQUEE_HALF = [...PARTNERS, ...PARTNERS, ...PARTNERS];

export default function IndependenceCupPage() {
  const router = useRouter();
  const [openDivision, setOpenDivision] = useState("division-a");
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [flyerOpen, setFlyerOpen] = useState(false);

  const openRegistrationFor = (divisionSlug) => {
    const query =
      divisionSlug && divisionSlug.startsWith("division-")
        ? `?division=${divisionSlug}`
        : "";
    router.push(`/independence-cup/register${query}`);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <SeoHead
        title="Ghana Independence Scrabble Cup 2027 (Ghana @ 70) | Official Tournament Portal"
        description="Ghana Independence Scrabble Cup 2027 (Ghana @ 70) — 18–21st March, 2027 at Wan Shi Gardens, Accra. $5,000 Star Prize, $200 Registration, WESPA & PANASA Rated across Division A (1800+), Division B (1600–1799), and Division C (1599 downward)."
        path="/independence-cup"
        image="/images/independence-cup-flyer.jpg"
        imageAlt="Ghana Independence Scrabble Cup 2027 Official Flyer — Ghana @ 70"
        keywords="Ghana Independence Scrabble Cup 2027, Ghana @ 70 Scrabble, Wan Shi Gardens Accra Scrabble, WESPA rated tournament Ghana, PANASA tournament 2027, $5000 Scrabble Star Prize"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "SportsEvent",
            name: "Ghana Independence Scrabble Cup 2027 (Ghana @ 70)",
            description:
              "International WESPA & PANASA rated Scrabble championship celebrating Ghana @ 70 at Wan Shi Gardens, Accra, featuring a $5,000 Star Prize across Divisions A, B, and C.",
            startDate: "2027-03-18T09:00:00+00:00",
            endDate: "2027-03-21T19:00:00+00:00",
            eventAttendanceMode:
              "https://schema.org/OfflineEventAttendanceMode",
            eventStatus: "https://schema.org/EventScheduled",
            image: [
              `${SITE_URL}/images/independence-cup-flyer.jpg`,
              `${SITE_URL}/images/independence-cup-hero.jpg`,
            ],
            location: {
              "@type": "Place",
              name: "Wan Shi Gardens",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Accra",
                addressRegion: "Greater Accra",
                addressCountry: "GH",
              },
            },
            organizer: {
              "@type": "SportsOrganization",
              name: "Scrabble Association of Ghana (SCAG)",
              url: SITE_URL,
            },
            offers: {
              "@type": "Offer",
              name: "Tournament Player Registration",
              price: "200",
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
              url: `${SITE_URL}/independence-cup/register`,
            },
          },
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Ghana Independence Scrabble Cup 2027", path: "/independence-cup" },
          ]),
        ]}
      />

      <div className="min-h-screen bg-gisc-cream text-gisc-ink font-inter selection:bg-gisc-gold-bright selection:text-gisc-green-deep">
        <PortalNavbar
          onOpenSchedule={() => setScheduleOpen(true)}
          onOpenFlyer={() => setFlyerOpen(true)}
        />

        {/* SECTION 1: FULL-BLEED CINEMATIC HERO */}
        <section
          id="top"
          className="relative min-h-[88vh] lg:min-h-[92vh] w-full flex flex-col justify-between overflow-hidden bg-gisc-green-deep"
        >
          {/* Crisp Scrabble Tiles & Forest Green Board Macro Hero Background */}
          <div
            className="absolute inset-0 bg-cover bg-center scale-[1.02]"
            style={{
              backgroundImage: `url('/images/independence-cup-hero.jpg')`,
            }}
          />
          {/* Rich Forest Green & Warm Gold Atmospheric Scrims */}
          <div className="absolute inset-0 bg-gisc-green-deep/65" />
          <div className="absolute inset-0 bg-gradient-to-b from-gisc-green-deep/85 via-gisc-green-deep/35 to-gisc-green-deep/95" />
          <div className="absolute inset-0 bg-gradient-to-r from-gisc-green-deep/90 via-gisc-green-deep/45 to-transparent" />

          {/* Top Eyebrow Strip */}
          <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 pt-28 sm:pt-32">
            <div className="inline-flex items-center gap-2 rounded-full bg-gisc-green-deep/60 border border-gisc-gold/30 backdrop-blur-md px-4 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-gisc-cream/90">
              <HiStar className="w-3.5 h-3.5 text-gisc-gold-bright shrink-0" />
              <span>
                Celebrating 70 Years of Independence · Ghana @ 70 · Accra 2027
              </span>
            </div>
          </div>

          {/* Bottom Split Hero Content */}
          <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 pb-14 sm:pb-16 pt-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
              {/* Bottom-Left: Location Eyebrow, Display Headline & Dual Pill CTAs */}
              <div className="lg:col-span-7">
                <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-gisc-gold-bright mb-3">
                  WESPA / PANASA RATED • WAN SHI GARDENS, ACCRA
                </p>

                <h1 className="text-gisc-cream leading-[0.98] tracking-tight">
                  <span className="block font-montserrat font-extrabold text-5xl sm:text-6xl lg:text-[4.5rem]">
                    Ghana
                  </span>
                  <span className="block font-montserrat font-light text-4xl sm:text-5xl lg:text-[3.75rem] text-gisc-cream/95 mt-0.5">
                    Independence
                  </span>
                  <span className="block font-playfair italic font-semibold text-4xl sm:text-5xl lg:text-[3.85rem] text-gisc-gold-bright mt-1">
                    Scrabble Cup 2027
                  </span>
                </h1>

                {/* Dual Pill CTAs with react-icons */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => setScheduleOpen(true)}
                    className="inline-flex items-center gap-3 rounded-full bg-gisc-gold-bright hover:bg-gisc-gold text-gisc-green-deep pl-6 pr-2 py-2 font-montserrat text-sm font-bold shadow-lg group"
                  >
                    <span>Tournament Hub</span>
                    <span className="w-8 h-8 rounded-full bg-gisc-green-deep text-gisc-cream flex items-center justify-center">
                      <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection("divisions")}
                    className="inline-flex items-center gap-3 rounded-full bg-gisc-green-deep/85 hover:bg-gisc-green border border-gisc-cream/30 text-gisc-cream pl-6 pr-2 py-2 font-montserrat text-sm font-bold backdrop-blur-md group"
                  >
                    <span>Division Hub</span>
                    <span className="w-8 h-8 rounded-full bg-gisc-cream text-gisc-green-deep flex items-center justify-center">
                      <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </button>
                </div>
              </div>

              {/* Bottom-Right: Schedule Pill & Tagline */}
              <div className="lg:col-span-5 flex flex-col lg:items-end lg:text-right">
                <button
                  type="button"
                  onClick={() => setScheduleOpen(true)}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gisc-green-deep/85 hover:bg-gisc-green border border-gisc-gold/45 px-4 py-2 backdrop-blur-md shadow-lg group"
                >
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gisc-gold-bright">
                    <span className="w-2 h-2 rounded-full bg-gisc-red animate-pulse" />
                    18–21 MAR 2027
                  </span>
                  <span className="h-3.5 w-px bg-gisc-cream/25" />
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gisc-cream">
                    EVENT SCHEDULE
                    <FiArrowRight className="w-3.5 h-3.5 text-gisc-gold-bright transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>

                <p className="mt-4 max-w-md text-sm sm:text-[15px] text-gisc-cream/90 leading-relaxed">
                  Uniting Africa&apos;s and the world&apos;s finest Scrabble minds at{" "}
                  <strong className="text-gisc-gold-bright font-semibold">
                    Wan Shi Gardens, Accra
                  </strong>{" "}
                  for a landmark{" "}
                  <span className="font-playfair italic text-gisc-gold-bright">
                    Ghana @ 70
                  </span>{" "}
                  celebration of championship play, excellence, and camaraderie.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Kente Ribbon edge */}
          <div className="kente-ribbon h-1.5 w-full relative z-10" />
        </section>

        {/* QUICK KEY FACTS STRIP */}
        <section className="bg-gisc-cream-card border-b border-gisc-gold/25">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-gisc-gold/40">
              <div className="flex items-center gap-3.5 lg:pr-6">
                <div className="w-11 h-11 rounded-2xl bg-gisc-green/10 text-gisc-green flex items-center justify-center shrink-0">
                  <FiCalendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gisc-gold-muted">
                    Date
                  </p>
                  <p className="font-montserrat font-extrabold text-sm sm:text-base text-gisc-green">
                    18–21st March, 2027
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 lg:px-6">
                <div className="w-11 h-11 rounded-2xl bg-gisc-green/10 text-gisc-green flex items-center justify-center shrink-0">
                  <FiMapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gisc-gold-muted">
                    Venue
                  </p>
                  <p className="font-montserrat font-extrabold text-sm sm:text-base text-gisc-green">
                    Wan Shi Gardens, Accra
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 lg:px-6">
                <div className="w-11 h-11 rounded-2xl bg-gisc-green/10 text-gisc-green flex items-center justify-center shrink-0">
                  <FiAward className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gisc-gold-muted">
                    Star Prize
                  </p>
                  <p className="font-montserrat font-extrabold text-lg sm:text-xl text-gisc-green">
                    $5,000
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 lg:pl-6">
                <div className="w-11 h-11 rounded-2xl bg-gisc-green text-gisc-gold-bright flex items-center justify-center shrink-0">
                  <IoTicketOutline className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gisc-gold-muted">
                    Registration
                  </p>
                  <p className="font-montserrat font-extrabold text-sm sm:text-base text-gisc-green">
                    $200{" "}
                    <span className="font-medium text-xs text-gisc-ink/70">
                      · WESPA/PANASA
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: CHAMPIONSHIP SHOWCASE (Elevated Contrasting Editorial Cards) */}
        <section id="showcase" className="py-16 sm:py-24 px-5 sm:px-8">
          <div className="max-w-6xl mx-auto">
            {/* Section Header */}
            <div className="text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full bg-gisc-green/10 border border-gisc-gold/40 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gisc-green">
                <span className="w-2 h-2 rounded-full bg-gisc-red" />
                Ghana @ 70 • Accra International Edition
              </div>

              <h2 className="mt-5 font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gisc-green tracking-tight">
                Championship Showcase
              </h2>

              <p className="mt-3 font-montserrat text-xl sm:text-2xl font-bold text-gisc-gold-muted">
                USD $5,000 Star Prize · 18–21st March, 2027
              </p>

              <p className="mt-3 text-sm sm:text-base text-gisc-ink/75 leading-relaxed">
                Hosted in Accra by the Scrabble Association of Ghana in partnership with PANASA
                and the Ghana Tourism Authority — three rated divisions, one historic anniversary.
              </p>
            </div>

            {/* 2-Column Contrasting Luxury Cards */}
            <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-7 sm:gap-8 items-stretch">
              {/* LEFT CARD: Deep Forest Green Editorial Championship Card */}
              <div className="relative rounded-[2rem] bg-gisc-green text-gisc-cream border border-gisc-gold/40 overflow-hidden flex flex-col justify-between shadow-[0_24px_60px_rgba(13,59,34,0.18)]">
                {/* Subtle Top Kente Strip */}
                <div className="kente-ribbon h-1.5 w-full" />

                {/* Subtle decorative gold glow */}
                <div
                  className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-20 blur-3xl"
                  style={{ background: "#E8B93A" }}
                />

                <div className="relative p-7 sm:p-9 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Top Pills */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gisc-red/30 border border-gisc-red/60 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-gisc-cream">
                        <HiStar className="w-3.5 h-3.5 text-gisc-gold-bright" />
                        Ghana @ 70 Edition
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gisc-cream/85">
                        <FiCalendar className="w-3.5 h-3.5 text-gisc-gold-bright" />
                        March 18–21, 2027
                      </span>
                    </div>

                    {/* Title + Intro */}
                    <h3 className="mt-6 font-montserrat text-2xl sm:text-3xl font-extrabold text-gisc-cream tracking-tight">
                      Independence Scrabble Cup
                    </h3>
                    <p className="mt-2 text-sm text-gisc-cream/75 leading-relaxed">
                      An iconic four-day international championship uniting rated contenders
                      across three structured divisions in Accra.
                    </p>

                    {/* Prize Spotlight with Gold Left Rule */}
                    <div className="mt-7 flex items-center justify-between gap-4 rounded-2xl bg-gisc-green-deep/80 border border-gisc-gold/30 p-5">
                      <div className="border-l-2 border-gisc-gold-bright pl-4">
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gisc-gold-bright">
                          Star Prize
                        </p>
                        <p className="mt-0.5 font-montserrat text-4xl sm:text-[2.75rem] font-extrabold text-gisc-cream leading-none">
                          $5,000
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-gisc-gold-bright text-gisc-green-deep px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider">
                          <FiAward className="w-3.5 h-3.5" />
                          3 Divisions
                        </span>
                        <p className="mt-2 text-[11px] text-gisc-cream/65">
                          WESPA &amp; PANASA Rated
                        </p>
                      </div>
                    </div>

                    {/* Interactive 3-Division Ladder */}
                    <div className="mt-6 space-y-2.5">
                      {DIVISIONS.map((div) => (
                        <button
                          key={div.id}
                          type="button"
                          onClick={() => {
                            setOpenDivision(div.id);
                            scrollToSection("divisions");
                          }}
                          className="w-full flex items-center justify-between rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-gisc-cream/10 hover:border-gisc-gold/45 px-4 py-3 text-left group"
                        >
                          <div className="flex items-center gap-3">
                            <span className="font-montserrat text-[11px] font-extrabold uppercase tracking-wider text-gisc-gold-bright bg-gisc-green-deep px-2.5 py-1 rounded-md border border-gisc-gold/30">
                              {div.code}
                            </span>
                            <span className="font-montserrat text-sm font-bold text-gisc-cream">
                              {div.title}
                            </span>
                          </div>
                          <FiArrowRight className="w-4 h-4 text-gisc-gold-bright opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Venue Footer Bar */}
                  <div className="mt-7 pt-5 border-t border-gisc-cream/15 flex flex-wrap items-center justify-between gap-3 text-xs text-gisc-cream/80">
                    <span className="inline-flex items-center gap-2 font-semibold">
                      <FiMapPin className="w-4 h-4 text-gisc-gold-bright" />
                      Wan Shi Gardens, Accra
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-gisc-gold-bright font-semibold">
                      <FiGlobe className="w-3.5 h-3.5" />
                      Open International Field
                    </span>
                  </div>
                </div>
              </div>

              {/* RIGHT CARD: Warm Ivory Luxury Editorial Card + Embossed Competitor Pass */}
              <div className="relative rounded-[2rem] bg-gisc-cream-card text-gisc-ink border border-gisc-gold/45 overflow-hidden flex flex-col justify-between shadow-[0_24px_60px_rgba(13,59,34,0.10)]">
                {/* Subtle Gold Top Bar */}
                <div className="h-1.5 w-full bg-gradient-to-r from-gisc-gold via-gisc-gold-bright to-gisc-green" />

                <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Top Pills */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gisc-green/10 border border-gisc-green/20 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-gisc-green">
                        <FiShield className="w-3.5 h-3.5 text-gisc-gold-muted" />
                        WESPA / PANASA Rated
                      </span>
                      <span className="rounded-full bg-gisc-gold/15 border border-gisc-gold/40 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-gisc-green">
                        Open Entry
                      </span>
                    </div>

                    {/* Title + Description */}
                    <h3 className="mt-6 font-montserrat text-2xl sm:text-3xl font-extrabold text-gisc-green tracking-tight">
                      Official Competitor Entry
                    </h3>
                    <p className="mt-2 text-sm text-gisc-ink/75 leading-relaxed">
                      Secure your seat at Wan Shi Gardens, Accra. Every registration grants full
                      tournament accreditation across your eligible rating division.
                    </p>

                    {/* Registration Fee Highlight Box */}
                    <div className="mt-7 rounded-2xl bg-gisc-cream border border-gisc-gold/35 p-5">
                      <div className="flex items-center justify-between gap-4">
                        <div className="border-l-2 border-gisc-green pl-4">
                          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gisc-gold-muted">
                            Registration Fee
                          </p>
                          <p className="mt-0.5 font-montserrat text-4xl sm:text-[2.75rem] font-extrabold text-gisc-green leading-none">
                            $200
                          </p>
                        </div>
                        <span className="rounded-full bg-gisc-green text-gisc-gold-bright px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider">
                          All Divisions
                        </span>
                      </div>

                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-4 border-t border-gisc-green/10">
                        {[
                          "WESPA Rated",
                          "PANASA Rated",
                          "Ghana @ 70 Kit",
                        ].map((perk) => (
                          <div
                            key={perk}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gisc-green"
                          >
                            <FiCheckCircle className="w-3.5 h-3.5 text-gisc-gold-muted shrink-0" />
                            <span>{perk}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Embossed Competitor Pass Ticket (Interactive) */}
                  <button
                    type="button"
                    onClick={() => openRegistrationFor("Division A (1800 upward)")}
                    className="relative mt-7 w-full text-left rounded-2xl bg-gisc-green-deep text-gisc-cream border border-gisc-gold/50 hover:border-gisc-gold-bright p-5 sm:p-6 shadow-lg group overflow-hidden"
                  >
                    {/* Ticket side notches */}
                    <span className="pointer-events-none absolute -left-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-gisc-cream-card border-r border-gisc-gold/40" />
                    <span className="pointer-events-none absolute -right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-gisc-cream-card border-l border-gisc-gold/40" />

                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.18em] pb-3.5 border-b border-dashed border-gisc-gold/35">
                      <span className="inline-flex items-center gap-2 text-gisc-gold-bright">
                        <IoTicketOutline className="w-4 h-4" />
                        Competitor Pass
                      </span>
                      <span className="font-mono text-gisc-cream/70">
                        GISC-2027-ACCRA
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div>
                        <p className="font-montserrat font-bold text-base sm:text-lg text-gisc-cream group-hover:text-gisc-gold-bright">
                          Claim Your Player Credential
                        </p>
                        <p className="text-xs text-gisc-cream/70 mt-0.5">
                          Ghana Independence Scrabble Cup 2027 · Register now ($200)
                        </p>
                      </div>
                      <div className="w-11 h-11 rounded-full bg-gisc-gold-bright text-gisc-green-deep flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <FiArrowUpRight className="w-5 h-5" />
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* OFFICIAL PARTNERS & FLYER SHOWCASE */}
            <div className="mt-14">
              {/* Architectural Section Divider */}
              <div className="flex items-center gap-4 mb-7">
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-gisc-gold-muted shrink-0">
                  Sanctioned &amp; Presented By
                </span>
                <div className="h-px flex-1 bg-gradient-to-r from-gisc-gold/50 via-gisc-green/20 to-transparent" />
                <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-gisc-green/70">
                  <HiStar className="w-3.5 h-3.5 text-gisc-gold-muted" />
                  Official Ghana @ 70 Partners
                </span>
              </div>

              {/* Boxless Continuous Auto-Scrolling Official Partner Logos Marquee */}
              <div className="partner-marquee-wrapper relative overflow-hidden py-5">
                {/* Soft Left & Right Cream Fade Edges */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-gisc-cream via-gisc-cream/80 to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-gisc-cream via-gisc-cream/80 to-transparent" />

                <div className="partner-marquee-track items-center">
                  {[0, 1].map((copyIdx) => (
                    <div
                      key={copyIdx}
                      aria-hidden={copyIdx === 1}
                      className="flex items-center shrink-0"
                    >
                      {MARQUEE_HALF.map((partner, idx) => (
                        <div
                          key={`${copyIdx}-${partner.acronym}-${idx}`}
                          className="flex items-center shrink-0"
                        >
                          <div className="px-10 sm:px-14 flex items-center justify-center">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={partner.logo}
                              alt={partner.name}
                              title={partner.name}
                              className="h-20 sm:h-24 w-auto object-contain mix-blend-multiply opacity-95 hover:opacity-100 hover:scale-105 transition-transform duration-300 select-none"
                            />
                          </div>
                          <span className="h-12 w-px bg-gisc-gold/45 shrink-0" />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Official Flyer Banner Card */}
              <div className="mt-5 relative rounded-3xl bg-gisc-green-deep text-gisc-cream border border-gisc-gold/40 overflow-hidden shadow-[0_18px_45px_rgba(8,40,23,0.18)]">
                <div className="p-5 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex items-center gap-5 w-full md:w-auto">
                    {/* Live Miniature Flyer Thumbnail */}
                    <button
                      type="button"
                      onClick={() => setFlyerOpen(true)}
                      className="relative w-16 h-20 sm:w-20 sm:h-24 rounded-xl overflow-hidden border-2 border-gisc-gold-bright/70 shadow-lg shrink-0 group cursor-pointer"
                      aria-label="Open Official Tournament Flyer"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/independence-cup-flyer.jpg"
                        alt="Ghana Independence Scrabble Cup 2027 Flyer Thumbnail"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </button>

                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-gisc-gold-bright">
                        <FiImage className="w-3.5 h-3.5" />
                        Official Tournament Poster
                      </span>
                      <h3 className="mt-1 font-montserrat font-extrabold text-lg sm:text-xl text-gisc-cream">
                        Ghana Independence Scrabble Cup 2027 Flyer
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-gisc-cream/75">
                        Inspect or share the official{" "}
                        <span className="font-playfair italic text-gisc-gold-bright">
                          Ghana @ 70
                        </span>{" "}
                        poster featuring PANASA, SCAG &amp; Ghana Tourism Authority.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setFlyerOpen(true)}
                    className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-3 rounded-full bg-gisc-gold-bright hover:bg-gisc-gold text-gisc-green-deep pl-6 pr-2 py-2 font-montserrat text-xs sm:text-sm font-bold shadow-lg group"
                  >
                    <span>View Official Flyer</span>
                    <span className="w-8 h-8 rounded-full bg-gisc-green-deep text-gisc-cream flex items-center justify-center">
                      <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: DIVISION HUB (3-Column Architectural Championship Tiers) */}
        <section
          id="divisions"
          className="py-16 sm:py-24 px-5 sm:px-8 bg-gisc-cream-deep/65 border-y border-gisc-gold/25"
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full bg-gisc-green/10 border border-gisc-gold/40 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-gisc-green">
                <FiAward className="w-3.5 h-3.5 text-gisc-gold-muted" />
                Quick Access • 3 Rated Tiers
              </div>
              <h2 className="mt-4 font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gisc-green tracking-tight">
                Division Hub
              </h2>
              <p className="mt-3 text-sm sm:text-base text-gisc-ink/75 leading-relaxed">
                Select your rating division for eligibility criteria, championship details, and
                direct registration for the Ghana Independence Scrabble Cup 2027.
              </p>
            </div>

            {/* 3-Column Interactive Championship Tier Cards */}
            <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {DIVISIONS.map((div) => {
                const isActive = openDivision === div.id;
                const accentBar =
                  div.accent === "gold"
                    ? "bg-gisc-gold-bright"
                    : div.accent === "red"
                    ? "bg-gisc-red"
                    : "bg-gisc-green-soft";

                return (
                  <div
                    key={div.id}
                    onClick={() => setOpenDivision(div.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setOpenDivision(div.id);
                      }
                    }}
                    className={`relative rounded-[2rem] border overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-300 ${
                      isActive
                        ? "bg-gisc-green text-gisc-cream border-gisc-gold/60 shadow-[0_24px_55px_rgba(13,59,34,0.22)] lg:-translate-y-1.5"
                        : "bg-gisc-cream-card text-gisc-ink border-gisc-gold/35 hover:border-gisc-gold shadow-[0_12px_32px_rgba(13,59,34,0.06)]"
                    }`}
                  >
                    {/* Top Tier Accent Strip */}
                    <div
                      className={`h-1.5 w-full ${
                        isActive && div.accent === "gold"
                          ? "kente-ribbon"
                          : accentBar
                      }`}
                    />

                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Header: Code + Rating Band Pill */}
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`rounded-xl px-3 py-1 font-montserrat text-[11px] font-extrabold uppercase tracking-[0.18em] ${
                              isActive
                                ? "bg-gisc-green-deep text-gisc-gold-bright border border-gisc-gold/35"
                                : "bg-gisc-green/10 text-gisc-green border border-gisc-green/15"
                            }`}
                          >
                            {div.code}
                          </span>

                          <span
                            className={`rounded-full px-3 py-1 font-montserrat text-xs font-extrabold ${
                              isActive
                                ? "bg-gisc-gold-bright text-gisc-green-deep"
                                : "bg-gisc-cream border border-gisc-gold/45 text-gisc-green"
                            }`}
                          >
                            {div.ratingBand}
                          </span>
                        </div>

                        {/* Title + Italic Playfair Tier Label */}
                        <div className="mt-6">
                          <h3
                            className={`font-montserrat text-2xl sm:text-[1.7rem] font-extrabold tracking-tight ${
                              isActive ? "text-gisc-cream" : "text-gisc-green"
                            }`}
                          >
                            {div.shortTitle}
                          </h3>
                          <p
                            className={`mt-0.5 font-playfair italic text-base ${
                              isActive
                                ? "text-gisc-gold-bright"
                                : "text-gisc-gold-muted"
                            }`}
                          >
                            {div.tierLabel}
                          </p>
                        </div>

                        <p
                          className={`mt-3 text-xs sm:text-sm leading-relaxed ${
                            isActive ? "text-gisc-cream/80" : "text-gisc-ink/75"
                          }`}
                        >
                          {div.description}
                        </p>

                        {/* Structured Spec Grid */}
                        <div
                          className={`mt-6 rounded-2xl p-4 border space-y-2.5 ${
                            isActive
                              ? "bg-gisc-green-deep/70 border-gisc-gold/25"
                              : "bg-gisc-cream border-gisc-green/12"
                          }`}
                        >
                          {div.highlights.map((item, idx) => (
                            <div
                              key={idx}
                              className={`flex items-start gap-2 text-xs font-medium ${
                                isActive ? "text-gisc-cream/90" : "text-gisc-ink/85"
                              }`}
                            >
                              <FiCheckCircle
                                className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                  isActive
                                    ? "text-gisc-gold-bright"
                                    : "text-gisc-green"
                                }`}
                              />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Fee + Action Buttons */}
                      <div
                        className={`mt-6 pt-5 border-t ${
                          isActive
                            ? "border-gisc-cream/15"
                            : "border-gisc-green/12"
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs mb-4">
                          <span
                            className={
                              isActive
                                ? "text-gisc-cream/70 uppercase tracking-wider font-semibold"
                                : "text-gisc-ink/65 uppercase tracking-wider font-semibold"
                            }
                          >
                            Entry Fee
                          </span>
                          <span
                            className={`font-montserrat font-extrabold text-base ${
                              isActive
                                ? "text-gisc-gold-bright"
                                : "text-gisc-green"
                            }`}
                          >
                            $200
                          </span>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openRegistrationFor(div.id);
                            }}
                            className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 font-montserrat text-xs font-bold group ${
                              isActive
                                ? "bg-gisc-gold-bright hover:bg-gisc-gold text-gisc-green-deep"
                                : "bg-gisc-green hover:bg-gisc-green-soft text-gisc-cream"
                            }`}
                          >
                            <span>Register {div.code}</span>
                            <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                          </button>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setScheduleOpen(true);
                            }}
                            aria-label={`View schedule for ${div.title}`}
                            className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 ${
                              isActive
                                ? "border-gisc-cream/30 hover:bg-white/10 text-gisc-gold-bright"
                                : "border-gisc-green/25 hover:bg-gisc-green/10 text-gisc-green"
                            }`}
                          >
                            <FiCalendar className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4: BRANDED FOOTER CARD */}
        <PortalFooter onOpenFlyer={() => setFlyerOpen(true)} />
      </div>

      {/* Interactive Drawer & Flyer Lightbox */}
      <ScheduleModal
        isOpen={scheduleOpen}
        onClose={() => setScheduleOpen(false)}
        onOpenRegister={() => openRegistrationFor("division-a")}
      />
      <FlyerModal isOpen={flyerOpen} onClose={() => setFlyerOpen(false)} />
    </>
  );
}

IndependenceCupPage.standaloneLayout = true;
