import Link from "next/link";
import { FiArrowRight, FiMail } from "react-icons/fi";
import { HiStar } from "react-icons/hi2";
import { operationData } from "../../../pages/api/operations";
import Operation from "./Operation";
import styles from "./operations.module.css";

function Operations() {
  return (
    <section
      className={`${styles.operations_bg} bg-center bg-cover bg-no-repeat z-20 relative py-20 lg:py-28 overflow-hidden`}
    >
      {/* Layered Dark Atmospheric Scrim + Architectural Grid */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/95 via-black/90 to-black/95 z-0" />
      <div className="pointer-events-none absolute inset-0 bg-grid-forest opacity-60 z-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        {/* Clean Editorial Header */}
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-siteyellow/35 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-siteyellow">
            <HiStar className="w-3.5 h-3.5" />
            <span>SCAG Development Pathway</span>
          </div>

          <h2 className="mt-5 font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Operational{" "}
            <span className="font-playfair font-normal italic text-siteyellow">
              Programs
            </span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
            Our operational modules are classified broadly across five core
            programs — nurturing players from basic schools to international
            masters competition.
          </p>
        </div>

        {/* 6-Card Modern Editorial Grid (5 Programs + 1 Featured Contact Card) */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {operationData.map((operation, i) => (
            <Operation {...operation} index={i} key={i} />
          ))}

          {/* Featured High-Contrast Gold CTA Card */}
          <div className="rounded-3xl bg-siteyellow text-black p-7 sm:p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(255,209,0,0.18)] border border-siteyellow">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="w-12 h-12 rounded-2xl bg-black text-siteyellow flex items-center justify-center shrink-0">
                  <FiMail className="w-5 h-5" />
                </div>
                <span className="rounded-full bg-black/10 px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.16em] text-black">
                  Get Involved
                </span>
              </div>

              <h3 className="mt-6 font-montserrat font-extrabold text-2xl text-black leading-tight">
                For More Info, Contact Us
              </h3>

              <p className="mt-3 text-sm text-black/80 leading-relaxed">
                Interested in launching a school club, joining a regional
                program, or partnering with the Scrabble Association of Ghana?
                Our secretariat is ready to help.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-black/15">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-black hover:bg-gisc-green text-white pl-6 pr-2 py-2 font-montserrat text-sm font-bold shadow-md group"
              >
                <span>Contact Us</span>
                <span className="w-8 h-8 rounded-full bg-siteyellow text-black flex items-center justify-center">
                  <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Operations;
