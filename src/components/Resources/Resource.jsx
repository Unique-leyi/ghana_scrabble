import Link from "next/link";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiBookOpen,
  FiClipboard,
  FiCpu,
  FiFileText,
} from "react-icons/fi";
import { HiStar } from "react-icons/hi2";

const FEATURED_RESOURCES = [
  {
    title: "WESPA Rules Version 4",
    kind: "Official Rules",
    desc: "International tournament regulations, challenge procedures, and clock rules.",
    path: "https://www.wespa.org/wesparulesv4.pdf",
    Icon: FiFileText,
  },
  {
    title: "PANASA Result Slip",
    kind: "PDF Sheet",
    desc: "Official printable match scorecard used at SCAG & PANASA rated events.",
    path: "/docs/result_slip.pdf",
    Icon: FiClipboard,
  },
  {
    title: "Zyzzyva Word Study",
    kind: "Study Software",
    desc: "Collins Scrabble anagram, cardbox, and word-list study suite for players.",
    path: "https://www.collinsdictionary.com/games/scrabble/tools",
    Icon: FiBookOpen,
  },
  {
    title: "Quackle AI Engine",
    kind: "AI Analysis",
    desc: "Open-source championship Scrabble simulator for endgame and rack analysis.",
    path: "http://people.csail.mit.edu/jasonkb/quackle/",
    Icon: FiCpu,
  },
];

function Resource() {
  return (
    <section className="bg-white py-20 lg:py-28 px-5 sm:px-8 border-t border-black/10">
      <div className="max-w-6xl mx-auto">
        {/* Editorial Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-gisc-green/10 border border-gisc-gold/40 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gisc-green">
              <HiStar className="w-3.5 h-3.5 text-gisc-gold-muted" />
              <span>Player Toolkit</span>
            </div>
            <h2 className="mt-4 font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold text-black tracking-tight">
              Helpful{" "}
              <span className="font-playfair font-normal italic text-gisc-gold-muted">
                Resources
              </span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-black/70 leading-relaxed">
              Essential rules, official score sheets, and competitive study
              software curated for Ghanaian Scrabble players.
            </p>
          </div>

          <Link
            href="/resources"
            className="self-start md:self-auto inline-flex items-center gap-3 rounded-full bg-black hover:bg-siteyellow text-white hover:text-black pl-6 pr-2 py-2 font-montserrat text-sm font-bold shadow-md group shrink-0"
          >
            <span>View More Resources</span>
            <span className="w-8 h-8 rounded-full bg-siteyellow group-hover:bg-black text-black group-hover:text-siteyellow flex items-center justify-center">
              <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>

        {/* 4-Card Modern Resource Toolkit Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURED_RESOURCES.map((item, idx) => {
            const Icon = item.Icon;
            return (
              <a
                key={item.title}
                href={item.path}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-[1.75rem] bg-gisc-cream hover:bg-gisc-green-deep border border-black/10 hover:border-gisc-gold/60 p-6 shadow-[0_10px_28px_rgba(0,0,0,0.04)] hover:shadow-[0_22px_50px_rgba(8,40,23,0.18)] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-11 h-11 rounded-2xl bg-white group-hover:bg-siteyellow text-gisc-green group-hover:text-black border border-gisc-gold/35 flex items-center justify-center shrink-0 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-gisc-gold-muted group-hover:text-siteyellow">
                      0{idx + 1}
                    </span>
                  </div>

                  <span className="mt-5 inline-block rounded-full bg-white group-hover:bg-white/10 border border-black/10 group-hover:border-white/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-gisc-green group-hover:text-siteyellow">
                    {item.kind}
                  </span>

                  <h3 className="mt-3 font-montserrat font-extrabold text-base text-black group-hover:text-white leading-snug transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs text-black/65 group-hover:text-white/75 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-black/10 group-hover:border-white/15 flex items-center justify-between text-xs font-montserrat font-bold text-gisc-green group-hover:text-siteyellow">
                  <span>Open Resource</span>
                  <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Resource;
