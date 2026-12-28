import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiAward,
  FiCalendar,
  FiChevronDown,
  FiImage,
  FiLayers,
  FiMapPin,
  FiMenu,
  FiUsers,
  FiX,
} from "react-icons/fi";

const SCRABBLE_TILES = [
  { letter: "G", points: 2 },
  { letter: "H", points: 4 },
  { letter: "A", points: 1 },
  { letter: "N", points: 1 },
  { letter: "A", points: 1 },
];

export default function PortalNavbar({ onOpenSchedule, onOpenFlyer }) {
  const router = useRouter();
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const path = router.pathname;
  const isHome = path === "/independence-cup";
  const isRegister = path === "/independence-cup/register";
  const isParticipants = path === "/independence-cup/participants";

  useEffect(() => {
    if (!submenuOpen) return;
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setSubmenuOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === "Escape") setSubmenuOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [submenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", handleKey);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Top subtle Kente woven border strip */}
      <div className="kente-ribbon h-1.5 w-full fixed top-0 left-0 z-[60]" />

      <header className="fixed top-3.5 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <nav
            aria-label="Ghana Independence Scrabble Cup Navigation"
            className="flex items-center justify-between gap-2 rounded-full bg-gisc-green/95 backdrop-blur-md border border-gisc-gold/35 px-2.5 sm:px-5 py-2 sm:py-2.5 shadow-[0_14px_40px_rgba(8,40,23,0.28)]"
          >
            {/* Left: Scrabble Tiles + Brand Lockup */}
            <Link
              href="/independence-cup"
              className="flex items-center gap-2 sm:gap-3 group shrink-0"
            >
              <div className="flex items-center gap-0.5 sm:gap-1">
                {SCRABBLE_TILES.map((tile, idx) => (
                  <span
                    key={idx}
                    className="relative w-6 h-6 sm:w-8 sm:h-8 rounded-md bg-gisc-cream text-gisc-green-deep border border-gisc-gold/70 shadow-sm flex items-center justify-center font-montserrat font-extrabold text-[11px] sm:text-sm leading-none"
                  >
                    {tile.letter}
                    <span className="absolute bottom-0.5 right-0.5 text-[6px] sm:text-[7px] font-bold text-gisc-green/80 leading-none">
                      {tile.points}
                    </span>
                  </span>
                ))}
              </div>
              <div className="hidden md:flex flex-col leading-tight">
                <div className="flex items-center gap-1.5">
                  <span className="font-montserrat text-xs font-extrabold tracking-wider text-gisc-cream uppercase">
                    SCAG
                  </span>
                  <span className="rounded bg-gisc-red px-1.5 py-0.5 font-montserrat text-[9px] font-extrabold uppercase tracking-wider text-white">
                    Ghana @ 70
                  </span>
                </div>
                <span className="text-[11px] text-gisc-cream/75 font-medium">
                  Independence Cup 2027
                </span>
              </div>
            </Link>

            {/* Center: Public Nav Links (No Admin Link) */}
            <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-gisc-cream/90">
              <Link
                href="/independence-cup"
                className={
                  isHome
                    ? "text-gisc-gold-bright font-semibold"
                    : "hover:text-gisc-gold-bright"
                }
              >
                Overview
              </Link>

              {/* Modern Mega-Popover Tournament Submenu */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setSubmenuOpen((prev) => !prev)}
                  aria-expanded={submenuOpen}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 ${
                    submenuOpen
                      ? "bg-white/10 text-gisc-gold-bright"
                      : "hover:text-gisc-gold-bright"
                  }`}
                >
                  <span>Tournament</span>
                  <FiChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      submenuOpen
                        ? "rotate-180 text-gisc-gold-bright"
                        : "opacity-80"
                    }`}
                  />
                </button>

                {submenuOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 mt-4 w-[460px] rounded-3xl bg-gisc-green-deep border border-gisc-gold/45 shadow-[0_28px_70px_rgba(8,40,23,0.65)] overflow-hidden text-gisc-cream z-[70]">
                    <div className="kente-ribbon h-1 w-full" />

                    <div className="p-4">
                      <div className="flex items-center justify-between px-2 pb-3 mb-2 border-b border-white/10">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-gisc-gold-bright">
                          Ghana @ 70 · Tournament Portal
                        </span>
                        <span className="text-[11px] text-gisc-cream/60">
                          18–21 Mar 2027
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <Link
                          href="/independence-cup#showcase"
                          onClick={() => setSubmenuOpen(false)}
                          className="group flex items-start gap-3 rounded-2xl p-3 hover:bg-white/[0.08] border border-transparent hover:border-gisc-gold/25"
                        >
                          <div className="w-9 h-9 rounded-xl bg-gisc-gold-bright/15 text-gisc-gold-bright group-hover:bg-gisc-gold-bright group-hover:text-gisc-green-deep flex items-center justify-center shrink-0">
                            <FiAward className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-montserrat text-xs font-bold text-gisc-cream group-hover:text-gisc-gold-bright flex items-center gap-1">
                              <span>Showcase</span>
                              <FiArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100" />
                            </p>
                            <p className="text-[11px] text-gisc-cream/65 mt-0.5 leading-snug">
                              $5,000 prize &amp; event highlights
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/independence-cup#divisions"
                          onClick={() => setSubmenuOpen(false)}
                          className="group flex items-start gap-3 rounded-2xl p-3 hover:bg-white/[0.08] border border-transparent hover:border-gisc-gold/25"
                        >
                          <div className="w-9 h-9 rounded-xl bg-gisc-gold-bright/15 text-gisc-gold-bright group-hover:bg-gisc-gold-bright group-hover:text-gisc-green-deep flex items-center justify-center shrink-0">
                            <FiLayers className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-montserrat text-xs font-bold text-gisc-cream group-hover:text-gisc-gold-bright flex items-center gap-1">
                              <span>Division Hub</span>
                              <FiArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100" />
                            </p>
                            <p className="text-[11px] text-gisc-cream/65 mt-0.5 leading-snug">
                              Divisions A, B &amp; C tiers
                            </p>
                          </div>
                        </Link>

                        {onOpenSchedule ? (
                          <button
                            type="button"
                            onClick={() => {
                              setSubmenuOpen(false);
                              onOpenSchedule();
                            }}
                            className="group text-left flex items-start gap-3 rounded-2xl p-3 hover:bg-white/[0.08] border border-transparent hover:border-gisc-gold/25"
                          >
                            <div className="w-9 h-9 rounded-xl bg-gisc-gold-bright/15 text-gisc-gold-bright group-hover:bg-gisc-gold-bright group-hover:text-gisc-green-deep flex items-center justify-center shrink-0">
                              <FiCalendar className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-montserrat text-xs font-bold text-gisc-cream group-hover:text-gisc-gold-bright flex items-center gap-1">
                                <span>Schedule</span>
                                <FiArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100" />
                              </p>
                              <p className="text-[11px] text-gisc-cream/65 mt-0.5 leading-snug">
                                4-day program &amp; countdown
                              </p>
                            </div>
                          </button>
                        ) : (
                          <Link
                            href="/independence-cup"
                            onClick={() => setSubmenuOpen(false)}
                            className="group flex items-start gap-3 rounded-2xl p-3 hover:bg-white/[0.08] border border-transparent hover:border-gisc-gold/25"
                          >
                            <div className="w-9 h-9 rounded-xl bg-gisc-gold-bright/15 text-gisc-gold-bright group-hover:bg-gisc-gold-bright group-hover:text-gisc-green-deep flex items-center justify-center shrink-0">
                              <FiCalendar className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-montserrat text-xs font-bold text-gisc-cream group-hover:text-gisc-gold-bright">
                                Schedule
                              </p>
                              <p className="text-[11px] text-gisc-cream/65 mt-0.5 leading-snug">
                                18–21st March, 2027
                              </p>
                            </div>
                          </Link>
                        )}

                        {onOpenFlyer ? (
                          <button
                            type="button"
                            onClick={() => {
                              setSubmenuOpen(false);
                              onOpenFlyer();
                            }}
                            className="group text-left flex items-start gap-3 rounded-2xl p-3 hover:bg-white/[0.08] border border-transparent hover:border-gisc-gold/25"
                          >
                            <div className="w-9 h-9 rounded-xl bg-gisc-gold-bright/15 text-gisc-gold-bright group-hover:bg-gisc-gold-bright group-hover:text-gisc-green-deep flex items-center justify-center shrink-0">
                              <FiImage className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-montserrat text-xs font-bold text-gisc-cream group-hover:text-gisc-gold-bright flex items-center gap-1">
                                <span>Official Flyer</span>
                                <FiArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100" />
                              </p>
                              <p className="text-[11px] text-gisc-cream/65 mt-0.5 leading-snug">
                                View Ghana @ 70 poster
                              </p>
                            </div>
                          </button>
                        ) : (
                          <Link
                            href="/independence-cup/participants"
                            onClick={() => setSubmenuOpen(false)}
                            className="group flex items-start gap-3 rounded-2xl p-3 hover:bg-white/[0.08] border border-transparent hover:border-gisc-gold/25"
                          >
                            <div className="w-9 h-9 rounded-xl bg-gisc-gold-bright/15 text-gisc-gold-bright group-hover:bg-gisc-gold-bright group-hover:text-gisc-green-deep flex items-center justify-center shrink-0">
                              <FiUsers className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-montserrat text-xs font-bold text-gisc-cream group-hover:text-gisc-gold-bright">
                                Live Roster
                              </p>
                              <p className="text-[11px] text-gisc-cream/65 mt-0.5 leading-snug">
                                View registered players
                              </p>
                            </div>
                          </Link>
                        )}
                      </div>
                    </div>

                    <div className="bg-black/25 border-t border-white/10 px-5 py-3 flex items-center justify-between text-[11px]">
                      <span className="inline-flex items-center gap-1.5 text-gisc-cream/70">
                        <FiMapPin className="w-3.5 h-3.5 text-gisc-gold-bright" />
                        Wan Shi Gardens, Accra
                      </span>
                      <Link
                        href="/"
                        onClick={() => setSubmenuOpen(false)}
                        className="inline-flex items-center gap-1 font-montserrat font-bold text-gisc-gold-bright hover:underline"
                      >
                        <FiArrowLeft className="w-3 h-3" />
                        <span>SCAG Main Site</span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/independence-cup/participants"
                className={
                  isParticipants
                    ? "text-gisc-gold-bright font-semibold"
                    : "hover:text-gisc-gold-bright"
                }
              >
                Participants
              </Link>

              <Link
                href="/"
                className="text-xs text-gisc-cream/70 hover:text-gisc-gold-bright border-l border-gisc-cream/20 pl-5"
              >
                SCAG Home
              </Link>
            </div>

            {/* Right: Primary Pill CTA + Mobile Drawer Trigger */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <Link
                href="/independence-cup/register"
                className={`inline-flex items-center gap-2 rounded-full border pl-3 sm:pl-4 pr-1 sm:pr-1.5 py-1 sm:py-1.5 text-[11px] sm:text-sm font-semibold group ${
                  isRegister
                    ? "bg-gisc-gold-bright text-gisc-green-deep border-gisc-gold-bright"
                    : "bg-gisc-green-deep hover:bg-gisc-gold-bright hover:text-gisc-green-deep border-gisc-gold/50 text-gisc-cream"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full animate-pulse shrink-0 ${
                    isRegister
                      ? "bg-gisc-green-deep"
                      : "bg-gisc-gold-bright group-hover:bg-gisc-green-deep"
                  }`}
                />
                <span className="sm:hidden whitespace-nowrap">Register</span>
                <span className="hidden sm:inline whitespace-nowrap">
                  Register · $200
                </span>
                <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gisc-cream text-gisc-green-deep flex items-center justify-center shrink-0">
                  <FiArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
                className="lg:hidden w-10 h-10 rounded-full bg-white/10 hover:bg-gisc-gold-bright hover:text-gisc-green-deep text-gisc-cream flex items-center justify-center shrink-0"
              >
                <FiMenu className="w-5 h-5" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Smooth Slide-Over Mobile Drawer (Independence Cup Portal) */}
      <div
        className={`lg:hidden fixed inset-0 z-[9998] flex justify-end ${
          mobileMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        role="dialog"
        aria-modal={mobileMenuOpen}
        aria-hidden={!mobileMenuOpen}
        aria-label="Tournament mobile navigation"
      >
        {/* Smooth Backdrop */}
        <div
          onClick={() => setMobileMenuOpen(false)}
          style={{ transition: "opacity 300ms ease-out" }}
          className={`fixed inset-0 bg-gisc-green-deep/80 backdrop-blur-sm ${
            mobileMenuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        />

        {/* Drawer Panel */}
        <aside
          onClick={(e) => e.stopPropagation()}
          style={{
            transition: "transform 340ms cubic-bezier(0.22, 1, 0.36, 1)",
            transform: mobileMenuOpen ? "translateX(0%)" : "translateX(100%)",
          }}
          className="relative z-10 w-[86vw] max-w-[340px] h-full bg-gisc-green-deep text-gisc-cream border-l border-gisc-gold/35 shadow-[-20px_0_60px_rgba(8,40,23,0.6)] flex flex-col"
        >
          <div className="kente-ribbon h-1.5 w-full shrink-0" />

          {/* Drawer Header */}
          <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-montserrat text-xs font-extrabold uppercase tracking-wider text-gisc-cream">
                  SCAG
                </span>
                <span className="rounded bg-gisc-red px-1.5 py-0.5 font-montserrat text-[9px] font-extrabold uppercase tracking-wider text-white">
                  Ghana @ 70
                </span>
              </div>
              <p className="text-[11px] text-gisc-cream/70 mt-0.5">
                Independence Cup 2027
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-gisc-gold-bright hover:text-gisc-green-deep text-gisc-cream flex items-center justify-center"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Links */}
          <div className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5">
            <Link
              href="/independence-cup"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-2xl font-montserrat text-sm font-bold ${
                isHome
                  ? "bg-gisc-gold-bright text-gisc-green-deep"
                  : "text-gisc-cream/90 hover:bg-white/10"
              }`}
            >
              <span>Tournament Overview</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/independence-cup#divisions"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-4 py-3 rounded-2xl font-montserrat text-sm font-bold text-gisc-cream/90 hover:bg-white/10"
            >
              <span>Division Hub (A, B &amp; C)</span>
              <FiLayers className="w-4 h-4 text-gisc-gold-bright" />
            </Link>

            <Link
              href="/independence-cup/participants"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-2xl font-montserrat text-sm font-bold ${
                isParticipants
                  ? "bg-gisc-gold-bright text-gisc-green-deep"
                  : "text-gisc-cream/90 hover:bg-white/10"
              }`}
            >
              <span>Registered Participants</span>
              <FiUsers className="w-4 h-4" />
            </Link>

            {onOpenSchedule && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSchedule();
                }}
                className="w-full flex items-center justify-between px-4 py-3 rounded-2xl font-montserrat text-sm font-bold text-gisc-cream/90 hover:bg-white/10 text-left"
              >
                <span>Event Schedule &amp; Countdown</span>
                <FiCalendar className="w-4 h-4 text-gisc-gold-bright" />
              </button>
            )}

            {onOpenFlyer && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenFlyer();
                }}
                className="w-full flex items-center justify-between px-4 py-3 rounded-2xl font-montserrat text-sm font-bold text-gisc-cream/90 hover:bg-white/10 text-left"
              >
                <span>Official Tournament Flyer</span>
                <FiImage className="w-4 h-4 text-gisc-gold-bright" />
              </button>
            )}

            <div className="pt-3 mt-3 border-t border-white/10">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-4 py-3 rounded-2xl font-montserrat text-xs font-bold text-gisc-gold-bright hover:bg-white/10"
              >
                <FiArrowLeft className="w-4 h-4" />
                <span>Back to SCAG Main Site</span>
              </Link>
            </div>
          </div>

          {/* Drawer Footer CTA */}
          <div className="p-4 border-t border-white/10 bg-black/20">
            <Link
              href="/independence-cup/register"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-between rounded-full bg-gisc-gold-bright hover:bg-gisc-gold text-gisc-green-deep pl-5 pr-2 py-2.5 font-montserrat text-sm font-bold shadow-lg"
            >
              <span>Register Now · $200</span>
              <span className="w-8 h-8 rounded-full bg-gisc-green-deep text-gisc-cream flex items-center justify-center">
                <FiArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
