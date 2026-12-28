import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiMaximize2, FiPlay } from "react-icons/fi";
import { HiStar } from "react-icons/hi2";
import { GALLERY_PHOTOS } from "../../data/galleryCatalog";
import CinematicLightbox from "./CinematicLightbox";

const ROW_ONE = GALLERY_PHOTOS.slice(0, 12);
const ROW_TWO = GALLERY_PHOTOS.slice(12, 24);

function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [autoPlay, setAutoPlay] = useState(false);

  const openAt = (photoId, startAutoPlay = false) => {
    const idx = GALLERY_PHOTOS.findIndex((p) => p.id === photoId);
    setAutoPlay(startAutoPlay);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <section className="relative bg-black bg-grid-forest text-white py-20 lg:py-28 overflow-hidden">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-siteyellow/35 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-siteyellow">
            <HiStar className="w-3.5 h-3.5" />
            <span>Visual Archive · {GALLERY_PHOTOS.length} Moments</span>
          </div>
          <h2 className="mt-4 font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Memorable{" "}
            <span className="font-playfair font-normal italic text-siteyellow">
              Moments
            </span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-white/75 leading-relaxed">
            Hover to pause the filmstrip, click any frame for full-screen
            Cinematic Mode, or explore the full responsive masonry archive.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => openAt(GALLERY_PHOTOS[0].id, true)}
            className="inline-flex items-center gap-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-2.5 font-montserrat text-xs sm:text-sm font-bold backdrop-blur-md"
          >
            <FiPlay className="w-4 h-4 text-siteyellow" />
            <span>Cinematic Mode</span>
          </button>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-3 rounded-full bg-siteyellow hover:bg-white text-black pl-6 pr-2 py-2 font-montserrat text-xs sm:text-sm font-bold shadow-lg group"
          >
            <span>Explore Full Gallery</span>
            <span className="w-8 h-8 rounded-full bg-black text-siteyellow flex items-center justify-center">
              <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </div>

      {/* Dual Opposing Infinite Auto-Scrolling Filmstrips */}
      <div className="mt-12 space-y-5 gallery-strip-wrapper relative">
        {/* Soft Left & Right Dark Fade Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 z-10 bg-gradient-to-r from-black via-black/75 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 z-10 bg-gradient-to-l from-black via-black/75 to-transparent" />

        {/* Row 1: Scrolling Left */}
        <div className="overflow-hidden">
          <div className="gallery-track-left gap-4">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-4 shrink-0 pr-4">
                {ROW_ONE.map((photo) => (
                  <button
                    key={`${dup}-${photo.id}`}
                    type="button"
                    onClick={() => openAt(photo.id, false)}
                    className="group relative w-64 sm:w-80 h-48 sm:h-56 rounded-3xl overflow-hidden border border-white/15 hover:border-siteyellow shrink-0 text-left"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      fill
                      style={{ objectFit: "cover" }}
                      className="group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/65 border border-white/20 text-white group-hover:bg-siteyellow group-hover:text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                      <FiMaximize2 className="w-3.5 h-3.5" />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-siteyellow">
                        {photo.category} · {photo.year}
                      </span>
                      <p className="font-montserrat text-xs sm:text-sm font-bold text-white line-clamp-1 mt-0.5">
                        {photo.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Scrolling Right */}
        <div className="overflow-hidden">
          <div className="gallery-track-right gap-4">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-4 shrink-0 pr-4">
                {ROW_TWO.map((photo) => (
                  <button
                    key={`${dup}-${photo.id}`}
                    type="button"
                    onClick={() => openAt(photo.id, false)}
                    className="group relative w-64 sm:w-80 h-48 sm:h-56 rounded-3xl overflow-hidden border border-white/15 hover:border-siteyellow shrink-0 text-left"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      fill
                      style={{ objectFit: "cover" }}
                      className="group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/65 border border-white/20 text-white group-hover:bg-siteyellow group-hover:text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                      <FiMaximize2 className="w-3.5 h-3.5" />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-siteyellow">
                        {photo.category} · {photo.year}
                      </span>
                      <p className="font-montserrat text-xs sm:text-sm font-bold text-white line-clamp-1 mt-0.5">
                        {photo.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Cinematic Mode Lightbox */}
      <CinematicLightbox
        photos={GALLERY_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        autoPlayInitial={autoPlay}
      />
    </section>
  );
}

export default Gallery;
