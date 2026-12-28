import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  FiChevronLeft,
  FiChevronRight,
  FiMapPin,
  FiPause,
  FiPlay,
  FiX,
  FiZoomIn,
  FiZoomOut,
} from "react-icons/fi";

export default function CinematicLightbox({
  photos = [],
  activeIndex,
  onClose,
  onChangeIndex,
  autoPlayInitial = false,
}) {
  const [playing, setPlaying] = useState(autoPlayInitial);
  const [zoomed, setZoomed] = useState(false);
  const stripRef = useRef(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && photos.length > 0;
  const current = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    setPlaying(autoPlayInitial);
    setZoomed(false);
  }, [autoPlayInitial, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        setZoomed(false);
        onChangeIndex((activeIndex + 1) % photos.length);
      }
      if (e.key === "ArrowLeft") {
        setZoomed(false);
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      }
      if (e.key === " ") {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onChangeIndex]);

  useEffect(() => {
    if (!isOpen || !playing) return;
    const timer = setInterval(() => {
      setZoomed(false);
      onChangeIndex((activeIndex + 1) % photos.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [isOpen, playing, activeIndex, photos.length, onChangeIndex]);

  useEffect(() => {
    if (!isOpen || !stripRef.current) return;
    const activeThumb = stripRef.current.children[activeIndex];
    if (activeThumb) {
      activeThumb.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [isOpen, activeIndex]);

  if (!isOpen || !current) return null;

  const goPrev = () => {
    setZoomed(false);
    onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
  };

  const goNext = () => {
    setZoomed(false);
    onChangeIndex((activeIndex + 1) % photos.length);
  };

  return (
    <div
      className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-xl text-white flex flex-col justify-between select-none overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Cinematic Gallery Theater"
    >
      {/* Top Kente Ribbon */}
      <div className="kente-ribbon h-1 w-full shrink-0" />

      {/* Top Control Bar */}
      <div className="px-4 sm:px-8 py-4 flex items-center justify-between gap-4 border-b border-white/10 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="rounded-full bg-siteyellow text-black px-3 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider shrink-0">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(photos.length).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <p className="font-montserrat text-sm sm:text-base font-bold text-white truncate">
              {current.title}
            </p>
            <p className="text-[11px] text-white/60 flex items-center gap-2">
              <span className="text-siteyellow font-semibold">
                {current.category}
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <FiMapPin className="w-3 h-3" />
                {current.location} ({current.year})
              </span>
            </p>
          </div>
        </div>

        {/* Theater Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-montserrat font-bold border ${
              playing
                ? "bg-siteyellow text-black border-siteyellow"
                : "bg-white/10 hover:bg-white/20 text-white border-white/15"
            }`}
          >
            {playing ? (
              <>
                <FiPause className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Pause</span>
              </>
            ) : (
              <>
                <FiPlay className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Cinema Play</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            aria-label={zoomed ? "Zoom out" : "Zoom in"}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center"
          >
            {zoomed ? (
              <FiZoomOut className="w-4 h-4" />
            ) : (
              <FiZoomIn className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cinematic mode"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-sitered text-white flex items-center justify-center"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Stage */}
      <div className="relative flex-1 flex items-center justify-center px-4 sm:px-16 py-6 overflow-hidden">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous photo"
          className="absolute left-3 sm:left-6 z-20 w-11 h-11 rounded-full bg-black/70 hover:bg-siteyellow text-white hover:text-black border border-white/20 flex items-center justify-center shadow-lg"
        >
          <FiChevronLeft className="w-6 h-6" />
        </button>

        <div
          onClick={() => setZoomed((z) => !z)}
          className={`relative w-full max-w-5xl h-[55vh] sm:h-[64vh] cursor-zoom-in transition-transform duration-500 ${
            zoomed ? "scale-125 cursor-zoom-out" : "scale-100"
          }`}
        >
          <Image
            src={current.src}
            alt={current.title}
            fill
            style={{ objectFit: "contain" }}
            className="rounded-2xl"
          />
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next photo"
          className="absolute right-3 sm:right-6 z-20 w-11 h-11 rounded-full bg-black/70 hover:bg-siteyellow text-white hover:text-black border border-white/20 flex items-center justify-center shadow-lg"
        >
          <FiChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Bottom Filmstrip Scroller (Zero visible scrollbar) */}
      <div className="px-4 sm:px-8 py-4 border-t border-white/10 bg-black/70 shrink-0 overflow-hidden">
        <div
          ref={stripRef}
          className="no-scrollbar flex items-center gap-2.5 overflow-x-auto pb-0.5 max-w-6xl mx-auto"
        >
          {photos.map((photo, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => {
                  setZoomed(false);
                  onChangeIndex(idx);
                }}
                className={`relative w-16 h-12 sm:w-20 sm:h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                  active
                    ? "border-siteyellow scale-105 opacity-100 shadow-lg"
                    : "border-transparent opacity-45 hover:opacity-85"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
