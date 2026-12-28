import { useEffect, useMemo, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { HiStar } from "react-icons/hi2";
import Post from "./Post";
import { fetchArticlesFromBackend } from "../../../lib/backendClient";

function Blog({ initialArticles = [] }) {
  const [articles, setArticles] = useState(initialArticles);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let active = true;
    (async () => {
      const fromBackend = await fetchArticlesFromBackend();
      if (active && fromBackend && fromBackend.articles.length > 0) {
        setArticles(fromBackend.articles);
        return;
      }
      try {
        const res = await fetch("/api/news");
        const data = await res.json();
        if (active && Array.isArray(data.articles)) {
          setArticles(data.articles);
        }
      } catch {}
    })();
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const counts = { All: articles.length };
    for (const a of articles) {
      const cat = a.category || "Announcement";
      counts[cat] = (counts[cat] || 0) + 1;
    }
    return Object.entries(counts).map(([name, count]) => ({ name, count }));
  }, [articles]);

  const featuredStory = useMemo(() => {
    return articles.find((a) => a.featured) || articles[0] || null;
  }, [articles]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((a) => {
      if (activeCategory !== "All" && a.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        String(a.title || "").toLowerCase().includes(q) ||
        String(a.excerpt || "").toLowerCase().includes(q) ||
        String(a.author || "").toLowerCase().includes(q)
      );
    });
  }, [articles, activeCategory, search]);

  const showLeadBento =
    activeCategory === "All" && !search.trim() && featuredStory;

  const sideBentoStories = showLeadBento
    ? filtered.filter((a) => a.slug !== featuredStory.slug).slice(0, 2)
    : [];

  const remainingStories = showLeadBento
    ? filtered.filter(
        (a) =>
          a.slug !== featuredStory.slug &&
          !sideBentoStories.some((s) => s.slug === a.slug)
      )
    : filtered;

  return (
    <div className="bg-gisc-cream bg-grid-cream min-h-screen pb-24">
      {/* Modern Architectural Header Band */}
      <section className="relative bg-black bg-grid-forest text-white py-16 sm:py-20 px-5 sm:px-8 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-20 right-0 w-96 h-96 rounded-full opacity-[0.09] blur-3xl"
          style={{ background: "#FFD100" }}
        />
        <div className="relative max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-siteyellow/35 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-siteyellow">
            <HiStar className="w-3.5 h-3.5" />
            <span>Official SCAG Newsroom</span>
          </div>
          <h1 className="mt-4 font-montserrat text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            News{" "}
            <span className="font-playfair font-normal italic text-siteyellow">
              &amp; Stories
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-white/75 leading-relaxed">
            Tournament announcements, championship reports, national ratings
            updates, and grassroots Scrabble stories across Ghana.
          </p>
        </div>
        <div className="kente-ribbon h-1.5 w-full absolute bottom-0 left-0" />
      </section>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 space-y-12">
        {/* Filter Pills + Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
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
                  <span>{cat.name}</span>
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
              placeholder="Search articles..."
              className="w-full md:w-64 rounded-full border border-black/15 bg-white pl-10 pr-4 py-2 text-xs sm:text-sm text-black focus:outline-none focus:border-gisc-gold"
            />
          </div>
        </div>

        {/* Asymmetric Magazine Bento Lead Section */}
        {showLeadBento && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7">
              <Post {...featuredStory} index={0} variant="poster" />
            </div>
            <div className="lg:col-span-5 flex flex-col gap-5">
              {sideBentoStories.map((item, idx) => (
                <Post
                  key={item.slug}
                  {...item}
                  index={idx + 1}
                  variant="compact"
                />
              ))}
            </div>
          </div>
        )}

        {/* Innovative Framed-Window Editorial Grid */}
        {remainingStories.length === 0 && !showLeadBento ? (
          <div className="rounded-3xl bg-white border border-black/10 p-12 text-center">
            <p className="font-montserrat text-lg font-bold text-black">
              No stories match your filter
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearch("");
              }}
              className="mt-4 rounded-full bg-black text-white px-5 py-2 text-xs font-bold"
            >
              Show All Stories
            </button>
          </div>
        ) : remainingStories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {remainingStories.map((item, idx) => (
              <Post
                key={item.slug}
                {...item}
                index={showLeadBento ? idx + 3 : idx}
                variant="card"
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default Blog;
