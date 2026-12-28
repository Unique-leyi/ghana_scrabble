import { FiCompass, FiShield, FiTarget } from "react-icons/fi";
import { HiStar } from "react-icons/hi2";
import { statementData } from "../../../pages/api/statementData";

const PILLAR_META = [
  {
    Icon: FiCompass,
    subtitle: "Where We Are Headed",
    kicker: "Pillar 01",
    topBar: "bg-gisc-gold-bright",
  },
  {
    Icon: FiTarget,
    subtitle: "Why SCAG Exists",
    kicker: "Pillar 02",
    topBar: "kente-ribbon",
  },
  {
    Icon: FiShield,
    subtitle: "What Guides Every Move",
    kicker: "Pillar 03",
    topBar: "bg-gisc-green",
  },
];

function Statements() {
  return (
    <section className="relative bg-black bg-grid-forest text-white py-20 lg:py-28 px-5 sm:px-8 overflow-hidden">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[36rem] h-[36rem] rounded-full opacity-[0.07] blur-3xl"
        style={{ background: "#FFD100" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-siteyellow/35 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-siteyellow">
              <HiStar className="w-3.5 h-3.5" />
              <span>02 / Our Foundation</span>
            </div>
            <h2 className="mt-4 font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Vision, Mission{" "}
              <span className="font-playfair font-normal italic text-siteyellow">
                &amp; Core Values
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm text-white/70 leading-relaxed">
            Three enduring pillars shaping Ghanaian Scrabble — from youth
            education and discipline to world-stage championship excellence.
          </p>
        </div>

        {/* 3 Sculpted Editorial Pillar Cards */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {statementData.map((item, idx) => {
            const meta = PILLAR_META[idx] || PILLAR_META[0];
            const Icon = meta.Icon;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <article
                key={item.title}
                className="group relative rounded-[2rem] bg-white/[0.04] hover:bg-gisc-green-deep border border-white/12 hover:border-gisc-gold/60 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 shadow-[0_18px_45px_rgba(0,0,0,0.35)]"
              >
                {/* Top Accent Trim */}
                <div className={`h-1.5 w-full ${meta.topBar}`} />

                {/* Oversized Subtle Watermark Numeral */}
                <span className="pointer-events-none select-none absolute top-6 right-6 font-montserrat text-7xl font-black text-white/[0.04] group-hover:text-siteyellow/[0.09] leading-none transition-colors">
                  {num}
                </span>

                <div className="relative p-7 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Icon Tile + Kicker */}
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-siteyellow/15 group-hover:bg-siteyellow text-siteyellow group-hover:text-black border border-siteyellow/35 flex items-center justify-center shrink-0 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-siteyellow">
                          {meta.kicker}
                        </p>
                        <p className="font-playfair italic text-sm text-white/70">
                          {meta.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Title + Gold Rule */}
                    <h3 className="mt-6 font-montserrat text-2xl sm:text-[1.65rem] font-extrabold text-white group-hover:text-siteyellow transition-colors">
                      {item.title}
                    </h3>
                    <div className="mt-3 h-0.5 w-12 group-hover:w-20 bg-siteyellow/60 group-hover:bg-siteyellow rounded-full transition-all duration-300" />

                    {/* Body */}
                    <p className="mt-5 text-sm text-white/75 group-hover:text-white/90 leading-[1.8] transition-colors">
                      {item.content}
                    </p>
                  </div>

                  {/* Subtle Footer Stamp */}
                  <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-white/45 group-hover:text-siteyellow/80 transition-colors">
                    <span>SCAG Charter</span>
                    <span>{num} / 03</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Statements;
