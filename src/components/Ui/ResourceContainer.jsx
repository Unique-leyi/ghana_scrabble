import { useMemo, useState } from "react";
import {
  FiArrowUpRight,
  FiBookOpen,
  FiCpu,
  FiFileText,
  FiHelpCircle,
  FiSearch,
} from "react-icons/fi";
import { HiStar } from "react-icons/hi2";
import { Resources } from "../../../pages/api/resource_collection";

const EXTRA_TOOLS = [
  {
    title: "PANASA Official Result Slip",
    path: "/docs/result_slip.pdf",
    category: "Rules & Software",
    kind: "PDF Sheet",
    desc: "Official printable match result slip used at PANASA & SCAG rated tournaments.",
  },
  {
    title: "Zyzzyva Word Study Tool",
    path: "https://www.collinsdictionary.com/games/scrabble/tools",
    category: "Rules & Software",
    kind: "Study Software",
    desc: "Industry-standard anagram and Collins word-list study suite for competitive players.",
  },
  {
    title: "Quackle Scrabble Engine",
    path: "http://people.csail.mit.edu/jasonkb/quackle/",
    category: "Rules & Software",
    kind: "AI Engine",
    desc: "Open-source championship Scrabble simulation, move analysis, and practice AI.",
  },
];

function classifyResource(item, groupTitle) {
  const lower = String(item.title || "").toLowerCase();
  let kind = "Word List";
  let desc = "Curated SCAG competitive word study reference.";
  if (lower.includes("quiz")) {
    kind = "Interactive Quiz";
    desc = "Practice and test your word recall with an interactive quiz.";
  } else if (lower.includes("rules")) {
    kind = "Official Rules";
    desc = "WESPA international tournament rules and competition regulations.";
  } else if (lower.includes("tutorial") || lower.includes("tutotrial")) {
    kind = "Youth Guide";
    desc = "Beginner-friendly tutorials designed for school and youth players.";
  } else if (lower.includes("pdf") || String(item.path || "").endsWith(".pdf")) {
    kind = "PDF Guide";
    desc = "Downloadable PDF study sheet ready for offline practice.";
  }

  return {
    title: item.title.replace("tutotrials", "Tutorials"),
    path: item.path,
    category: groupTitle,
    kind,
    desc,
  };
}

function ResourceContainer() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const allItems = useMemo(() => {
    const flattened = Resources.flatMap((group) =>
      group.resources.map((res) => classifyResource(res, group.title))
    );
    return [...flattened, ...EXTRA_TOOLS];
  }, []);

  const categories = useMemo(() => {
    const map = { All: allItems.length };
    for (const item of allItems) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return Object.entries(map).map(([name, count]) => ({ name, count }));
  }, [allItems]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allItems.filter((item) => {
      if (activeCategory !== "All" && item.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.kind.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [allItems, activeCategory, search]);

  const getIcon = (kind) => {
    if (kind.includes("Quiz")) return FiHelpCircle;
    if (kind.includes("Software") || kind.includes("Engine")) return FiCpu;
    if (kind.includes("PDF") || kind.includes("Rules")) return FiFileText;
    return FiBookOpen;
  };

  return (
    <div className="bg-gisc-cream bg-grid-cream min-h-screen pb-24">
      {/* Dark Architectural Header Band */}
      <section className="relative bg-black bg-grid-forest text-white py-16 sm:py-20 px-5 sm:px-8 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-20 right-0 w-96 h-96 rounded-full opacity-[0.09] blur-3xl"
          style={{ background: "#FFD100" }}
        />
        <div className="relative max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-siteyellow/35 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-siteyellow">
            <HiStar className="w-3.5 h-3.5" />
            <span>SCAG Study Library · {allItems.length} Resources</span>
          </div>
          <h1 className="mt-4 font-montserrat text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Player{" "}
            <span className="font-playfair font-normal italic text-siteyellow">
              Resources
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-white/75 leading-relaxed">
            Official WESPA rules, Collins Scrabble word lists, youth training
            guides, interactive quizzes, and competitive study software.
          </p>
        </div>
        <div className="kente-ribbon h-1.5 w-full absolute bottom-0 left-0" />
      </section>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12">
        {/* Category Filter Pills + Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-black/10">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const active = activeCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setActiveCategory(cat.name)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-montserrat text-xs font-bold border ${
                    active
                      ? "bg-gisc-green text-white border-gisc-green shadow-md"
                      : "bg-white text-black border-black/15 hover:border-gisc-gold"
                  }`}
                >
                  <span>{cat.name === "All" ? "All Resources" : cat.name}</span>
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded-full ${
                      active
                        ? "bg-siteyellow text-black"
                        : "bg-black/5 text-black/70"
                    }`}
                  >
                    {String(cat.count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative">
            <FiSearch className="w-4 h-4 text-black/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search guides, rules, quizzes..."
              className="w-full lg:w-72 rounded-full border border-black/15 bg-white pl-10 pr-4 py-2 text-xs sm:text-sm text-black focus:outline-none focus:border-gisc-gold"
            />
          </div>
        </div>

        {/* Modern Resource Toolkit Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl bg-white border border-black/10 p-12 text-center">
            <p className="font-montserrat text-lg font-bold text-black">
              No resources match your search
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearch("");
              }}
              className="mt-4 rounded-full bg-black text-white px-5 py-2 text-xs font-bold"
            >
              Show All Resources
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, idx) => {
              const Icon = getIcon(item.kind);
              const isAvailable = item.path && item.path !== "#";

              return (
                <article
                  key={`${item.title}-${idx}`}
                  className="group rounded-[1.75rem] bg-white hover:bg-gisc-green-deep border border-black/10 hover:border-gisc-gold/60 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_22px_50px_rgba(8,40,23,0.18)] flex flex-col justify-between transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gisc-cream group-hover:bg-siteyellow text-gisc-green group-hover:text-black border border-gisc-gold/35 flex items-center justify-center shrink-0 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="rounded-full bg-black/5 group-hover:bg-white/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-gisc-green group-hover:text-siteyellow">
                        {item.kind}
                      </span>
                    </div>

                    <h3 className="mt-5 font-montserrat font-extrabold text-lg text-black group-hover:text-white leading-snug transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-black/65 group-hover:text-white/75 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-black/10 group-hover:border-white/15 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-medium text-black/50 group-hover:text-white/60 truncate">
                      {item.category}
                    </span>

                    {isAvailable ? (
                      <a
                        href={item.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-black group-hover:bg-siteyellow text-white group-hover:text-black px-4 py-1.5 font-montserrat text-xs font-bold shrink-0"
                      >
                        <span>Open</span>
                        <FiArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="rounded-full bg-black/5 group-hover:bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-black/45 group-hover:text-white/55 shrink-0">
                        Coming Soon
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default ResourceContainer;
