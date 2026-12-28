import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { FiArrowRight, FiMenu, FiX } from "react-icons/fi";

const NAV_LINKS = [
  { path: "/", display: "Home" },
  { path: "/about", display: "About" },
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

  return (
    <div
      className={`w-full z-50 px-4 sm:px-6 ${
        isInner ? "py-4 bg-white border-b border-black/10 sticky top-0" : "pt-5 relative"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <nav
          aria-label="Main navigation"
          className={`flex items-center justify-between rounded-full px-3 sm:px-5 py-2 ${
            isInner
              ? "bg-black text-white border border-black/15 shadow-lg"
              : "bg-black/75 backdrop-blur-md text-white border border-white/15 shadow-[0_14px_40px_rgba(0,0,0,0.35)]"
          }`}
        >
          {/* Left: SCAG Logo + Brand */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden bg-white/10 ring-1 ring-siteyellow/50 p-0.5 relative shrink-0">
              <Image
                src={require("../../assets/images/ghana_logo.png")}
                alt="SCAG logo"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="font-montserrat text-xs font-extrabold tracking-wider text-white uppercase">
                SCAG
              </span>
              <span className="text-[11px] text-white/70 font-medium">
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
                  {item.display}
                </Link>
              );
            })}
          </div>

          {/* Right: Signature Pill CTA (Independence Cup style) + Mobile Trigger */}
          <div className="flex items-center gap-2">
            <Link
              href="/independence-cup"
              className="inline-flex items-center gap-2.5 rounded-full bg-siteyellow hover:bg-white text-black pl-4 pr-1.5 py-1.5 font-montserrat text-xs sm:text-sm font-bold shadow-md group"
            >
              <span className="w-2 h-2 rounded-full bg-sitered animate-pulse" />
              <span className="whitespace-nowrap">Independence Cup</span>
              <span className="w-7 h-7 rounded-full bg-black text-siteyellow flex items-center justify-center">
                <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setShowResNav(!showResNav)}
              aria-label="Toggle navigation menu"
              className="lg:hidden w-9 h-9 rounded-full bg-white/10 hover:bg-siteyellow hover:text-black text-white flex items-center justify-center"
            >
              {showResNav ? (
                <FiX className="w-5 h-5" />
              ) : (
                <FiMenu className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>

        {/* Modern Mobile Slide-Down Drawer */}
        {showResNav && (
          <div className="lg:hidden mt-2.5 rounded-3xl bg-black border border-white/15 p-4 text-white shadow-2xl space-y-1">
            {NAV_LINKS.map((item) => {
              const active = router.pathname === item.path;
              return (
                <Link
                  href={item.path}
                  key={item.path}
                  onClick={() => setShowResNav(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                    active
                      ? "bg-siteyellow text-black"
                      : "text-white/90 hover:bg-white/10"
                  }`}
                >
                  {item.display}
                </Link>
              );
            })}
            <Link
              href="/independence-cup"
              onClick={() => setShowResNav(false)}
              className="mt-2 flex items-center justify-between px-4 py-3 rounded-xl bg-gisc-green text-white border border-gisc-gold/40 text-sm font-bold"
            >
              <span>Ghana Independence Cup 2027</span>
              <FiArrowRight className="w-4 h-4 text-siteyellow" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;
