import React from "react";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiShield } from "react-icons/fi";
import { HiStar } from "react-icons/hi2";

export default function PortalFooter({ onOpenFlyer }) {
  return (
    <footer className="py-16 sm:py-20 px-5 sm:px-8 bg-gisc-cream">
      <div className="max-w-5xl mx-auto relative">
        {/* Overlapping Top Emblem Crest */}
        <div className="flex justify-center -mb-9 relative z-10">
          <div className="w-20 h-20 rounded-full bg-gisc-gold-bright border-4 border-gisc-cream shadow-xl flex flex-col items-center justify-center text-gisc-green-deep">
            <HiStar className="w-6 h-6" />
            <span className="font-montserrat text-[9px] font-extrabold uppercase tracking-widest mt-0.5">
              GH @ 70
            </span>
          </div>
        </div>

        {/* Rounded Deep Forest Green Footer Card */}
        <div className="relative rounded-[2rem] bg-gisc-green-deep text-gisc-cream border border-gisc-gold/35 overflow-hidden shadow-[0_24px_60px_rgba(8,40,23,0.22)]">
          <div className="px-6 sm:px-12 pt-16 pb-12 text-center">
            <h2 className="font-montserrat text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-gisc-cream">
              Ghana Independence Scrabble Cup 2027
            </h2>
            <p className="mt-3 font-playfair italic text-lg sm:text-xl text-gisc-gold-bright">
              Ghana @ 70 · Where Africa &amp; the World&apos;s Finest Compete
            </p>
            <p className="mt-2 text-xs sm:text-sm text-gisc-cream/70">
              18–21st March, 2027 · Wan Shi Gardens, Accra · Star Prize $5,000 ·
              Registration $200
            </p>

            {/* Dual Pill CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/independence-cup/register"
                className="inline-flex items-center gap-3 rounded-full bg-gisc-gold-bright hover:bg-gisc-gold text-gisc-green-deep pl-6 pr-2 py-2 font-montserrat text-sm font-bold group"
              >
                <span>Register Now ($200)</span>
                <span className="w-7 h-7 rounded-full bg-gisc-green-deep text-gisc-cream flex items-center justify-center">
                  <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>

              {onOpenFlyer ? (
                <button
                  type="button"
                  onClick={onOpenFlyer}
                  className="inline-flex items-center gap-3 rounded-full bg-white/10 hover:bg-white/15 border border-gisc-cream/25 text-gisc-cream pl-6 pr-2 py-2 font-montserrat text-sm font-semibold group"
                >
                  <span>Official Flyer</span>
                  <span className="w-7 h-7 rounded-full bg-gisc-cream/15 text-gisc-gold-bright flex items-center justify-center">
                    <FiArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </button>
              ) : (
                <Link
                  href="/independence-cup/participants"
                  className="inline-flex items-center gap-3 rounded-full bg-white/10 hover:bg-white/15 border border-gisc-cream/25 text-gisc-cream pl-6 pr-2 py-2 font-montserrat text-sm font-semibold group"
                >
                  <span>Participants Roster</span>
                  <span className="w-7 h-7 rounded-full bg-gisc-cream/15 text-gisc-gold-bright flex items-center justify-center">
                    <FiArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              )}
            </div>
          </div>

          {/* Bottom Bar with Signature Cream Pill */}
          <div className="px-6 sm:px-10 pb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center gap-3.5 text-xs text-gisc-cream/65">
              <Link href="/" className="hover:text-gisc-gold-bright">
                SCAG Home
              </Link>
              <span>•</span>
              <Link
                href="/independence-cup/participants"
                className="hover:text-gisc-gold-bright"
              >
                Participants
              </Link>
              <span>•</span>
              <Link
                href="/independence-cup/admin"
                className="inline-flex items-center gap-1 hover:text-gisc-gold-bright"
              >
                <FiShield className="w-3 h-3" />
                <span>Admin</span>
              </Link>
              <span>•</span>
              <Link href="/contact" className="hover:text-gisc-gold-bright">
                Contact
              </Link>
            </div>

            <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full bg-gisc-cream text-gisc-green-deep px-5 py-2 text-[11px] font-bold shadow-md">
              <span>PANASA</span>
              <span className="opacity-35">•</span>
              <span>SCAG</span>
              <span className="opacity-35">•</span>
              <span>Ghana Tourism Authority</span>
              <span className="opacity-35">•</span>
              <span>© 2027</span>
            </div>
          </div>

          {/* Subtle Kente accent bottom strip */}
          <div className="kente-ribbon h-2 w-full" />
        </div>
      </div>
    </footer>
  );
}
