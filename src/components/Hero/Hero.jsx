import Link from "next/link";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiAward,
  FiBarChart2,
  FiGlobe,
} from "react-icons/fi";
import { HiStar } from "react-icons/hi2";

function Hero() {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 sm:px-8 pt-8 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
        {/* Eyebrow Federation Badge */}
        <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-white/10 border border-siteyellow/35 backdrop-blur-md px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-white/90">
          <HiStar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-siteyellow shrink-0" />
          <span>Official Federation · WESPA &amp; PANASA</span>
        </div>

        {/* Modern Editorial Display Headline */}
        <h1 className="mt-5 sm:mt-6 text-white leading-[1.06] sm:leading-[1.02] tracking-tight">
          <span className="block font-montserrat font-extrabold text-[2.15rem] sm:text-6xl lg:text-[4.5rem]">
            Welcome To Ghana
          </span>
          <span className="block font-playfair italic font-semibold text-[2rem] sm:text-5xl lg:text-[4rem] text-siteyellow mt-1 sm:mt-1.5">
            Scrabble Association
          </span>
        </h1>

        <p className="mt-4 sm:mt-5 max-w-xl text-[13px] sm:text-base text-white/80 leading-relaxed px-1 sm:px-0">
          The Official Website of the Scrabble Association of Ghana (SCAG) —
          advancing competitive Scrabble, national player ratings, and
          international tournaments across Ghana and Africa.
        </p>

        {/* Signature Pill CTA Buttons — Clean Full-Width Stack on Mobile, Inline on sm+ */}
        <div className="mt-7 sm:mt-9 w-full max-w-xs sm:max-w-none flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-3.5">
          <Link
            href="/news"
            className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-3 rounded-full bg-siteyellow hover:bg-white text-black pl-6 pr-2 py-2 font-montserrat text-sm font-bold shadow-lg group"
          >
            <span>Upcoming Events</span>
            <span className="w-8 h-8 rounded-full bg-black text-siteyellow flex items-center justify-center shrink-0">
              <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>

          <Link
            href="/about"
            className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white pl-6 pr-2 py-2 font-montserrat text-sm font-bold backdrop-blur-md group"
          >
            <span>Learn More</span>
            <span className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center shrink-0">
              <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>

          <Link
            href="/independence-cup"
            className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-3 rounded-full bg-gisc-green hover:bg-gisc-green-soft border border-gisc-gold/55 text-gisc-cream pl-5 pr-2 py-2 font-montserrat text-sm font-bold shadow-lg group"
          >
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gisc-gold-bright animate-pulse shrink-0" />
              <span>Ghana @ 70 Cup</span>
            </span>
            <span className="w-8 h-8 rounded-full bg-gisc-gold-bright text-gisc-green-deep flex items-center justify-center shrink-0">
              <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        </div>

        {/* Clean Bottom Federation Highlights Bar */}
        <div className="mt-10 sm:mt-14 w-full max-w-3xl grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-6 sm:pt-8 border-t border-white/15">
          <Link
            href="/ratings"
            className="flex items-center justify-start gap-3 rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 px-4 py-3 text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-siteyellow/15 text-siteyellow flex items-center justify-center shrink-0">
              <FiBarChart2 className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="font-montserrat text-xs font-bold text-white group-hover:text-siteyellow">
                National Ratings
              </p>
              <p className="text-[11px] text-white/80 truncate">
                Official SCAG rankings
              </p>
            </div>
          </Link>

          <Link
            href="/independence-cup"
            className="flex items-center justify-start gap-3 rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 px-4 py-3 text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-siteyellow/15 text-siteyellow flex items-center justify-center shrink-0">
              <FiAward className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="font-montserrat text-xs font-bold text-white group-hover:text-siteyellow">
                Independence Cup 2027
              </p>
              <p className="text-[11px] text-white/80 truncate">
                $5,000 Star Prize · Accra
              </p>
            </div>
          </Link>

          <Link
            href="/resources"
            className="flex items-center justify-start gap-3 rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 px-4 py-3 text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-siteyellow/15 text-siteyellow flex items-center justify-center shrink-0">
              <FiGlobe className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="font-montserrat text-xs font-bold text-white group-hover:text-siteyellow">
                Player Resources
              </p>
              <p className="text-[11px] text-white/80 truncate">
                Word lists &amp; rules
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
