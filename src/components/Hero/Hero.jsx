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
    <section className="w-full max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-16 lg:pt-16 lg:pb-20">
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
        {/* Eyebrow Federation Badge */}
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-siteyellow/35 backdrop-blur-md px-4 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
          <HiStar className="w-3.5 h-3.5 text-siteyellow shrink-0" />
          <span>Official Federation · WESPA &amp; PANASA Affiliated</span>
        </div>

        {/* Modern Editorial Display Headline */}
        <h1 className="mt-6 text-white leading-[1.02] tracking-tight">
          <span className="block font-montserrat font-extrabold text-4xl sm:text-6xl lg:text-[4.5rem]">
            Welcome To Ghana
          </span>
          <span className="block font-playfair italic font-semibold text-4xl sm:text-5xl lg:text-[4rem] text-siteyellow mt-1.5">
            Scrabble Association
          </span>
        </h1>

        <p className="mt-5 max-w-xl text-sm sm:text-base text-white/80 leading-relaxed">
          The Official Website of the Scrabble Association of Ghana (SCAG) —
          advancing competitive Scrabble, national player ratings, and
          international tournaments across Ghana and Africa.
        </p>

        {/* Signature Pill CTA Buttons (Independence Cup Style) */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/news"
            className="inline-flex items-center gap-3 rounded-full bg-siteyellow hover:bg-white text-black pl-6 pr-2 py-2 font-montserrat text-sm font-bold shadow-lg group"
          >
            <span>Upcoming Events</span>
            <span className="w-8 h-8 rounded-full bg-black text-siteyellow flex items-center justify-center">
              <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>

          <Link
            href="/about"
            className="inline-flex items-center gap-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white pl-6 pr-2 py-2 font-montserrat text-sm font-bold backdrop-blur-md group"
          >
            <span>Learn More</span>
            <span className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center">
              <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>

          <Link
            href="/independence-cup"
            className="inline-flex items-center gap-3 rounded-full bg-gisc-green hover:bg-gisc-green-soft border border-gisc-gold/55 text-gisc-cream pl-5 pr-2 py-2 font-montserrat text-sm font-bold shadow-lg group"
          >
            <span className="w-2 h-2 rounded-full bg-gisc-gold-bright animate-pulse" />
            <span>Ghana @ 70 Cup</span>
            <span className="w-8 h-8 rounded-full bg-gisc-gold-bright text-gisc-green-deep flex items-center justify-center">
              <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        </div>

        {/* Clean Bottom Federation Highlights Bar */}
        <div className="mt-14 w-full max-w-3xl grid grid-cols-1 sm:grid-cols-3 gap-3 pt-8 border-t border-white/15">
          <Link
            href="/ratings"
            className="flex items-center justify-center sm:justify-start gap-3 rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 px-4 py-3 text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-siteyellow/15 text-siteyellow flex items-center justify-center shrink-0">
              <FiBarChart2 className="w-4 h-4" />
            </div>
            <div>
              <p className="font-montserrat text-xs font-bold text-white group-hover:text-siteyellow">
                National Ratings
              </p>
              <p className="text-[11px] text-white/80">Official SCAG rankings</p>
            </div>
          </Link>

          <Link
            href="/independence-cup"
            className="flex items-center justify-center sm:justify-start gap-3 rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 px-4 py-3 text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-siteyellow/15 text-siteyellow flex items-center justify-center shrink-0">
              <FiAward className="w-4 h-4" />
            </div>
            <div>
              <p className="font-montserrat text-xs font-bold text-white group-hover:text-siteyellow">
                Independence Cup 2027
              </p>
              <p className="text-[11px] text-white/80">
                $5,000 Star Prize · Accra
              </p>
            </div>
          </Link>

          <Link
            href="/resources"
            className="flex items-center justify-center sm:justify-start gap-3 rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 px-4 py-3 text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-siteyellow/15 text-siteyellow flex items-center justify-center shrink-0">
              <FiGlobe className="w-4 h-4" />
            </div>
            <div>
              <p className="font-montserrat text-xs font-bold text-white group-hover:text-siteyellow">
                Player Resources
              </p>
              <p className="text-[11px] text-white/80">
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
