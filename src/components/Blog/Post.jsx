import Link from "next/link";
import { FiArrowUpRight, FiClock } from "react-icons/fi";

function parseDateParts(iso) {
  if (!iso) return { day: "01", month: "JAN", full: "" };
  try {
    const d = new Date(iso);
    return {
      day: String(d.getDate()).padStart(2, "0"),
      month: d
        .toLocaleDateString("en-US", { month: "short" })
        .toUpperCase(),
      full: d.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };
  } catch {
    return { day: "01", month: "JAN", full: "" };
  }
}

function Post({
  slug,
  id,
  title,
  excerpt,
  content,
  coverImage,
  category,
  author,
  publishedAt,
  readTime,
  index = 0,
  variant = "card", // "card" | "poster" | "compact"
}) {
  const href = `/posts/${slug || id}`;
  const fallbackImg = "/images/news/scrabble_1.png";
  const imgSrc =
    typeof coverImage === "string" && coverImage
      ? coverImage
      : fallbackImg;
  const handleImgError = (e) => {
    if (e.currentTarget.dataset.fallbackApplied) return;
    e.currentTarget.dataset.fallbackApplied = "1";
    e.currentTarget.src = fallbackImg;
  };
  const summary =
    excerpt ||
    (typeof content === "string" ? content.slice(0, 120) + "..." : "");
  const date = parseDateParts(publishedAt);
  const issueNum = String(index + 1).padStart(2, "0");

  /* VARIANT 1: FULL-BLEED EDITORIAL POSTER (Hero Bento Feature) */
  if (variant === "poster") {
    return (
      <Link
        href={href}
        className="group relative block h-full min-h-[420px] lg:min-h-[500px] rounded-[2rem] overflow-hidden bg-gisc-green-deep border border-black/15 shadow-[0_24px_60px_rgba(8,40,23,0.18)]"
      >
        {/* Full-bleed Photo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imgSrc}
          alt={title || "SCAG News"}
          onError={handleImgError}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/20" />
        <div className="kente-ribbon h-1.5 w-full absolute top-0 left-0 z-20" />

        {/* Top Row: Scrabble-Tile Date Stamp + Floating Arrow */}
        <div className="relative z-10 p-6 sm:p-8 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Tactile Scrabble-Tile Date Stamp */}
            <div className="w-12 h-12 rounded-xl bg-gisc-cream text-gisc-green-deep border-2 border-gisc-gold/80 shadow-lg flex flex-col items-center justify-center leading-none shrink-0">
              <span className="font-montserrat font-extrabold text-base">
                {date.day}
              </span>
              <span className="font-mono text-[9px] font-bold tracking-wider text-gisc-green/75 mt-0.5">
                {date.month}
              </span>
            </div>

            <span className="rounded-full bg-black/65 backdrop-blur-md border border-white/20 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-siteyellow">
              {issueNum} / {category || "Lead Story"}
            </span>
          </div>

          <span className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/25 group-hover:bg-siteyellow group-hover:border-siteyellow text-white group-hover:text-black flex items-center justify-center shrink-0 transition-all duration-300">
            <FiArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        {/* Bottom Editorial Content */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8">
          <h3 className="font-montserrat font-extrabold text-2xl sm:text-3xl lg:text-[2rem] text-white group-hover:text-siteyellow leading-[1.12] tracking-tight transition-colors">
            {title}
          </h3>
          <p className="mt-3 text-sm sm:text-[15px] text-white/80 leading-relaxed line-clamp-2 max-w-xl">
            {summary}
          </p>

          <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs text-white/75">
            <span className="font-semibold text-white">
              By {author || "SCAG Media Desk"}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-siteyellow">
              <FiClock className="w-3.5 h-3.5" />
              {readTime || "3 min read"}
            </span>
          </div>
        </div>
      </Link>
    );
  }

  /* VARIANT 2: HORIZONTAL EDITORIAL SPLIT CARD (Bento Right Stack) */
  if (variant === "compact") {
    return (
      <Link
        href={href}
        className="group relative flex-1 rounded-[1.75rem] bg-white hover:bg-gisc-green-deep border border-black/10 hover:border-gisc-gold/60 p-4 sm:p-5 shadow-[0_12px_35px_rgba(0,0,0,0.06)] hover:shadow-[0_22px_50px_rgba(8,40,23,0.2)] flex flex-col sm:flex-row gap-4 sm:gap-5 items-stretch transition-all duration-300"
      >
        {/* Framed Media Thumbnail */}
        <div className="relative w-full sm:w-40 h-44 sm:h-auto rounded-2xl overflow-hidden shrink-0 bg-black/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgSrc}
            alt={title || "SCAG News"}
            onError={handleImgError}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-2.5 left-2.5 w-9 h-9 rounded-lg bg-gisc-cream/95 text-gisc-green-deep border border-gisc-gold/80 shadow flex flex-col items-center justify-center leading-none">
            <span className="font-montserrat font-extrabold text-xs">
              {date.day}
            </span>
            <span className="font-mono text-[7px] font-bold text-gisc-green/75">
              {date.month}
            </span>
          </div>
        </div>

        {/* Right Copy */}
        <div className="flex-1 flex flex-col justify-between py-0.5 min-w-0">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-gisc-gold-muted group-hover:text-siteyellow">
                {issueNum} / {category || "News"}
              </span>
              <span className="w-8 h-8 rounded-full bg-black/5 group-hover:bg-siteyellow text-black flex items-center justify-center shrink-0 transition-colors">
                <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>

            <h3 className="mt-2 font-montserrat font-extrabold text-base sm:text-lg text-black group-hover:text-white leading-snug line-clamp-2 transition-colors">
              {title}
            </h3>

            <p className="mt-2 text-xs sm:text-[13px] text-black/65 group-hover:text-white/75 leading-relaxed line-clamp-2 transition-colors">
              {summary}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-black/10 group-hover:border-white/15 flex items-center justify-between text-[11px] text-black/55 group-hover:text-white/65">
            <span className="font-semibold truncate">
              {author || "SCAG Media Desk"}
            </span>
            <span className="font-mono shrink-0">{readTime || "3 min"}</span>
          </div>
        </div>
      </Link>
    );
  }

  /* VARIANT 3: INNOVATIVE FRAMED-WINDOW EDITORIAL CARD (Newsroom Grid) */
  return (
    <Link
      href={href}
      className="group relative h-full rounded-[2rem] bg-white hover:bg-gisc-green-deep border border-black/10 hover:border-gisc-gold/60 p-3.5 shadow-[0_12px_35px_rgba(0,0,0,0.05)] hover:shadow-[0_24px_55px_rgba(8,40,23,0.22)] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5"
    >
      <div>
        {/* Inset Sculpted Photo Window */}
        <div className="relative aspect-[16/10] rounded-[1.35rem] overflow-hidden bg-black/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgSrc}
            alt={title || "SCAG News"}
            onError={handleImgError}
            className="w-full h-full object-cover group-hover:scale-[1.07] transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />

          {/* Tactile Scrabble-Tile Date Stamp (Top-Left) */}
          <div className="absolute top-3 left-3 w-11 h-11 rounded-xl bg-gisc-cream/95 text-gisc-green-deep border border-gisc-gold/80 shadow-md flex flex-col items-center justify-center leading-none">
            <span className="font-montserrat font-extrabold text-sm">
              {date.day}
            </span>
            <span className="font-mono text-[8px] font-bold tracking-wider text-gisc-green/75 mt-0.5">
              {date.month}
            </span>
          </div>

          {/* Floating Corner Action Badge (Bottom-Right) */}
          <span className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-black/75 backdrop-blur-md border border-white/20 group-hover:bg-siteyellow group-hover:border-siteyellow text-white group-hover:text-black flex items-center justify-center shadow-lg transition-all duration-300">
            <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        {/* Editorial Body */}
        <div className="px-3 pt-5 pb-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-gisc-gold-muted group-hover:text-siteyellow">
              {issueNum} / {category || "SCAG"}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-black/50 group-hover:text-white/60">
              <FiClock className="w-3 h-3" />
              {readTime || "3 min read"}
            </span>
          </div>

          <h3 className="mt-2.5 font-montserrat font-extrabold text-lg text-black group-hover:text-white leading-snug line-clamp-2 transition-colors">
            {title}
          </h3>

          <p className="mt-2.5 text-sm text-black/65 group-hover:text-white/75 leading-relaxed line-clamp-2 transition-colors">
            {summary}
          </p>
        </div>
      </div>

      {/* Bottom Author Bar + Expanding Gold Rule */}
      <div className="px-3 pb-2.5 pt-3.5 mt-2 border-t border-black/10 group-hover:border-white/15 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-gisc-gold group-hover:bg-siteyellow shrink-0" />
          <span className="text-xs font-semibold text-black/65 group-hover:text-white/80 truncate">
            {author || "SCAG Media Desk"}
          </span>
        </div>
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-gisc-green group-hover:text-siteyellow shrink-0">
          Read →
        </span>
      </div>
    </Link>
  );
}

export default Post;
