import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { FiArrowRight, FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";

const NAV_LINKS = [
  { path: "/", display: "Home" },
  { path: "/about", display: "About SCAG" },
  { path: "/ratings", display: "Ratings" },
  { path: "/news", display: "News" },
  { path: "/gallery", display: "Gallery" },
  { path: "/resources", display: "Resources" },
  { path: "/contact", display: "Contact" },
];

function Navbar({ styleName }) {
  const router = useRouter();
  const [showResNav, setShowResNav] = useState(false);
  const isInner = styleName === "inner_menu";

  useEffect(() => {
    if (!showResNav) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setShowResNav(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [showResNav]);

  return (
    <>
      <div
        className={`w-full z-50 px-3 sm:px-6 ${
          isInner
            ? "py-3 sm:py-4 bg-white border-b border-black/10 sticky top-0"
            : "pt-4 sm:pt-5 relative"
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <nav
            aria-label="Main navigation"
            className={`flex items-center justify-between gap-2 rounded-full px-2.5 sm:px-5 py-2 ${
              isInner
                ? "bg-black text-white border border-black/15 shadow-lg"
                : "bg-black/80 backdrop-blur-md text-white border border-white/15 shadow-[0_14px_40px_rgba(0,0,0,0.35)]"
            }`}
          >
            {/* Left: SCAG Logo + Brand */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden bg-white/10 ring-1 ring-siteyellow/50 p-0.5 relative shrink-0">
                <Image
                  src={require("../../assets/images/ghana_logo.png")}
                  alt="SCAG logo"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-montserrat text-xs font-extrabold tracking-wider text-white uppercase">
                  SCAG
                </span>
                <span className="text-[10px] sm:text-[11px] text-white/70 font-medium">
                  Ghana Scrabble
                </span>
              </div>
            </Link>

            {/* Center: Clean Desktop Links */}
            <div className="hidden lg:flex items-center gap-6 text-sm font-medium">
              {NAV_LINKS.map((item) => {
                const active = router.pathname === item.path;
                return (
                  <Link
                    href={item.path}
                    key={item.path}
                    className={`py-1 transition-colors ${
                      active
                        ? "text-siteyellow font-semibold"
                        : "text-white/85 hover:text-siteyellow"
                    }`}
                  >
                    {item.display === "About SCAG" ? "About" : item.display}
                  </Link>
                );
              })}
            </div>

            {/* Right: Signature Pill CTA + Mobile Drawer Trigger */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <Link
                href="/independence-cup"
                className="inline-flex items-center gap-2 rounded-full bg-siteyellow hover:bg-white text-black pl-3 sm:pl-4 pr-1 sm:pr-1.5 py-1 sm:py-1.5 font-montserrat text-[11px] sm:text-sm font-bold shadow-md group"
              >
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-sitered animate-pulse shrink-0" />
                <span className="sm:hidden whitespace-nowrap">GH @ 70</span>
                <span className="hidden sm:inline whitespace-nowrap">
                  Independence Cup
                </span>
                <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-black text-siteyellow flex items-center justify-center shrink-0">
                  <FiArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setShowResNav(true)}
                aria-label="Open navigation menu"
                aria-expanded={showResNav}
                className="lg:hidden w-10 h-10 rounded-full bg-white/10 hover:bg-siteyellow hover:text-black text-white flex items-center justify-center shrink-0"
              >
                <FiMenu className="w-5 h-5" />
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Smooth Slide-Over Mobile Drawer (Main Site) */}
      <div
        className={`lg:hidden fixed inset-0 z-[9998] flex justify-end ${
          showResNav ? "pointer-events-auto" : "pointer-events-none"
        }`}
        role="dialog"
        aria-modal={showResNav}
        aria-hidden={!showResNav}
        aria-label="Mobile navigation"
      >
        {/* Smooth Backdrop */}
        <div
          onClick={() => setShowResNav(false)}
          style={{ transition: "opacity 300ms ease-out" }}
          className={`fixed inset-0 bg-black/75 backdrop-blur-sm ${
            showResNav
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        />

        {/* Drawer Panel */}
        <aside
          onClick={(e) => e.stopPropagation()}
          style={{
            transition: "transform 340ms cubic-bezier(0.22, 1, 0.36, 1)",
            transform: showResNav ? "translateX(0%)" : "translateX(100%)",
          }}
          className="relative z-10 w-[86vw] max-w-[340px] h-full bg-black text-white border-l border-white/15 shadow-[-20px_0_60px_rgba(0,0,0,0.6)] flex flex-col"
        >
          <div className="kente-ribbon h-1.5 w-full shrink-0" />

          {/* Drawer Header */}
          <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full overflow-hidden bg-white/10 ring-1 ring-siteyellow/50 p-0.5 relative">
                <Image
                  src={require("../../assets/images/ghana_logo.png")}
                  alt="SCAG logo"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="leading-tight">
                <p className="font-montserrat text-xs font-extrabold uppercase tracking-wider text-white">
                  SCAG
                </p>
                <p className="text-[10px] text-white/60">
                  Ghana Scrabble Association
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowResNav(false)}
              aria-label="Close navigation menu"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-siteyellow hover:text-black text-white flex items-center justify-center"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Links */}
          <div className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5">
            {NAV_LINKS.map((item) => {
              const active = router.pathname === item.path;
              return (
                <Link
                  href={item.path}
                  key={item.path}
                  onClick={() => setShowResNav(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-2xl font-montserrat text-sm font-bold transition-colors ${
                    active
                      ? "bg-siteyellow text-black"
                      : "text-white/90 hover:bg-white/10"
                  }`}
                >
                  <span>{item.display}</span>
                  <FiArrowRight
                    className={`w-4 h-4 ${
                      active ? "text-black" : "text-white/40"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Drawer Footer CTA */}
          <div className="p-4 border-t border-white/10 bg-white/[0.03]">
            <Link
              href="/independence-cup"
              onClick={() => setShowResNav(false)}
              className="w-full flex items-center justify-between gap-3 rounded-2xl bg-gisc-green hover:bg-gisc-green-soft border border-gisc-gold/50 px-4 py-3.5 text-white"
            >
              <div>
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-siteyellow">
                  Flagship Event · 2027
                </p>
                <p className="font-montserrat text-xs font-extrabold mt-0.5">
                  Ghana Independence Cup
                </p>
              </div>
              <span className="w-8 h-8 rounded-full bg-siteyellow text-black flex items-center justify-center shrink-0">
                <FiArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}

export default Navbar;
