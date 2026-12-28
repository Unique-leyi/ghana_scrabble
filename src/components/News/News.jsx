import { useEffect, useState } from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { HiStar } from "react-icons/hi2";
import Post from "../Blog/Post";
import { fetchArticlesFromBackend } from "../../../lib/backendClient";

function News() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    let active = true;
    (async () => {
      const fromBackend = await fetchArticlesFromBackend({ limit: 3 });
      if (active && fromBackend && fromBackend.articles.length > 0) {
        setArticles(fromBackend.articles.slice(0, 3));
        return;
      }
      try {
        const res = await fetch("/api/news");
        const data = await res.json();
        if (active && Array.isArray(data.articles)) {
          setArticles(data.articles.slice(0, 3));
        }
      } catch {}
    })();
    return () => {
      active = false;
    };
  }, []);

  const lead = articles[0];
  const secondary = articles.slice(1, 3);

  return (
    <section className="bg-gisc-cream bg-grid-cream py-20 lg:py-28 px-5 sm:px-8 border-y border-black/10">
      <div className="max-w-6xl mx-auto">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-gisc-green/10 border border-gisc-gold/40 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gisc-green">
              <HiStar className="w-3.5 h-3.5 text-gisc-gold-muted" />
              <span>SCAG Newsroom</span>
            </div>
            <h2 className="mt-4 font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold text-black tracking-tight">
              Latest News{" "}
              <span className="font-playfair font-normal italic text-gisc-gold-muted">
                &amp; Events
              </span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-black/70 leading-relaxed">
              Official announcements, tournament recaps, and continental updates
              from the Scrabble Association of Ghana.
            </p>
          </div>

          <Link
            href="/news"
            className="self-start md:self-auto inline-flex items-center gap-3 rounded-full bg-black hover:bg-siteyellow text-white hover:text-black pl-6 pr-2 py-2 font-montserrat text-sm font-bold shadow-md group shrink-0"
          >
            <span>View All News</span>
            <span className="w-8 h-8 rounded-full bg-siteyellow group-hover:bg-black text-black group-hover:text-siteyellow flex items-center justify-center">
              <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>

        {/* Asymmetric 12-Column Editorial Magazine Bento Grid */}
        {lead && (
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7">
              <Post {...lead} index={0} variant="poster" />
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5">
              {secondary.map((item, idx) => (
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
      </div>
    </section>
  );
}

export default News;
