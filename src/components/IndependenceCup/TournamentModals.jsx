import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiAward,
  FiCalendar,
  FiCheck,
  FiMapPin,
  FiX,
} from "react-icons/fi";

const TARGET_DATE = new Date("2027-03-18T09:00:00Z").getTime();

const SCHEDULE_DAYS = [
  {
    day: "Day 1",
    date: "Thursday, 18th March 2027",
    title: "Accreditation, Opening Ceremony & Opening Rounds",
    details:
      "Player check-in at Wan Shi Gardens, Ghana @ 70 welcome address by SCAG, PANASA & Ghana Tourism Authority, followed by opening rated rounds across Divisions A, B & C.",
  },
  {
    day: "Day 2",
    date: "Friday, 19th March 2027",
    title: "Full Championship Rounds — All Divisions",
    details:
      "WESPA / PANASA rated pairings continue across Division A (1800 upward), Division B (1600–1799), and Division C (1599 downward).",
  },
  {
    day: "Day 3",
    date: "Saturday, 20th March 2027",
    title: "Moving Day & Table One Feature Matches",
    details:
      "Crucial mid-tournament rounds shaping the standings in the race for the $5,000 Star Prize and divisional podiums.",
  },
  {
    day: "Day 4",
    date: "Sunday, 21st March 2027",
    title: "Final Rounds, Awards & Ghana @ 70 Closing Ceremony",
    details:
      "Deciding rounds, official trophy presentation for the Ghana Independence Scrabble Cup 2027, prize awards, and closing reception.",
  },
];

function useCountdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const update = () => {
      const now = Date.now();
      const diff = Math.max(0, TARGET_DATE - now);
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return timeLeft;
}

export function ScheduleModal({ isOpen, onClose, onOpenRegister }) {
  const countdown = useCountdown();

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex justify-end ${
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
      role="dialog"
      aria-modal={isOpen}
      aria-hidden={!isOpen}
      aria-label="Tournament Hub and Event Schedule"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{ transition: "opacity 300ms ease-out" }}
        className={`fixed inset-0 bg-gisc-green-deep/75 backdrop-blur-sm ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Slide-over Drawer Panel from Right */}
      <aside
        onClick={(e) => e.stopPropagation()}
        style={{
          transition: "transform 340ms cubic-bezier(0.22, 1, 0.36, 1)",
          transform: isOpen ? "translateX(0%)" : "translateX(100%)",
        }}
        className="relative z-10 w-full max-w-lg sm:max-w-xl h-full bg-gisc-cream border-l border-gisc-gold/40 shadow-[-20px_0_60px_rgba(8,40,23,0.35)] text-gisc-ink flex flex-col"
      >
        {/* Top Kente Ribbon */}
        <div className="kente-ribbon h-1.5 w-full shrink-0" />

        {/* Sticky Drawer Header */}
        <div className="px-6 sm:px-8 pt-6 pb-5 border-b border-gisc-green/12 bg-gisc-cream-card flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gisc-gold-muted">
              Tournament Hub • WESPA / PANASA Rated
            </p>
            <h3 className="mt-1 font-montserrat text-2xl sm:text-[1.7rem] font-extrabold text-gisc-green leading-tight">
              Event Schedule &amp; Countdown
            </h3>
            <p className="mt-1 font-playfair italic text-sm sm:text-base text-gisc-green/80">
              18–21st March, 2027 · Celebrating Ghana @ 70
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tournament hub drawer"
            className="w-10 h-10 rounded-full bg-gisc-green/10 hover:bg-gisc-green hover:text-gisc-cream text-gisc-green flex items-center justify-center shrink-0"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-6">
          {/* Live Countdown */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gisc-green/70 mb-2.5">
              Countdown to Opening Round
            </p>
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {[
                { label: "Days", value: countdown.days },
                { label: "Hours", value: countdown.hours },
                { label: "Mins", value: countdown.minutes },
                { label: "Secs", value: countdown.seconds },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-gisc-green text-gisc-cream py-3 px-2 text-center border border-gisc-gold/30 shadow-sm"
                >
                  <div className="font-montserrat text-xl sm:text-2xl font-extrabold text-gisc-gold-bright">
                    {String(item.value).padStart(2, "0")}
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-gisc-cream/75 mt-0.5">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Tournament Snapshot Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="rounded-2xl bg-gisc-cream-card border border-gisc-gold/30 p-3 flex items-center gap-2.5">
              <FiMapPin className="w-4 h-4 text-gisc-green shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gisc-gold-muted">
                  Venue
                </p>
                <p className="text-xs font-bold text-gisc-green truncate">
                  Wan Shi Gardens
                </p>
              </div>
            </div>
            <div className="rounded-2xl bg-gisc-cream-card border border-gisc-gold/30 p-3 flex items-center gap-2.5">
              <FiAward className="w-4 h-4 text-gisc-green shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gisc-gold-muted">
                  Star Prize
                </p>
                <p className="text-xs font-bold text-gisc-green">$5,000</p>
              </div>
            </div>
            <div className="rounded-2xl bg-gisc-cream-card border border-gisc-gold/30 p-3 flex items-center gap-2.5">
              <FiCalendar className="w-4 h-4 text-gisc-green shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gisc-gold-muted">
                  Entry Fee
                </p>
                <p className="text-xs font-bold text-gisc-green">$200</p>
              </div>
            </div>
          </div>

          {/* 4-Day Schedule Timeline */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gisc-green/70 mb-3">
              4-Day Championship Program
            </p>
            <div className="space-y-3">
              {SCHEDULE_DAYS.map((item) => (
                <div
                  key={item.day}
                  className="rounded-2xl bg-gisc-cream-card border border-gisc-green/12 hover:border-gisc-gold/50 p-4 shadow-sm"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-gisc-green text-gisc-gold-bright px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                      {item.day}
                    </span>
                    <span className="text-xs font-semibold text-gisc-gold-muted uppercase tracking-wider">
                      {item.date}
                    </span>
                  </div>
                  <h4 className="mt-2 font-montserrat font-bold text-gisc-green text-sm sm:text-base">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm text-gisc-ink/75 leading-relaxed">
                    {item.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Drawer Footer */}
        <div className="px-6 sm:px-8 py-4 border-t border-gisc-green/15 bg-gisc-cream-card flex flex-wrap items-center justify-between gap-3 shrink-0">
          <p className="text-xs text-gisc-ink/70 max-w-[220px]">
            Round times confirmed prior to check-in at Wan Shi Gardens.
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenRegister();
            }}
            className="inline-flex items-center gap-2 rounded-full bg-gisc-green hover:bg-gisc-green-soft text-gisc-cream px-5 py-2.5 text-sm font-semibold group shadow-md"
          >
            <span>Register — $200</span>
            <FiArrowRight className="w-4 h-4 text-gisc-gold-bright transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </aside>
    </div>
  );
}

export function FlyerModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-gisc-green-deep/85 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-xl w-full rounded-3xl overflow-hidden bg-gisc-cream border border-gisc-gold/50 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 bg-gisc-green text-gisc-cream">
          <span className="font-montserrat text-sm font-bold tracking-wide">
            Official Flyer — Ghana Independence Scrabble Cup 2027
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close flyer modal"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-gisc-gold-bright hover:text-gisc-green-deep flex items-center justify-center"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>
        <div className="p-3 bg-gisc-cream-deep">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/independence-cup-flyer.jpg"
            alt="Ghana Independence Scrabble Cup 2027 Official Flyer"
            className="w-full h-auto max-h-[75vh] object-contain rounded-2xl mx-auto"
          />
        </div>
      </div>
    </div>
  );
}

export function RegisterModal({ isOpen, onClose, initialDivision }) {
  const [division, setDivision] = useState(
    initialDivision || "Division A (1800 upward)"
  );
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("Ghana");
  const [rating, setRating] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialDivision) {
      setDivision(initialDivision);
    }
  }, [initialDivision]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setFullName("");
    setEmail("");
    setRating("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-gisc-green-deep/80 backdrop-blur-sm p-4"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-gisc-cream border border-gisc-gold/40 shadow-2xl text-gisc-ink"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="kente-ribbon h-1.5 w-full rounded-t-3xl" />
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gisc-green text-gisc-gold-bright px-3 py-1 text-[11px] font-bold uppercase tracking-widest">
                Registration Fee • $200
              </span>
              <h3 className="mt-3 font-montserrat text-2xl font-extrabold text-gisc-green">
                Player Registration
              </h3>
              <p className="mt-1 text-sm text-gisc-ink/75">
                Ghana Independence Scrabble Cup 2027 · 18–21st March, Wan Shi Gardens, Accra
              </p>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close registration modal"
              className="w-9 h-9 rounded-full bg-gisc-green/10 hover:bg-gisc-green hover:text-gisc-cream text-gisc-green flex items-center justify-center"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {submitted ? (
            <div className="mt-6 rounded-2xl bg-gisc-green text-gisc-cream p-6 text-center border border-gisc-gold/40">
              <div className="w-12 h-12 mx-auto rounded-full bg-gisc-gold-bright text-gisc-green-deep flex items-center justify-center">
                <FiCheck className="w-6 h-6 stroke-[3]" />
              </div>
              <h4 className="mt-4 font-montserrat text-xl font-bold">
                Pre-Registration Recorded
              </h4>
              <p className="mt-2 text-sm text-gisc-cream/85 leading-relaxed">
                Thank you, <strong className="text-gisc-gold-bright">{fullName}</strong>. Your
                interest for <strong className="text-gisc-gold-bright">{division}</strong> has
                been noted. The Scrabble Association of Ghana (SCAG) secretariat will follow up
                with official $200 payment &amp; confirmation instructions.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="rounded-full bg-gisc-gold-bright text-gisc-green-deep px-5 py-2.5 text-sm font-bold"
                >
                  Back to Tournament Portal
                </button>
                <Link
                  href="/contact"
                  className="rounded-full border border-gisc-cream/30 text-gisc-cream hover:bg-white/10 px-5 py-2.5 text-sm font-semibold"
                >
                  Contact SCAG Directly
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                  Select Division
                </label>
                <select
                  value={division}
                  onChange={(e) => setDivision(e.target.value)}
                  className="w-full rounded-xl border border-gisc-green/25 bg-gisc-cream-card px-4 py-2.5 text-sm font-medium text-gisc-ink focus:outline-none focus:border-gisc-gold"
                >
                  <option value="Division A (1800 upward)">
                    Division A (1800 upward)
                  </option>
                  <option value="Division B (1600–1799)">
                    Division B (1600–1799)
                  </option>
                  <option value="Division C (1599 downward)">
                    Division C (1599 downward)
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Kwame Mensah"
                    className="w-full rounded-xl border border-gisc-green/25 bg-gisc-cream-card px-4 py-2.5 text-sm text-gisc-ink focus:outline-none focus:border-gisc-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="player@email.com"
                    className="w-full rounded-xl border border-gisc-green/25 bg-gisc-cream-card px-4 py-2.5 text-sm text-gisc-ink focus:outline-none focus:border-gisc-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                    Country / Federation
                  </label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="Ghana"
                    className="w-full rounded-xl border border-gisc-green/25 bg-gisc-cream-card px-4 py-2.5 text-sm text-gisc-ink focus:outline-none focus:border-gisc-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                    WESPA / PANASA Rating
                  </label>
                  <input
                    type="text"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    placeholder="e.g. 1845 or Unrated"
                    className="w-full rounded-xl border border-gisc-green/25 bg-gisc-cream-card px-4 py-2.5 text-sm text-gisc-ink focus:outline-none focus:border-gisc-gold"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-gisc-cream-deep/80 border border-gisc-gold/35 p-3.5 text-xs text-gisc-ink/80 flex items-center justify-between">
                <span>Standard Entry Fee (WESPA &amp; PANASA Rated)</span>
                <span className="font-montserrat font-extrabold text-base text-gisc-green">
                  $200
                </span>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gisc-green hover:bg-gisc-green-soft text-gisc-cream font-montserrat font-bold py-3 px-6 text-sm flex items-center justify-center gap-2 shadow-md"
              >
                <span>Submit Pre-Registration</span>
                <FiArrowRight className="w-4 h-4 text-gisc-gold-bright" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
