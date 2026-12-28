import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiAward,
  FiCalendar,
  FiSearch,
  FiTrendingUp,
} from "react-icons/fi";
import { HiStar } from "react-icons/hi2";
import { ratingData } from "../../../pages/api/ratingData";
import { fetchRatingsFromBackend } from "../../../lib/backendClient";

function getDivisionForRating(rating) {
  const num = Number(rating) || 0;
  if (num >= 1800) {
    return {
      id: "div-a",
      code: "DIV A",
      label: "Division A (1800+)",
      cls: "bg-gisc-gold-bright/25 text-gisc-green-deep border-gisc-gold",
    };
  }
  if (num >= 1600) {
    return {
      id: "div-b",
      code: "DIV B",
      label: "Division B (1600–1799)",
      cls: "bg-gisc-green/12 text-gisc-green border-gisc-green/30",
    };
  }
  return {
    id: "div-c",
    code: "DIV C",
    label: "Division C (≤1599)",
    cls: "bg-gisc-red/12 text-gisc-red border-gisc-red/30",
  };
}

function RatedContainer({ initialRatings = null }) {
  const [liveRatings, setLiveRatings] = useState(
    Array.isArray(initialRatings) && initialRatings.length > 0
      ? initialRatings
      : ratingData
  );
  const [divisionFilter, setDivisionFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("rating_desc");
  const [visibleCount, setVisibleCount] = useState(15);

  useEffect(() => {
    let active = true;
    fetchRatingsFromBackend().then((res) => {
      if (active && res && Array.isArray(res.ratings) && res.ratings.length > 0) {
        setLiveRatings(res.ratings);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const rankedAll = useMemo(() => {
    return [...liveRatings]
      .sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0))
      .map((player, idx) => ({
        ...player,
        rank: idx + 1,
        divInfo: getDivisionForRating(player.rating),
      }));
  }, [liveRatings]);

  const topThree = rankedAll.slice(0, 3);

  const counts = useMemo(
    () => ({
      all: rankedAll.length,
      "div-a": rankedAll.filter((p) => p.divInfo.id === "div-a").length,
      "div-b": rankedAll.filter((p) => p.divInfo.id === "div-b").length,
      "div-c": rankedAll.filter((p) => p.divInfo.id === "div-c").length,
    }),
    [rankedAll]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = rankedAll.filter((p) => {
      if (divisionFilter !== "all" && p.divInfo.id !== divisionFilter) {
        return false;
      }
      if (!q) return true;
      return (
        String(p.name || "").toLowerCase().includes(q) ||
        String(p.state || "").toLowerCase().includes(q) ||
        String(p.country || "").toLowerCase().includes(q)
      );
    });

    if (sortBy === "games_desc") {
      list = [...list].sort(
        (a, b) => (Number(b.totalGames) || 0) - (Number(a.totalGames) || 0)
      );
    } else if (sortBy === "name_asc") {
      list = [...list].sort((a, b) =>
        String(a.name || "").localeCompare(String(b.name || ""))
      );
    }
    return list;
  }, [rankedAll, divisionFilter, search, sortBy]);

  const visibleRows = filtered.slice(0, visibleCount);

  const filterTabs = [
    { id: "all", label: "All Players", count: counts.all },
    { id: "div-a", label: "Division A (1800+)", count: counts["div-a"] },
    { id: "div-b", label: "Division B (1600–1799)", count: counts["div-b"] },
    { id: "div-c", label: "Division C (≤1599)", count: counts["div-c"] },
  ];

  return (
    <div className="bg-gisc-cream bg-grid-cream min-h-screen pb-24">
      {/* Dark Architectural Header Band + Top 3 Podium */}
      <section className="relative bg-black bg-grid-forest text-white py-16 sm:py-20 px-5 sm:px-8 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-20 right-0 w-96 h-96 rounded-full opacity-[0.09] blur-3xl"
          style={{ background: "#FFD100" }}
        />
        <div className="relative max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-siteyellow/35 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-siteyellow">
                <HiStar className="w-3.5 h-3.5" />
                <span>Official SCAG Leaderboard · {rankedAll.length} Rated</span>
              </div>
              <h1 className="mt-4 font-montserrat text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
                Player{" "}
                <span className="font-playfair font-normal italic text-siteyellow">
                  Ratings
                </span>
              </h1>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-white/75 leading-relaxed">
                Explore official SCAG player rankings, games played, and
                eligibility bands for the Ghana Independence Scrabble Cup 2027.
              </p>
            </div>

            <Link
              href="/independence-cup/register"
              className="self-start lg:self-auto inline-flex items-center gap-3 rounded-full bg-siteyellow hover:bg-white text-black pl-6 pr-2 py-2 font-montserrat text-xs sm:text-sm font-bold shadow-lg group shrink-0"
            >
              <span>Enter Ghana @ 70 Cup</span>
              <span className="w-8 h-8 rounded-full bg-black text-siteyellow flex items-center justify-center">
                <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>

          {/* Top 3 Podium Spotlight */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {topThree.map((player, idx) => (
              <div
                key={player.id}
                className={`rounded-3xl p-5 border flex items-center justify-between gap-4 ${
                  idx === 0
                    ? "bg-gisc-green border-siteyellow/60 shadow-[0_18px_45px_rgba(255,209,0,0.12)]"
                    : "bg-white/[0.05] border-white/15"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-11 h-11 rounded-2xl font-montserrat font-extrabold text-sm flex items-center justify-center shrink-0 ${
                      idx === 0
                        ? "bg-siteyellow text-black"
                        : "bg-white/10 text-siteyellow border border-white/15"
                    }`}
                  >
                    #{player.rank}
                  </div>
                  <div className="min-w-0">
                    <p className="font-montserrat font-bold text-base text-white truncate">
                      {player.name}
                    </p>
                    <p className="font-mono text-[11px] text-white/65">
                      {player.state} · {player.country} · {player.totalGames} games
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-siteyellow/80">
                    Rating
                  </p>
                  <p className="font-montserrat text-2xl font-extrabold text-siteyellow">
                    {player.rating}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="kente-ribbon h-1.5 w-full absolute bottom-0 left-0" />
      </section>

      {/* Filter Controls + Leaderboard */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((tab) => {
              const active = divisionFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setDivisionFilter(tab.id);
                    setVisibleCount(15);
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-montserrat text-xs font-bold border ${
                    active
                      ? "bg-gisc-green text-white border-gisc-green shadow-md"
                      : "bg-white text-black border-black/15 hover:border-gisc-gold"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded-full ${
                      active
                        ? "bg-siteyellow text-black"
                        : "bg-black/5 text-black/70"
                    }`}
                  >
                    {String(tab.count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative">
              <FiSearch className="w-4 h-4 text-black/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(15);
                }}
                placeholder="Search player or code..."
                className="w-full sm:w-60 rounded-full border border-black/15 bg-white pl-10 pr-4 py-2 text-xs sm:text-sm text-black focus:outline-none focus:border-gisc-gold"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-full border border-black/15 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-gisc-green focus:outline-none focus:border-gisc-gold"
            >
              <option value="rating_desc">Sort: Rating (High → Low)</option>
              <option value="games_desc">Sort: Most Games</option>
              <option value="name_asc">Sort: Name (A → Z)</option>
            </select>
          </div>
        </div>

        {/* Results */}
        <div className="mt-8">
          {filtered.length === 0 ? (
            <div className="rounded-3xl bg-white border border-black/10 p-12 text-center">
              <p className="font-montserrat text-lg font-bold text-black">
                No rated players match your search
              </p>
              <button
                type="button"
                onClick={() => {
                  setDivisionFilter("all");
                  setSearch("");
                }}
                className="mt-4 rounded-full bg-black text-white px-5 py-2 text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              {/* Desktop Editorial Table */}
              <div className="hidden md:block rounded-3xl bg-white border border-black/10 overflow-hidden shadow-[0_14px_45px_rgba(0,0,0,0.06)]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gisc-green text-white font-mono text-[11px] uppercase tracking-[0.16em]">
                      <th className="py-4 px-5">Rank</th>
                      <th className="py-4 px-5">Player</th>
                      <th className="py-4 px-5">Code / Country</th>
                      <th className="py-4 px-5">Division</th>
                      <th className="py-4 px-5 text-right">Games</th>
                      <th className="py-4 px-5 text-right">Last Played</th>
                      <th className="py-4 px-5 text-right">Rating</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 text-sm">
                    {visibleRows.map((p) => (
                      <tr
                        key={p.id}
                        className="hover:bg-gisc-cream/70 transition-colors"
                      >
                        <td className="py-4 px-5">
                          <span
                            className={`inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono text-xs font-extrabold ${
                              p.rank <= 3
                                ? "bg-siteyellow text-black"
                                : "bg-black/5 text-gisc-green"
                            }`}
                          >
                            {String(p.rank).padStart(2, "0")}
                          </span>
                        </td>
                        <td className="py-4 px-5 font-montserrat font-bold text-black">
                          {p.name}
                        </td>
                        <td className="py-4 px-5 font-mono text-xs text-black/65">
                          {p.state} · {p.country}
                        </td>
                        <td className="py-4 px-5">
                          <span
                            className={`inline-flex items-center rounded-full border px-3 py-0.5 font-montserrat text-[10px] font-extrabold ${p.divInfo.cls}`}
                          >
                            {p.divInfo.code}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-right font-mono text-xs text-black/75">
                          {p.totalGames}
                        </td>
                        <td className="py-4 px-5 text-right font-mono text-xs text-black/60">
                          {p.lastPlayed}
                        </td>
                        <td className="py-4 px-5 text-right font-mono font-extrabold text-base text-gisc-green">
                          {p.rating}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Stacked Cards */}
              <div className="md:hidden space-y-3">
                {visibleRows.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-2xl bg-white border border-black/10 p-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-xl font-mono text-xs font-extrabold flex items-center justify-center shrink-0 ${
                            p.rank <= 3
                              ? "bg-siteyellow text-black"
                              : "bg-black/5 text-gisc-green"
                          }`}
                        >
                          #{p.rank}
                        </span>
                        <div className="min-w-0">
                          <p className="font-montserrat font-bold text-black truncate">
                            {p.name}
                          </p>
                          <p className="font-mono text-[11px] text-black/60">
                            {p.state} · {p.country}
                          </p>
                        </div>
                      </div>
                      <p className="font-mono text-lg font-extrabold text-gisc-green shrink-0">
                        {p.rating}
                      </p>
                    </div>
                    <div className="mt-3 pt-3 border-t border-black/10 flex items-center justify-between text-[11px] text-black/65">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-montserrat text-[10px] font-extrabold ${p.divInfo.cls}`}
                      >
                        {p.divInfo.code}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <FiTrendingUp className="w-3 h-3" />
                        {p.totalGames} games
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <FiCalendar className="w-3 h-3" />
                        {p.lastPlayed}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Load More Button */}
              {visibleCount < filtered.length && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + 15)}
                    className="inline-flex items-center gap-2 rounded-full bg-black hover:bg-siteyellow text-white hover:text-black px-6 py-2.5 font-montserrat text-xs font-bold shadow-md"
                  >
                    <span>
                      Load More Players ({visibleRows.length} of{" "}
                      {filtered.length})
                    </span>
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default RatedContainer;
