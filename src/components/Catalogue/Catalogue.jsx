import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  FiChevronLeft,
  FiChevronRight,
  FiFilm,
  FiGrid,
  FiMapPin,
  FiMaximize2,
  FiPlay,
} from "react-icons/fi";
import { HiStar } from "react-icons/hi2";
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
} from "../../data/galleryCatalog";
import CinematicLightbox from "../Gallery/CinematicLightbox";

const BATCH_SIZE = 12;

function Catalogue() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState("masonry"); // "masonry" | "reel"
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [autoPlay, setAutoPlay] = useState(false);

  const sentinelRef = useRef(null);
  const reelRef = useRef(null);

  const scrollReel = (dir) => {
    if (!reelRef.current) return;
    reelRef.current.scrollBy({ left: dir * 560, behavior: "smooth" });
  };

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "All") return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Reset infinite scroll batch when category changes
  useEffect(() => {
    setVisibleCount(BATCH_SIZE);
  }, [activeCategory]);

  // True Infinite Scroll via IntersectionObserver
  useEffect(() => {
    if (viewMode !== "masonry") return;
    const node = sentinelRef.current;
    if (!node) return;
    if (visibleCount >= filteredPhotos.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) =>
            Math.min(prev + BATCH_SIZE, filteredPhotos.length)
          );
        }
      },
      { rootMargin: "220px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visibleCount, filteredPhotos.length, viewMode]);

  const visiblePhotos = filteredPhotos.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPhotos.length;

  const getCount = (cat) =>
    cat === "All"
      ? GALLERY_PHOTOS.length
      : GALLERY_PHOTOS.filter((p) => p.category === cat).length;

  const openLightbox = (index, startAutoPlay = false) => {
    setAutoPlay(startAutoPlay);
    setLightboxIndex(index);
  };

  return (
    <div className="bg-gisc-cream bg-grid-cream min-h-screen pb-24">
      {/* Dark Architectural Gallery Header */}
      <section className="relative bg-black bg-grid-forest text-white py-16 sm:py-20 px-5 sm:px-8 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-20 right-0 w-96 h-96 rounded-full opacity-[0.09] blur-3xl"
          style={{ background: "#FFD100" }}
        />
        <div className="relative max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-siteyellow/35 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-siteyellow">
              <HiStar className="w-3.5 h-3.5" />
              <span>SCAG Visual Archive · {GALLERY_PHOTOS.length} Photos</span>
            </div>
            <h1 className="mt-4 font-montserrat text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
              Championship{" "}
              <span className="font-playfair font-normal italic text-siteyellow">
                Gallery
              </span>
            </h1>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-white/75 leading-relaxed">
              Browse our responsive masonry archive with seamless infinite
              scroll, switch to Cinematic Film Reel, or launch full-screen
              Cinematic Mode.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openLightbox(0, true)}
            className="self-start lg:self-auto inline-flex items-center gap-3 rounded-full bg-siteyellow hover:bg-white text-black pl-6 pr-2.5 py-2.5 font-montserrat text-sm font-bold shadow-lg group shrink-0"
          >
            <span>Launch Cinematic Mode</span>
            <span className="w-8 h-8 rounded-full bg-black text-siteyellow flex items-center justify-center">
              <FiPlay className="w-4 h-4 ml-0.5" />
            </span>
          </button>
        </div>
        <div className="kente-ribbon h-1.5 w-full absolute bottom-0 left-0" />
      </section>

      {/* Filter Pills & View Mode Switcher */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-black/10">
          {/* Numbered Album Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {GALLERY_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-montserrat text-xs font-bold border ${
                    active
                      ? "bg-gisc-green text-white border-gisc-green shadow-md"
                      : "bg-white text-black border-black/15 hover:border-gisc-gold"
                  }`}
                >
                  <span>{cat === "All" ? "All Moments" : cat}</span>
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded-full ${
                      active
                        ? "bg-siteyellow text-black"
                        : "bg-black/5 text-black/70"
                    }`}
                  >
                    {String(getCount(cat)).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Layout Mode Toggle: Masonry vs Cinematic Reel */}
          <div className="inline-flex items-center gap-1 rounded-full bg-white border border-black/15 p-1 self-start lg:self-auto shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode("masonry")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-montserrat font-bold ${
                viewMode === "masonry"
                  ? "bg-black text-siteyellow"
                  : "text-black/70 hover:text-black"
              }`}
            >
              <FiGrid className="w-3.5 h-3.5" />
              <span>Masonry</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("reel")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-montserrat font-bold ${
                viewMode === "reel"
                  ? "bg-black text-siteyellow"
                  : "text-black/70 hover:text-black"
              }`}
            >
              <FiFilm className="w-3.5 h-3.5" />
              <span>Cinematic Reel</span>
            </button>
          </div>
        </div>

        {/* VIEW 1: RESPONSIVE MASONRY WITH INFINITE SCROLL */}
        {viewMode === "masonry" && (
          <div className="mt-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
              {[0, 1, 2].map((colIdx) => (
                <div key={colIdx} className="flex flex-col gap-5">
                  {visiblePhotos
                    .map((photo, originalIdx) => ({ photo, originalIdx }))
                    .filter(({ originalIdx }) => originalIdx % 3 === colIdx)
                    .map(({ photo, originalIdx }) => (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => openLightbox(originalIdx, false)}
                        className={`group relative block w-full ${
                          photo.heightClass || "h-72"
                        } rounded-3xl overflow-hidden bg-black border border-black/10 hover:border-gisc-gold shadow-[0_12px_30px_rgba(0,0,0,0.08)] hover:shadow-[0_22px_50px_rgba(13,59,34,0.2)] text-left`}
                      >
                        <Image
                          src={photo.src}
                          alt={photo.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          style={{ objectFit: "cover" }}
                          className="group-hover:scale-[1.06] transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-70 group-hover:opacity-95 transition-opacity" />

                        {/* Top-Left Category Pill */}
                        <span className="absolute top-3 left-3 rounded-full bg-black/70 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-siteyellow">
                          {photo.category}
                        </span>

                        {/* Top-Right Expand Icon */}
                        <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white group-hover:bg-siteyellow group-hover:text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                          <FiMaximize2 className="w-4 h-4" />
                        </span>

                        {/* Bottom Caption */}
                        <div className="absolute inset-x-0 bottom-0 p-4">
                          <p className="font-montserrat text-sm font-bold text-white group-hover:text-siteyellow leading-snug transition-colors">
                            {photo.title}
                          </p>
                          <p className="mt-1 text-[11px] text-white/70 flex items-center gap-1.5">
                            <FiMapPin className="w-3 h-3 text-siteyellow" />
                            <span>
                              {photo.location} · {photo.year}
                            </span>
                          </p>
                        </div>
                      </button>
                    ))}
                </div>
              ))}
            </div>

            {/* Infinite Scroll Sentinel */}
            <div ref={sentinelRef} className="mt-12 text-center">
              {hasMore ? (
                <div className="inline-flex items-center gap-3 rounded-full bg-white border border-black/10 px-6 py-3 text-xs font-mono uppercase tracking-widest text-gisc-green shadow-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-gisc-gold animate-ping" />
                  <span>
                    Loading more moments ({visiblePhotos.length} of{" "}
                    {filteredPhotos.length})...
                  </span>
                </div>
              ) : (
                <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full bg-white border border-gisc-gold/40 px-6 py-3 text-xs text-black/70 shadow-sm">
                  <span className="font-semibold">
                    Showing all {filteredPhotos.length} moments
                  </span>
                  <span className="opacity-35">•</span>
                  <button
                    type="button"
                    onClick={() => openLightbox(0, true)}
                    className="font-montserrat font-bold text-gisc-green hover:text-gisc-gold-muted inline-flex items-center gap-1"
                  >
                    <FiPlay className="w-3.5 h-3.5" />
                    <span>Watch Slideshow in Cinematic Mode</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* VIEW 2: CINEMATIC HORIZONTAL FILM REEL (Zero visible scrollbar) */}
        {viewMode === "reel" && (
          <div className="mt-10 space-y-6">
            <div className="flex items-center justify-between gap-4 text-xs text-black/65">
              <span>
                Glide through widescreen frames or click any photo for
                full-screen theater mode.
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono font-bold text-gisc-green mr-2">
                  {filteredPhotos.length} FRAMES
                </span>
                <button
                  type="button"
                  onClick={() => scrollReel(-1)}
                  aria-label="Scroll reel left"
                  className="w-9 h-9 rounded-full bg-white hover:bg-black hover:text-siteyellow border border-black/15 flex items-center justify-center shadow-sm"
                >
                  <FiChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollReel(1)}
                  aria-label="Scroll reel right"
                  className="w-9 h-9 rounded-full bg-white hover:bg-black hover:text-siteyellow border border-black/15 flex items-center justify-center shadow-sm"
                >
                  <FiChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={reelRef}
              className="no-scrollbar flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory"
            >
              {filteredPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => openLightbox(idx, false)}
                  className="group snap-center relative w-[84vw] sm:w-[540px] h-[340px] sm:h-[380px] rounded-[2rem] overflow-hidden bg-black border-2 border-black/15 hover:border-gisc-gold shrink-0 text-left shadow-xl"
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    style={{ objectFit: "cover" }}
                    className="group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <span className="absolute top-5 left-5 rounded-full bg-siteyellow text-black px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-widest">
                    {String(idx + 1).padStart(2, "0")} / {photo.category}
                  </span>
                  <span className="absolute top-5 right-5 w-10 h-10 rounded-full bg-black/70 border border-white/25 text-white group-hover:bg-siteyellow group-hover:text-black flex items-center justify-center">
                    <FiMaximize2 className="w-4 h-4" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <h3 className="font-montserrat text-xl sm:text-2xl font-extrabold text-white group-hover:text-siteyellow transition-colors">
                      {photo.title}
                    </h3>
                    <p className="mt-1 text-xs text-white/75 flex items-center gap-1.5">
                      <FiMapPin className="w-3.5 h-3.5 text-siteyellow" />
                      <span>
                        {photo.location} · {photo.year}
                      </span>
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Cinematic Mode Lightbox */}
      <CinematicLightbox
        photos={filteredPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        autoPlayInitial={autoPlay}
      />
    </div>
  );
}

export default Catalogue;
