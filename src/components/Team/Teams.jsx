import { useEffect, useState } from "react";
import Image from "next/image";
import {
  FiChevronLeft,
  FiChevronRight,
  FiInfo,
  FiMail,
  FiPhone,
  FiX,
} from "react-icons/fi";
import { HiStar } from "react-icons/hi2";
import { teamData } from "../../../pages/api/teamData";

function getCircularOffset(index, activeIndex, total) {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

function Teams() {
  const total = teamData.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [bioModalOpen, setBioModalOpen] = useState(false);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  // Continuous auto-scroll — pauses smoothly when hovered or modal is open
  useEffect(() => {
    if (isHovered || bioModalOpen) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3400);
    return () => clearInterval(timer);
  }, [isHovered, bioModalOpen, total]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      if (bioModalOpen && e.key === "Escape") {
        setBioModalOpen(false);
        return;
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + total) % total);
      }
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % total);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [bioModalOpen, total]);

  const activeMember = teamData[activeIndex];
  const progressWidth = `${((activeIndex + 1) / total) * 100}%`;

  return (
    <section
      id="team"
      className="scroll-mt-24 bg-gisc-cream bg-grid-cream py-20 lg:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Editorial Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-gisc-green/10 border border-gisc-gold/40 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gisc-green">
            <HiStar className="w-3.5 h-3.5 text-gisc-gold-muted" />
            <span>03 / Executive &amp; Technical Board</span>
          </div>
          <h2 className="mt-4 font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold text-black tracking-tight">
            Meet the{" "}
            <span className="font-playfair font-normal italic text-gisc-gold-muted">
              Team
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-black/70 leading-relaxed">
            Hover anywhere to pause, click any portrait to smoothly bring them
            into focus, or open their full biography.
          </p>
        </div>

        {/* Smooth Animated Center-Focus Spotlight Stage (Pauses on Hover) */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="mt-12 lg:mt-16"
        >
          <div className="relative h-[470px] sm:h-[505px] w-full flex items-center justify-center overflow-hidden">
            {teamData.map((member, index) => {
              const offset = getCircularOffset(index, activeIndex, total);
              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;
              const isVisible = absOffset <= 2;

              // Smooth slot geometry (center larger & elevated, sides stepped outward)
              const translateX =
                offset === 0
                  ? 0
                  : offset === 1
                  ? 255
                  : offset === -1
                  ? -255
                  : offset === 2
                  ? 465
                  : offset === -2
                  ? -465
                  : offset > 0
                  ? 650
                  : -650;

              const scale = isCenter ? 1 : absOffset === 1 ? 0.8 : 0.72;
              const translateY = isCenter ? 0 : absOffset === 1 ? 26 : 36;
              const zIndex = isCenter ? 30 : absOffset === 1 ? 20 : absOffset === 2 ? 10 : 0;

              return (
                <div
                  key={member.name}
                  style={{
                    transform: `translateX(${translateX}px) translateY(${translateY}px) scale(${scale})`,
                    opacity: isVisible ? (isCenter ? 1 : absOffset === 1 ? 0.9 : 0.72) : 0,
                    zIndex,
                    transition:
                      "transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 520ms ease",
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                  className="absolute top-3 w-[275px] sm:w-[300px] flex flex-col items-center !will-change-transform"
                >
                  {/* Sculpted Squircle Portrait Frame */}
                  <div
                    role="button"
                    tabIndex={isVisible ? 0 : -1}
                    onClick={() => {
                      if (isCenter) {
                        setBioModalOpen(true);
                      } else {
                        setActiveIndex(index);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        if (isCenter) setBioModalOpen(true);
                        else setActiveIndex(index);
                      }
                    }}
                    className={`group relative w-full h-[355px] sm:h-[385px] overflow-hidden cursor-pointer rounded-[2.6rem] transition-all duration-500 ${
                      isCenter
                        ? "border-2 border-gisc-gold/80 shadow-[0_26px_60px_rgba(13,59,34,0.24)] bg-gisc-green-deep"
                        : "border border-black/15 hover:border-gisc-gold/70 bg-black/5 shadow-md"
                    }`}
                  >
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      unoptimized={Boolean(member.isPlaceholder)}
                      priority={absOffset <= 1}
                      sizes="320px"
                      style={{
                        objectFit: "cover",
                        objectPosition: member.focus || "50% 25%",
                        transition: "filter 550ms ease, transform 650ms ease",
                      }}
                      className={
                        isCenter
                          ? "grayscale-0 scale-100 group-hover:scale-[1.03]"
                          : "grayscale group-hover:grayscale-0 group-hover:scale-[1.04]"
                      }
                    />

                    {/* Smooth bottom vignette & floating circular glass actions on active card */}
                    <div
                      style={{
                        opacity: isCenter ? 1 : 0,
                        transition: "opacity 400ms ease",
                      }}
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-gisc-green-deep/85 via-gisc-green-deep/25 to-transparent"
                    />

                    <div
                      style={{
                        opacity: isCenter ? 1 : 0,
                        transform: isCenter
                          ? "translateY(0)"
                          : "translateY(12px)",
                        transition: "opacity 400ms ease, transform 450ms ease",
                        pointerEvents: isCenter ? "auto" : "none",
                      }}
                      className="absolute bottom-5 inset-x-0 flex items-center justify-center gap-2.5 z-10"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {member.phone && (
                        <a
                          href={`tel:${member.phone}`}
                          title={`Call ${member.name}`}
                          aria-label={`Call ${member.name}`}
                          className="w-9 h-9 rounded-full bg-white/25 hover:bg-siteyellow backdrop-blur-md border border-white/40 hover:border-siteyellow text-white hover:text-black flex items-center justify-center transition-all"
                        >
                          <FiPhone className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          title={`Email ${member.name}`}
                          aria-label={`Email ${member.name}`}
                          className="w-9 h-9 rounded-full bg-white/25 hover:bg-siteyellow backdrop-blur-md border border-white/40 hover:border-siteyellow text-white hover:text-black flex items-center justify-center transition-all"
                        >
                          <FiMail className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setBioModalOpen(true)}
                        title="Read Full Bio"
                        aria-label={`Read ${member.name}'s full biography`}
                        className="w-9 h-9 rounded-full bg-siteyellow hover:bg-white text-black border border-siteyellow flex items-center justify-center shadow-md transition-all"
                      >
                        <FiInfo className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Name & Role Caption Below Portrait */}
                  <div className="mt-4 text-center px-2">
                    <h3
                      className={`font-montserrat font-extrabold transition-colors duration-300 ${
                        isCenter
                          ? "text-xl sm:text-2xl text-gisc-green"
                          : "text-base sm:text-lg text-black/70"
                      }`}
                    >
                      {member.name}
                    </h3>

                    <div
                      style={{
                        opacity: isCenter ? 1 : 0,
                        transition: "opacity 350ms ease",
                      }}
                    >
                      <p className="mt-0.5 font-playfair italic text-sm sm:text-base text-gisc-gold-muted font-medium">
                        ({member.occupation})
                      </p>
                      <button
                        type="button"
                        onClick={() => setBioModalOpen(true)}
                        className="mt-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-gisc-green/75 hover:text-gisc-gold-muted underline underline-offset-4"
                      >
                        Read Full Bio
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Member Short Bio Strip */}
          <p className="mt-2 max-w-xl mx-auto text-center text-xs sm:text-sm text-black/65 leading-relaxed line-clamp-2 px-4 min-h-[2.75rem]">
            {activeMember.details}
          </p>

          {/* Bottom Progress Line + Circular Prev/Next Controls */}
          <div className="mt-8 max-w-5xl mx-auto flex items-center justify-between gap-6">
            {/* Sleek Gold-to-Green Progress Track */}
            <div className="flex-1 flex flex-col gap-2">
              <div className="w-full h-1 rounded-full bg-gisc-green/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-siteyellow via-gisc-gold to-gisc-green"
                  style={{
                    width: progressWidth,
                    transition: "width 550ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-black/45">
                <span>
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
                <span>{isHovered ? "Paused on hover" : "Auto-scrolling"}</span>
              </div>
            </div>

            {/* Circular Prev & Next Buttons */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous team member"
                className="w-11 h-11 rounded-full bg-gisc-green hover:bg-siteyellow text-siteyellow hover:text-black border border-gisc-green shadow-md flex items-center justify-center transition-colors"
              >
                <FiChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next team member"
                className="w-11 h-11 rounded-full bg-gisc-green hover:bg-siteyellow text-siteyellow hover:text-black border border-gisc-green shadow-md flex items-center justify-center transition-colors"
              >
                <FiChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full Bio Modal */}
      {bioModalOpen && activeMember && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={() => setBioModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={activeMember.name}
        >
          <div
            className="relative w-full max-w-2xl rounded-[2rem] bg-gisc-cream border border-gisc-gold/50 overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="kente-ribbon h-1.5 w-full md:col-span-12" />
            <div className="md:col-span-5 relative min-h-[260px] md:min-h-[380px] bg-gisc-green-deep">
              <Image
                src={activeMember.image}
                alt={activeMember.name}
                fill
                unoptimized={Boolean(activeMember.isPlaceholder)}
                style={{
                  objectFit: "cover",
                  objectPosition: activeMember.focus || "50% 25%",
                }}
              />
            </div>
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="rounded-full bg-gisc-green text-siteyellow px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em]">
                    {activeMember.occupation}
                  </span>
                  <button
                    type="button"
                    onClick={() => setBioModalOpen(false)}
                    aria-label="Close bio modal"
                    className="w-9 h-9 rounded-full bg-black/10 hover:bg-black hover:text-white text-black flex items-center justify-center shrink-0"
                  >
                    <FiX className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="mt-4 font-montserrat text-2xl font-extrabold text-gisc-green">
                  {activeMember.name}
                </h3>
                <div className="mt-3 h-px w-16 bg-gisc-gold" />
                <p className="mt-4 text-sm text-black/80 leading-[1.8]">
                  {activeMember.details}
                </p>

                {(activeMember.phone || activeMember.email) && (
                  <div className="mt-5 space-y-2 rounded-2xl bg-white border border-black/10 p-4 text-xs">
                    {activeMember.phone && (
                      <a
                        href={`tel:${activeMember.phone}`}
                        className="flex items-center gap-2.5 font-mono font-semibold text-gisc-green hover:text-gisc-gold-muted"
                      >
                        <FiPhone className="w-3.5 h-3.5 text-gisc-gold-muted shrink-0" />
                        <span>{activeMember.phone}</span>
                      </a>
                    )}
                    {activeMember.email && (
                      <a
                        href={`mailto:${activeMember.email}`}
                        className="flex items-center gap-2.5 font-medium text-gisc-green hover:text-gisc-gold-muted break-all"
                      >
                        <FiMail className="w-3.5 h-3.5 text-gisc-gold-muted shrink-0" />
                        <span>{activeMember.email}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
              <div className="mt-6 pt-4 border-t border-black/10 flex items-center justify-between text-xs">
                <span className="font-mono font-bold text-gisc-gold-muted">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="w-8 h-8 rounded-full bg-white border border-black/15 hover:bg-gisc-green hover:text-siteyellow flex items-center justify-center"
                  >
                    <FiChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="w-8 h-8 rounded-full bg-white border border-black/15 hover:bg-gisc-green hover:text-siteyellow flex items-center justify-center"
                  >
                    <FiChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Teams;
