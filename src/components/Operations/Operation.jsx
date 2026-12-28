import {
  FiAward,
  FiBookOpen,
  FiFlag,
  FiShield,
  FiUsers,
} from "react-icons/fi";

const PROGRAM_META = [
  { Icon: FiShield, tag: "Elite Tier", title: "Masters & Professionals" },
  {
    Icon: FiAward,
    tag: "Tertiary Campuses",
    title: "Inter-Collegiate Scrabble Program",
  },
  {
    Icon: FiBookOpen,
    tag: "Second Cycle",
    title: "Inter-Schools Scrabble Program",
  },
  { Icon: FiFlag, tag: "Youth Pipeline", title: "Basic School Scrabble Program" },
  { Icon: FiUsers, tag: "Grassroots", title: "Community Scrabble Program" },
];

function Operation({ title, content, index = 0 }) {
  const meta = PROGRAM_META[index] || PROGRAM_META[0];
  const Icon = meta.Icon;
  const displayTitle = meta.title || title;
  const num = String(index + 1).padStart(2, "0");

  return (
    <article className="group relative rounded-3xl bg-white/[0.04] hover:bg-white/[0.075] border border-white/10 hover:border-siteyellow/50 p-7 backdrop-blur-sm flex flex-col justify-between transition-all duration-300">
      <div>
        {/* Top Row: Icon Tile + Numbered Tag */}
        <div className="flex items-center justify-between gap-3">
          <div className="w-12 h-12 rounded-2xl bg-siteyellow/15 group-hover:bg-siteyellow text-siteyellow group-hover:text-black border border-siteyellow/30 flex items-center justify-center shrink-0 transition-colors">
            <Icon className="w-5 h-5" />
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full bg-white/[0.07] border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white/75">
              {meta.tag}
            </span>
            <span className="font-mono text-xs font-bold text-siteyellow/75">
              {num}
            </span>
          </div>
        </div>

        {/* Title & Readable Body */}
        <h3 className="mt-6 font-montserrat font-extrabold text-lg sm:text-xl text-white group-hover:text-siteyellow leading-snug transition-colors">
          {displayTitle}
        </h3>

        <p className="mt-3 text-sm text-white/75 leading-relaxed">{content}</p>
      </div>

      {/* Subtle Bottom Accent Hairline */}
      <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-white/80">
        <span>SCAG Program {num}</span>
        <span className="w-8 h-0.5 rounded-full bg-siteyellow/40 group-hover:w-14 group-hover:bg-siteyellow transition-all" />
      </div>
    </article>
  );
}

export default Operation;
