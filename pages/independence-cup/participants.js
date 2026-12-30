import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import SeoHead, {
  buildBreadcrumbSchema,
} from "../../src/components/SEO/SeoHead";
import {
  FiArrowRight,
  FiAward,
  FiChevronRight,
  FiGlobe,
  FiSearch,
  FiUsers,
} from "react-icons/fi";
import PortalNavbar from "../../src/components/IndependenceCup/PortalNavbar";
import PortalFooter from "../../src/components/IndependenceCup/PortalFooter";
import { fetchIndependenceParticipants } from "../../lib/backendClient";

const DIVISION_BADGE_MAP = {
  "Division A (1800 upward)": {
    code: "DIV A",
    cls: "bg-gisc-gold-bright/25 text-gisc-green-deep border-gisc-gold",
  },
  "Division B (1600–1799)": {
    code: "DIV B",
    cls: "bg-gisc-green/12 text-gisc-green border-gisc-green/30",
  },
  "Division C (1599 downward)": {
    code: "DIV C",
    cls: "bg-gisc-red/12 text-gisc-red border-gisc-red/30",
  },
};

export default function IndependenceCupParticipantsPage() {
  const [participants, setParticipants] = useState([]);
  const [counts, setCounts] = useState({
    total: 0,
    divisionA: 0,
    divisionB: 0,
    divisionC: 0,
  });
  const [loading, setLoading] = useState(true);
  const [activeDivision, setActiveDivision] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("rating_desc");

  useEffect(() => {
    let active = true;
    fetchIndependenceParticipants()
      .then((data) => {
        if (!active) return;
        setParticipants(Array.isArray(data.participants) ? data.participants : []);
        if (data.counts) setCounts(data.counts);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const countriesCount = useMemo(() => {
    const set = new Set(
      participants.map((p) => (p.country || "").trim().toLowerCase()).filter(Boolean)
    );
    return set.size;
  }, [participants]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = participants.filter((p) => {
      const divMatch =
        activeDivision === "all" || p.division === activeDivision;
      if (!divMatch) return false;
      if (!q) return true;
      return (
        String(p.fullName || "").toLowerCase().includes(q) ||
        String(p.country || "").toLowerCase().includes(q) ||
        String(p.club || "").toLowerCase().includes(q) ||
        String(p.passId || "").toLowerCase().includes(q)
      );
    });

    list = [...list].sort((a, b) => {
      if (sortBy === "rating_desc") {
        return (b.rating ?? -1) - (a.rating ?? -1);
      }
      if (sortBy === "name_asc") {
        return String(a.fullName || "").localeCompare(String(b.fullName || ""));
      }
      return (
        new Date(b.registeredAt || 0).getTime() -
        new Date(a.registeredAt || 0).getTime()
      );
    });

    return list;
  }, [participants, activeDivision, search, sortBy]);

  const filterTabs = [
    { id: "all", label: "All Divisions", count: counts.total },
    {
      id: "Division A (1800 upward)",
      label: "Division A (1800+)",
      count: counts.divisionA,
    },
    {
      id: "Division B (1600–1799)",
      label: "Division B (1600–1799)",
      count: counts.divisionB,
    },
    {
      id: "Division C (1599 downward)",
      label: "Division C (≤1599)",
      count: counts.divisionC,
    },
  ];

  return (
    <>
      <SeoHead
        title="Registered Participants Roster | Ghana Independence Scrabble Cup 2027"
        description="View the live registered player roster for the Ghana Independence Scrabble Cup 2027 (Ghana @ 70) across Division A (1800+), Division B (1600–1799), and Division C (1599 downward)."
        path="/independence-cup/participants"
        image="/images/independence-cup-flyer.jpg"
        imageAlt="Ghana Independence Scrabble Cup 2027 Participants Roster"
        keywords="Ghana Independence Scrabble Cup participants, Ghana @ 70 Scrabble players, Accra 2027 Scrabble roster"
        jsonLd={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Independence Cup 2027", path: "/independence-cup" },
          { name: "Participants Roster", path: "/independence-cup/participants" },
        ])}
      />

      <div className="min-h-screen bg-gisc-cream text-gisc-ink font-inter selection:bg-gisc-gold-bright selection:text-gisc-green-deep">
        <PortalNavbar />

        {/* COMPACT ARCHITECTURAL HEADER BAND */}
        <section className="relative bg-gisc-green-deep bg-grid-forest text-gisc-cream pt-32 pb-16 sm:pt-36 sm:pb-20 overflow-hidden">
          <div
            className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full opacity-15 blur-3xl"
            style={{ background: "#E8B93A" }}
          />
          <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex items-center gap-2 text-xs text-gisc-cream/65 font-medium">
              <Link
                href="/independence-cup"
                className="hover:text-gisc-gold-bright"
              >
                Independence Cup
              </Link>
              <FiChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className="text-gisc-gold-bright">Participants</span>
            </div>

            <div className="mt-5 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-gisc-gold-bright">
                  02 / COMPETITOR ROSTER
                </p>
                <h1 className="mt-3 font-montserrat text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.02] tracking-tight text-gisc-cream">
                  Registered{" "}
                  <span className="font-playfair font-normal italic text-gisc-gold-bright">
                    Participants
                  </span>
                </h1>
              </div>

              <Link
                href="/independence-cup/register"
                className="self-start lg:self-auto inline-flex items-center gap-3 rounded-full bg-gisc-gold-bright hover:bg-gisc-gold text-gisc-green-deep pl-6 pr-2 py-2 font-montserrat text-sm font-bold shadow-lg group"
              >
                <span>Register Now ($200)</span>
                <span className="w-8 h-8 rounded-full bg-gisc-green-deep text-gisc-cream flex items-center justify-center">
                  <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </div>

            {/* 4-Stat Live Summary Strip */}
            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {[
                {
                  label: "Total Registered",
                  value: counts.total,
                  accent: "text-gisc-gold-bright",
                },
                {
                  label: "Division A (1800+)",
                  value: counts.divisionA,
                  accent: "text-gisc-cream",
                },
                {
                  label: "Division B (1600–1799)",
                  value: counts.divisionB,
                  accent: "text-gisc-cream",
                },
                {
                  label: "Division C (≤1599)",
                  value: counts.divisionC,
                  accent: "text-gisc-cream",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white/[0.06] border border-gisc-gold/25 px-5 py-4 backdrop-blur-sm"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gisc-cream/65">
                    {stat.label}
                  </p>
                  <p
                    className={`mt-1.5 font-montserrat text-3xl font-extrabold ${stat.accent}`}
                  >
                    {String(stat.value).padStart(2, "0")}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="kente-ribbon h-1.5 w-full absolute bottom-0 left-0" />
        </section>

        {/* ROSTER CONTROLS + TABLE / EMPTY STATE */}
        <main className="bg-gisc-cream bg-grid-cream py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            {/* Numbered Filter Pills (dynamite-scrabble pattern) */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {filterTabs.map((tab) => {
                  const active = activeDivision === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveDivision(tab.id)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-montserrat font-bold border ${
                        active
                          ? "bg-gisc-green text-gisc-cream border-gisc-green shadow-md"
                          : "bg-gisc-cream-card text-gisc-green border-gisc-green/15 hover:border-gisc-gold"
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`font-mono text-[10px] px-2 py-0.5 rounded-full ${
                          active
                            ? "bg-gisc-gold-bright text-gisc-green-deep"
                            : "bg-gisc-green/10 text-gisc-green"
                        }`}
                      >
                        {String(tab.count).padStart(2, "0")}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search + Sort */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <div className="relative">
                  <FiSearch className="w-4 h-4 text-gisc-green/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search player, country, club..."
                    className="w-full sm:w-64 rounded-full border border-gisc-green/20 bg-gisc-cream-card pl-10 pr-4 py-2 text-xs sm:text-sm text-gisc-ink focus:outline-none focus:border-gisc-gold"
                  />
                </div>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-full border border-gisc-green/20 bg-gisc-cream-card px-4 py-2 text-xs sm:text-sm font-semibold text-gisc-green focus:outline-none focus:border-gisc-gold"
                >
                  <option value="rating_desc">Sort: Rating (High → Low)</option>
                  <option value="name_asc">Sort: Name (A → Z)</option>
                  <option value="recent">Sort: Most Recent</option>
                </select>
              </div>
            </div>

            {/* Roster Content */}
            <div className="mt-8">
              {loading ? (
                <div className="rounded-3xl bg-gisc-cream-card border border-gisc-green/12 p-14 text-center">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-gisc-gold-muted">
                    Loading live roster...
                  </p>
                </div>
              ) : participants.length === 0 ? (
                /* CLEAN EDITORIAL EMPTY STATE READY FOR LIVE REGISTRATIONS */
                <div className="rounded-3xl bg-gisc-cream-card border border-gisc-gold/35 p-10 sm:p-16 text-center shadow-[0_14px_40px_rgba(13,59,34,0.06)]">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gisc-green text-gisc-gold-bright flex items-center justify-center shadow-md">
                    <FiUsers className="w-7 h-7" />
                  </div>
                  <p className="mt-6 font-mono text-xs font-bold uppercase tracking-[0.2em] text-gisc-gold-muted">
                    Live Registration Open · Ghana @ 70
                  </p>
                  <h2 className="mt-2 font-montserrat text-2xl sm:text-3xl font-extrabold text-gisc-green">
                    No Competitors Registered Yet
                  </h2>
                  <p className="mt-3 max-w-lg mx-auto text-sm text-gisc-ink/75 leading-relaxed">
                    Registrations for the{" "}
                    <strong>Ghana Independence Scrabble Cup 2027</strong> are
                    now open across Division A (1800 upward), Division B
                    (1600–1799), and Division C (1599 downward). Be the first to
                    claim your Official Competitor Pass.
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Link
                      href="/independence-cup/register"
                      className="inline-flex items-center gap-3 rounded-full bg-gisc-green hover:bg-gisc-green-soft text-gisc-cream pl-6 pr-2 py-2.5 font-montserrat text-sm font-bold shadow-lg group"
                    >
                      <span>Be the First to Register ($200)</span>
                      <span className="w-8 h-8 rounded-full bg-gisc-gold-bright text-gisc-green-deep flex items-center justify-center">
                        <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </div>
                </div>
              ) : filtered.length === 0 ? (
                <div className="rounded-3xl bg-gisc-cream-card border border-gisc-green/12 p-12 text-center">
                  <p className="font-montserrat text-lg font-bold text-gisc-green">
                    No players match your current filter
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveDivision("all");
                      setSearch("");
                    }}
                    className="mt-4 rounded-full bg-gisc-green text-gisc-cream px-5 py-2 text-xs font-bold"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <>
                  {/* Meta Bar */}
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-gisc-ink/70">
                    <span>
                      Showing{" "}
                      <strong className="text-gisc-green">
                        {filtered.length}
                      </strong>{" "}
                      of {participants.length} registered competitor
                      {participants.length === 1 ? "" : "s"}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-gisc-green">
                      <FiGlobe className="w-3.5 h-3.5 text-gisc-gold-muted" />
                      {countriesCount}{" "}
                      {countriesCount === 1 ? "Country" : "Countries"}{" "}
                      Represented
                    </span>
                  </div>

                  {/* Desktop Editorial Table */}
                  <div className="hidden md:block rounded-3xl bg-gisc-cream-card border border-gisc-gold/35 overflow-hidden shadow-[0_14px_40px_rgba(13,59,34,0.06)]">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-gisc-green text-gisc-cream font-mono text-[11px] uppercase tracking-[0.16em]">
                          <th className="py-4 px-5">#</th>
                          <th className="py-4 px-5">Player</th>
                          <th className="py-4 px-5">Country</th>
                          <th className="py-4 px-5">Division</th>
                          <th className="py-4 px-5 text-right">Rating</th>
                          <th className="py-4 px-5 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gisc-green/10 text-sm">
                        {filtered.map((p, idx) => {
                          const badge =
                            DIVISION_BADGE_MAP[p.division] ||
                            DIVISION_BADGE_MAP["Division A (1800 upward)"];
                          return (
                            <tr
                              key={p.id}
                              className="hover:bg-gisc-cream/80 transition-colors"
                            >
                              <td className="py-4 px-5 font-mono text-xs font-bold text-gisc-gold-muted">
                                {String(idx + 1).padStart(2, "0")}
                              </td>
                              <td className="py-4 px-5">
                                <p className="font-montserrat font-bold text-gisc-green">
                                  {p.fullName}
                                </p>
                                <p className="text-xs text-gisc-ink/60 mt-0.5">
                                  {p.club || p.passId}
                                </p>
                              </td>
                              <td className="py-4 px-5 font-medium text-gisc-ink/85">
                                {p.country}
                              </td>
                              <td className="py-4 px-5">
                                <span
                                  className={`inline-flex items-center rounded-full border px-3 py-1 font-montserrat text-[11px] font-extrabold ${badge.cls}`}
                                >
                                  {badge.code}
                                </span>
                              </td>
                              <td className="py-4 px-5 text-right font-mono font-bold text-gisc-green">
                                {p.rating !== null ? p.rating : "Unrated"}
                              </td>
                              <td className="py-4 px-5 text-right">
                                <span
                                  className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold ${
                                    p.status === "Confirmed"
                                      ? "bg-gisc-green text-gisc-gold-bright"
                                      : "bg-gisc-gold-bright/20 text-gisc-green-deep"
                                  }`}
                                >
                                  {p.status}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Stacked Cards */}
                  <div className="md:hidden space-y-3">
                    {filtered.map((p, idx) => {
                      const badge =
                        DIVISION_BADGE_MAP[p.division] ||
                        DIVISION_BADGE_MAP["Division A (1800 upward)"];
                      return (
                        <div
                          key={p.id}
                          className="rounded-2xl bg-gisc-cream-card border border-gisc-gold/30 p-4 shadow-sm"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-mono text-[10px] font-bold text-gisc-gold-muted">
                                #{String(idx + 1).padStart(2, "0")} · {p.passId}
                              </p>
                              <h3 className="font-montserrat font-bold text-gisc-green text-base mt-0.5">
                                {p.fullName}
                              </h3>
                              <p className="text-xs text-gisc-ink/70">
                                {p.country}
                                {p.club ? ` · ${p.club}` : ""}
                              </p>
                            </div>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 font-montserrat text-[10px] font-extrabold ${badge.cls}`}
                            >
                              {badge.code}
                            </span>
                          </div>
                          <div className="mt-3 pt-3 border-t border-gisc-green/10 flex items-center justify-between text-xs">
                            <span className="font-mono font-bold text-gisc-green">
                              Rating: {p.rating !== null ? p.rating : "Unrated"}
                            </span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 font-bold text-[10px] ${
                                p.status === "Confirmed"
                                  ? "bg-gisc-green text-gisc-gold-bright"
                                  : "bg-gisc-gold-bright/25 text-gisc-green-deep"
                              }`}
                            >
                              {p.status}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </div>
        </main>

        <PortalFooter />
      </div>
    </>
  );
}

IndependenceCupParticipantsPage.standaloneLayout = true;
