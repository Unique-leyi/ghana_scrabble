import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import SeoHead, {
  buildBreadcrumbSchema,
} from "../../src/components/SEO/SeoHead";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCalendar,
  FiCheck,
  FiCheckCircle,
  FiChevronRight,
  FiCreditCard,
  FiLock,
  FiMapPin,
  FiShield,
  FiUsers,
} from "react-icons/fi";
import { IoTicketOutline } from "react-icons/io5";
import { HiStar } from "react-icons/hi2";
import PortalNavbar from "../../src/components/IndependenceCup/PortalNavbar";
import PortalFooter from "../../src/components/IndependenceCup/PortalFooter";
import PaymentInstructionsModal from "../../src/components/IndependenceCup/PaymentInstructionsModal";
import { registerIndependenceParticipant } from "../../lib/backendClient";

const STEPS = [
  { id: 1, num: "01", label: "Player Identity" },
  { id: 2, num: "02", label: "Federation & Rating" },
  { id: 3, num: "03", label: "Division & Review" },
];

const DIVISION_OPTIONS = [
  {
    slug: "division-a",
    code: "DIV A",
    value: "Division A (1800 upward)",
    band: "1800 upward",
    desc: "Premier Championship · Contending for the $5,000 Star Prize",
  },
  {
    slug: "division-b",
    code: "DIV B",
    value: "Division B (1600–1799)",
    band: "1600–1799",
    desc: "Intermediate Championship · WESPA & PANASA Rated",
  },
  {
    slug: "division-c",
    code: "DIV C",
    value: "Division C (1599 downward)",
    band: "1599 downward",
    desc: "Rising & Open Bracket · Including Unrated Entrants",
  },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function suggestDivisionFromRating(raw) {
  const cleaned = String(raw || "").trim();
  if (!cleaned || !/^\d+$/.test(cleaned)) return null;
  const num = parseInt(cleaned, 10);
  if (num < 0 || num > 3000) return null;
  if (num >= 1800) return "Division A (1800 upward)";
  if (num >= 1600) return "Division B (1600–1799)";
  return "Division C (1599 downward)";
}

export default function IndependenceCupRegisterPage() {
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("Ghana");
  const [club, setClub] = useState("");
  const [gender, setGender] = useState("");
  const [rating, setRating] = useState("");
  const [wespaId, setWespaId] = useState("");
  const [division, setDivision] = useState("Division A (1800 upward)");
  const [notes, setNotes] = useState("");
  const [agreed, setAgreed] = useState(false);

  const [divisionLockNotice, setDivisionLockNotice] = useState("");
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [registered, setRegistered] = useState(null);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);

  useEffect(() => {
    if (!router.isReady) return;
    const q = String(router.query.division || "").toLowerCase();
    const matched = DIVISION_OPTIONS.find((opt) => opt.slug === q);
    if (matched) {
      setDivision(matched.value);
    }
  }, [router.isReady, router.query.division]);

  const markTouched = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  // Strict per-field validation
  const fieldErrors = {
    fullName:
      fullName.trim().length < 2
        ? "Please enter your full name (at least 2 characters)."
        : "",
    email: !EMAIL_REGEX.test(email.trim())
      ? "Please enter a valid email address."
      : "",
    phone:
      phone.replace(/\D/g, "").length < 7
        ? "Please enter a valid phone / WhatsApp number (at least 7 digits)."
        : "",
    country:
      country.trim().length < 2
        ? "Please enter your country or federation."
        : "",
    rating:
      rating.trim() === ""
        ? "Please enter your WESPA / PANASA rating (enter 0 if unrated)."
        : !/^\d+$/.test(rating.trim()) ||
          parseInt(rating.trim(), 10) < 0 ||
          parseInt(rating.trim(), 10) > 3000
        ? "Rating must be a whole number between 0 and 3000."
        : "",
    agreed: !agreed
      ? "Please accept the tournament rules and rating verification to complete registration."
      : "",
  };

  const revealStepErrors = (currentStep) => {
    if (currentStep === 1) {
      setTouched((prev) => ({ ...prev, fullName: true, email: true, phone: true }));
    } else if (currentStep === 2) {
      setTouched((prev) => ({ ...prev, country: true, rating: true }));
    } else if (currentStep === 3) {
      setTouched((prev) => ({ ...prev, agreed: true }));
    }
  };

  const suggestedDivision = suggestDivisionFromRating(rating);
  const isDivisionLocked = Boolean(suggestedDivision);

  const isStep1Valid =
    !fieldErrors.fullName && !fieldErrors.email && !fieldErrors.phone;
  const isStep2Valid = !fieldErrors.country && !fieldErrors.rating;
  const isStep3Valid =
    Boolean(division) &&
    (!isDivisionLocked || division === suggestedDivision) &&
    agreed;

  const handleRatingChange = (val) => {
    setRating(val);
    const suggested = suggestDivisionFromRating(val);
    if (suggested) {
      setDivision(suggested);
    }
  };

  const handleNextStep = () => {
    setError("");
    if (step === 1) {
      setTouched((prev) => ({ ...prev, fullName: true, email: true, phone: true }));
      if (!isStep1Valid) return;
      setStep(2);
      return;
    }

    if (step === 2) {
      setTouched((prev) => ({ ...prev, country: true, rating: true }));
      if (!isStep2Valid) return;
      if (suggestedDivision) {
        setDivision(suggestedDivision);
      }
      setDivisionLockNotice("");
      setStep(3);
    }
  };

  const handlePrevStep = () => {
    setError("");
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (step < 3) {
      handleNextStep();
      return;
    }

    if (!isStep1Valid || !isStep2Valid || !isStep3Valid) {
      setError("Please complete all required fields before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const data = await registerIndependenceParticipant({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        country: country.trim(),
        club: club.trim(),
        gender,
        rating: rating.trim(),
        wespaId: wespaId.trim(),
        division,
        notes: notes.trim(),
      });
      setRegistered(data.participant);
      setPaymentModalOpen(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (hasError) =>
    `w-full rounded-xl border bg-gisc-cream px-4 py-3 text-sm text-gisc-ink focus:outline-none ${
      hasError
        ? "border-gisc-red focus:border-gisc-red"
        : "border-gisc-green/20 focus:border-gisc-gold"
    }`;

  return (
    <>
      <SeoHead
        title="Register for Ghana Independence Scrabble Cup 2027 | Official Player Entry ($200)"
        description="Complete your online registration for the Ghana Independence Scrabble Cup 2027 (18–21st March, 2027 at Wan Shi Gardens, Accra). WESPA & PANASA rated across Divisions A, B & C."
        path="/independence-cup/register"
        image="/images/independence-cup-flyer.jpg"
        imageAlt="Ghana Independence Scrabble Cup 2027 Registration"
        keywords="Register Ghana Independence Scrabble Cup 2027, Ghana @ 70 Scrabble entry, SCAG tournament registration, WESPA PANASA Accra 2027"
        jsonLd={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Independence Cup 2027", path: "/independence-cup" },
          { name: "Player Registration", path: "/independence-cup/register" },
        ])}
      />

      <div className="min-h-screen bg-gisc-cream text-gisc-ink font-inter selection:bg-gisc-gold-bright selection:text-gisc-green-deep">
        <PortalNavbar />

        {/* COMPACT ARCHITECTURAL HEADER BAND */}
        <section className="relative bg-gisc-green-deep bg-grid-forest text-gisc-cream pt-32 pb-16 sm:pt-36 sm:pb-20 overflow-hidden">
          <div
            className="pointer-events-none absolute -top-20 right-0 w-96 h-96 rounded-full opacity-15 blur-3xl"
            style={{ background: "#E8B93A" }}
          />
          <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex items-center gap-2 text-xs text-gisc-cream/65 font-medium">
              <Link
                href="/independence-cup"
                className="hover:text-gisc-gold-bright"
              >
                Independence Cup
              </Link>
              <FiChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className="text-gisc-gold-bright">Registration</span>
            </div>

            <div className="mt-5 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-gisc-gold-bright">
                  01 / PLAYER REGISTRATION
                </p>
                <h1 className="mt-3 font-montserrat text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.02] tracking-tight text-gisc-cream">
                  Claim Your{" "}
                  <span className="font-playfair font-normal italic text-gisc-gold-bright">
                    Seat in Accra
                  </span>
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-gisc-gold/30 px-3.5 py-1.5 text-xs font-semibold text-gisc-cream">
                  <FiCalendar className="w-3.5 h-3.5 text-gisc-gold-bright" />
                  18–21st March, 2027
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-gisc-gold/30 px-3.5 py-1.5 text-xs font-semibold text-gisc-cream">
                  <FiMapPin className="w-3.5 h-3.5 text-gisc-gold-bright" />
                  Wan Shi Gardens, Accra
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gisc-gold-bright text-gisc-green-deep px-3.5 py-1.5 text-xs font-extrabold">
                  <IoTicketOutline className="w-3.5 h-3.5" />
                  Entry Fee · $200
                </span>
              </div>
            </div>
          </div>
          <div className="kente-ribbon h-1.5 w-full absolute bottom-0 left-0" />
        </section>

        {/* 12-COLUMN STICKY EDITORIAL BODY */}
        <main className="bg-gisc-cream bg-grid-cream py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* LEFT STICKY SUMMARY COLUMN */}
              <aside className="lg:col-span-5">
                <div className="lg:sticky lg:top-28 space-y-6">
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gisc-gold-muted">
                      Ghana @ 70 · Official Entry
                    </p>
                    <h2 className="mt-3 font-montserrat text-3xl sm:text-4xl font-extrabold leading-[1.06] text-gisc-green">
                      Tournament{" "}
                      <span className="font-playfair font-normal italic text-gisc-gold-muted">
                        Eligibility
                      </span>
                    </h2>
                    <div className="mt-5 h-px w-20 bg-gisc-gold" />
                    <p className="mt-4 text-sm text-gisc-ink/75 leading-relaxed">
                      All entries are jointly sanctioned by{" "}
                      <strong className="text-gisc-green">WESPA</strong> and{" "}
                      <strong className="text-gisc-green">PANASA</strong>. Complete
                      the 3-step registration form to claim your Official
                      Competitor Pass and receive the Wire Transfer &amp; Zelle
                      payment instructions.
                    </p>
                  </div>

                  {/* Quiet Editorial Summary Card */}
                  <div className="rounded-3xl bg-gisc-cream-card border border-gisc-green/12 p-6 shadow-[0_12px_32px_rgba(13,59,34,0.06)] space-y-5">
                    <div className="flex items-center justify-between pb-4 border-b border-gisc-green/10">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gisc-gold-muted">
                          Registration Fee
                        </p>
                        <p className="font-montserrat text-3xl font-extrabold text-gisc-green mt-0.5">
                          $200
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gisc-gold-muted">
                          Star Prize
                        </p>
                        <p className="font-montserrat text-2xl font-extrabold text-gisc-gold-muted mt-0.5">
                          $5,000
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gisc-green/70 mb-3">
                        Division Rating Bands
                      </p>
                      <div className="space-y-2.5">
                        {DIVISION_OPTIONS.map((opt) => (
                          <div
                            key={opt.slug}
                            className="flex items-center justify-between rounded-xl bg-gisc-cream border border-gisc-gold/30 px-3.5 py-2.5 text-xs"
                          >
                            <span className="font-montserrat font-bold text-gisc-green">
                              {opt.code} · {opt.value.split(" (")[0]}
                            </span>
                            <span className="font-mono font-bold text-gisc-gold-muted">
                              {opt.band}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-gisc-green/10 flex items-center justify-between text-xs">
                      <span className="text-gisc-ink/70">
                        Already registered?
                      </span>
                      <Link
                        href="/independence-cup/participants"
                        className="inline-flex items-center gap-1.5 font-montserrat font-bold text-gisc-green hover:text-gisc-gold-muted"
                      >
                        <FiUsers className="w-3.5 h-3.5" />
                        <span>View Participants</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </aside>

              {/* RIGHT MULTI-STEP WIZARD FORM / CONFIRMATION COLUMN */}
              <div className="lg:col-span-7">
                {registered ? (
                  <div className="rounded-3xl bg-gisc-cream-card border border-gisc-gold/45 p-7 sm:p-10 shadow-[0_18px_45px_rgba(13,59,34,0.09)]">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gisc-green text-gisc-gold-bright flex items-center justify-center shrink-0">
                        <FiCheck className="w-6 h-6 stroke-[3]" />
                      </div>
                      <div>
                        <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-gisc-gold-muted">
                          Registration Recorded
                        </p>
                        <h2 className="font-montserrat text-2xl sm:text-3xl font-extrabold text-gisc-green">
                          Welcome to Accra, {registered.fullName}
                        </h2>
                      </div>
                    </div>

                    {/* Embossed Official Competitor Pass */}
                    <div className="relative mt-7 rounded-3xl bg-gisc-green-deep text-gisc-cream border border-gisc-gold/50 p-6 sm:p-7 overflow-hidden shadow-xl">
                      <div className="kente-ribbon h-1.5 w-full absolute top-0 left-0" />
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-dashed border-gisc-gold/35">
                        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gisc-gold-bright">
                          <IoTicketOutline className="w-4 h-4" />
                          Official Competitor Pass
                        </span>
                        <span className="font-mono text-xs font-bold text-gisc-cream/85 bg-white/10 px-3 py-1 rounded-full">
                          {registered.passId}
                        </span>
                      </div>

                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-gisc-cream/60">
                            Competitor
                          </p>
                          <p className="font-montserrat font-bold text-base text-gisc-cream mt-0.5">
                            {registered.fullName}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-gisc-cream/60">
                            Division
                          </p>
                          <p className="font-montserrat font-bold text-base text-gisc-gold-bright mt-0.5">
                            {registered.division}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-gisc-cream/60">
                            Country / Rating
                          </p>
                          <p className="font-medium text-gisc-cream/90 mt-0.5">
                            {registered.country} ·{" "}
                            {registered.rating !== null
                              ? registered.rating
                              : "Unrated"}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-gisc-cream/60">
                            Entry Status ($200 USD)
                          </p>
                          <p className="inline-flex items-center gap-1.5 font-bold text-gisc-gold-bright mt-0.5">
                            <HiStar className="w-3.5 h-3.5" />
                            {registered.status} Payment
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setPaymentModalOpen(true)}
                        className="inline-flex items-center gap-2.5 rounded-full bg-gisc-gold-bright hover:bg-gisc-gold text-gisc-green-deep px-6 py-3 font-montserrat text-sm font-bold shadow-md"
                      >
                        <FiCreditCard className="w-4 h-4" />
                        <span>View Payment Instructions ($200)</span>
                      </button>

                      <Link
                        href="/independence-cup/participants"
                        className="inline-flex items-center gap-2.5 rounded-full bg-gisc-green hover:bg-gisc-green-soft text-gisc-cream px-6 py-3 font-montserrat text-sm font-bold group"
                      >
                        <span>View Participants Roster</span>
                        <FiArrowRight className="w-4 h-4 text-gisc-gold-bright transition-transform group-hover:translate-x-0.5" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => {
                          setRegistered(null);
                          setPaymentModalOpen(false);
                          setStep(1);
                          setTouched({});
                          setFullName("");
                          setEmail("");
                          setPhone("");
                          setClub("");
                          setRating("");
                          setWespaId("");
                          setNotes("");
                          setAgreed(false);
                        }}
                        className="rounded-full border border-gisc-green/25 hover:border-gisc-green text-gisc-green px-5 py-3 font-montserrat text-sm font-bold"
                      >
                        Register Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="rounded-3xl bg-gisc-cream-card border border-gisc-green/12 shadow-[0_14px_45px_rgba(13,59,34,0.07)] overflow-hidden"
                  >
                    {/* MULTI-STEP PROGRESS STEPPER HEADER */}
                    <div className="bg-gisc-cream border-b border-gisc-green/10 px-6 sm:px-9 py-6">
                      <div className="flex items-center justify-between gap-2">
                        {STEPS.map((s, idx) => {
                          const isCurrent = step === s.id;
                          const isCompleted = step > s.id;
                          return (
                            <React.Fragment key={s.id}>
                              <button
                                type="button"
                                onClick={() => {
                                  if (isCompleted) {
                                    setError("");
                                    setStep(s.id);
                                  }
                                }}
                                disabled={!isCompleted && !isCurrent}
                                className={`flex items-center gap-2.5 text-left ${
                                  isCompleted ? "cursor-pointer" : "cursor-default"
                                }`}
                              >
                                <span
                                  className={`w-9 h-9 rounded-full font-mono text-xs font-extrabold flex items-center justify-center shrink-0 border ${
                                    isCompleted
                                      ? "bg-gisc-green text-gisc-gold-bright border-gisc-green"
                                      : isCurrent
                                      ? "bg-gisc-gold-bright text-gisc-green-deep border-gisc-gold shadow-sm"
                                      : "bg-gisc-cream-card text-gisc-ink/45 border-gisc-green/15"
                                  }`}
                                >
                                  {isCompleted ? (
                                    <FiCheck className="w-4 h-4 stroke-[3]" />
                                  ) : (
                                    s.num
                                  )}
                                </span>
                                <div className="hidden sm:block">
                                  <p className="font-mono text-[10px] uppercase tracking-widest text-gisc-gold-muted">
                                    Step {s.id}
                                  </p>
                                  <p
                                    className={`font-montserrat text-xs font-bold ${
                                      isCurrent || isCompleted
                                        ? "text-gisc-green"
                                        : "text-gisc-ink/45"
                                    }`}
                                  >
                                    {s.label}
                                  </p>
                                </div>
                              </button>

                              {idx < STEPS.length - 1 && (
                                <div className="flex-1 h-0.5 rounded-full bg-gisc-green/12 overflow-hidden mx-1">
                                  <div
                                    className="h-full bg-gisc-green transition-all duration-300"
                                    style={{
                                      width: step > s.id ? "100%" : "0%",
                                    }}
                                  />
                                </div>
                              )}
                            </React.Fragment>
                          );
                        })}
                      </div>
                    </div>

                    {/* FORM STEP CONTENT */}
                    <div className="p-7 sm:p-10 space-y-6">
                      {error && (
                        <div className="rounded-2xl bg-gisc-red/10 border border-gisc-red/35 px-4 py-3 text-sm font-medium text-gisc-red">
                          {error}
                        </div>
                      )}

                      {/* STEP 1: PLAYER IDENTITY */}
                      {step === 1 && (
                        <div className="space-y-5">
                          <div>
                            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-gisc-gold-muted">
                              Step 1 of 3 · Player Identity
                            </p>
                            <h3 className="mt-1 font-montserrat text-xl sm:text-2xl font-extrabold text-gisc-green">
                              Tell us who is competing
                            </h3>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="sm:col-span-2">
                              <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                                Full Name *
                              </label>
                              <input
                                type="text"
                                required
                                value={fullName}
                                onChange={(e) => {
                                  setFullName(e.target.value);
                                  markTouched("fullName");
                                }}
                                onBlur={() => markTouched("fullName")}
                                placeholder="e.g. Kwame Boateng"
                                className={inputClass(
                                  touched.fullName && fieldErrors.fullName
                                )}
                              />
                              {touched.fullName && fieldErrors.fullName && (
                                <p className="mt-1 text-xs font-medium text-gisc-red">
                                  {fieldErrors.fullName}
                                </p>
                              )}
                            </div>

                            <div>
                              <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                                Email Address *
                              </label>
                              <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => {
                                  setEmail(e.target.value);
                                  markTouched("email");
                                }}
                                onBlur={() => markTouched("email")}
                                placeholder="player@email.com"
                                className={inputClass(
                                  touched.email && fieldErrors.email
                                )}
                              />
                              {touched.email && fieldErrors.email && (
                                <p className="mt-1 text-xs font-medium text-gisc-red">
                                  {fieldErrors.email}
                                </p>
                              )}
                            </div>

                            <div>
                              <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                                Phone / WhatsApp *
                              </label>
                              <input
                                type="tel"
                                required
                                value={phone}
                                onChange={(e) => {
                                  setPhone(e.target.value);
                                  markTouched("phone");
                                }}
                                onBlur={() => markTouched("phone")}
                                placeholder="+233 24 000 0000"
                                className={inputClass(
                                  touched.phone && fieldErrors.phone
                                )}
                              />
                              {touched.phone && fieldErrors.phone && (
                                <p className="mt-1 text-xs font-medium text-gisc-red">
                                  {fieldErrors.phone}
                                </p>
                              )}
                            </div>

                            <div className="sm:col-span-2">
                              <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                                Gender (Optional)
                              </label>
                              <select
                                value={gender}
                                onChange={(e) => setGender(e.target.value)}
                                className="w-full rounded-xl border border-gisc-green/20 bg-gisc-cream px-4 py-3 text-sm text-gisc-ink focus:outline-none focus:border-gisc-gold"
                              >
                                <option value="">Prefer not to say</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* STEP 2: FEDERATION & RATING */}
                      {step === 2 && (
                        <div className="space-y-5">
                          <div>
                            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-gisc-gold-muted">
                              Step 2 of 3 · Federation &amp; Rating
                            </p>
                            <h3 className="mt-1 font-montserrat text-xl sm:text-2xl font-extrabold text-gisc-green">
                              Rating &amp; Association Details
                            </h3>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                                Country / Federation *
                              </label>
                              <input
                                type="text"
                                required
                                value={country}
                                onChange={(e) => {
                                  setCountry(e.target.value);
                                  markTouched("country");
                                }}
                                onBlur={() => markTouched("country")}
                                placeholder="Ghana"
                                className={inputClass(
                                  touched.country && fieldErrors.country
                                )}
                              />
                              {touched.country && fieldErrors.country && (
                                <p className="mt-1 text-xs font-medium text-gisc-red">
                                  {fieldErrors.country}
                                </p>
                              )}
                            </div>

                            <div>
                              <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                                Scrabble Club (Optional)
                              </label>
                              <input
                                type="text"
                                value={club}
                                onChange={(e) => setClub(e.target.value)}
                                placeholder="e.g. Accra Scrabble Club"
                                className="w-full rounded-xl border border-gisc-green/20 bg-gisc-cream px-4 py-3 text-sm text-gisc-ink focus:outline-none focus:border-gisc-gold"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                                WESPA / PANASA Rating *
                              </label>
                              <input
                                type="text"
                                required
                                inputMode="numeric"
                                value={rating}
                                onChange={(e) => {
                                  handleRatingChange(e.target.value);
                                  markTouched("rating");
                                }}
                                onBlur={() => markTouched("rating")}
                                placeholder="e.g. 1840 (enter 0 if unrated)"
                                className={inputClass(
                                  touched.rating && fieldErrors.rating
                                )}
                              />
                              {touched.rating && fieldErrors.rating ? (
                                <p className="mt-1 text-xs font-medium text-gisc-red">
                                  {fieldErrors.rating}
                                </p>
                              ) : suggestedDivision ? (
                                <p className="mt-1.5 text-[11px] font-semibold text-gisc-green flex items-center gap-1">
                                  <FiCheckCircle className="w-3.5 h-3.5 text-gisc-gold-muted" />
                                  Matched to {suggestedDivision}
                                </p>
                              ) : null}
                            </div>

                            <div>
                              <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                                WESPA / PANASA ID (Optional)
                              </label>
                              <input
                                type="text"
                                value={wespaId}
                                onChange={(e) => setWespaId(e.target.value)}
                                placeholder="Optional player ID"
                                className="w-full rounded-xl border border-gisc-green/20 bg-gisc-cream px-4 py-3 text-sm text-gisc-ink focus:outline-none focus:border-gisc-gold"
                              />
                            </div>

                            <div className="sm:col-span-2">
                              <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                                Travel / Notes (Optional)
                              </label>
                              <input
                                type="text"
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                placeholder="Accommodation or arrival note"
                                className="w-full rounded-xl border border-gisc-green/20 bg-gisc-cream px-4 py-3 text-sm text-gisc-ink focus:outline-none focus:border-gisc-gold"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* STEP 3: DIVISION & REVIEW */}
                      {step === 3 && (
                        <div className="space-y-5">
                          <div>
                            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-gisc-gold-muted">
                              Step 3 of 3 · Division &amp; Final Review
                            </p>
                            <h3 className="mt-1 font-montserrat text-xl sm:text-2xl font-extrabold text-gisc-green">
                              Confirm Your Division &amp; Submit
                            </h3>
                          </div>

                          {isDivisionLocked && (
                            <div className="rounded-2xl bg-gisc-gold-bright/15 border border-gisc-gold/50 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-gisc-green-deep">
                              <div className="flex items-start gap-2.5 flex-1 min-w-[200px]">
                                <FiLock className="w-4 h-4 text-gisc-green shrink-0 mt-0.5" />
                                <p className="leading-relaxed">
                                  Your rating of{" "}
                                  <strong className="font-mono">{rating.trim()}</strong>{" "}
                                  places you in{" "}
                                  <strong>{suggestedDivision}</strong>. To select
                                  another division, change your rating number in
                                  Step 2.
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setDivisionLockNotice("");
                                  setStep(2);
                                }}
                                className="rounded-full bg-gisc-green hover:bg-gisc-green-soft text-white px-3.5 py-1.5 font-montserrat text-[11px] font-bold shrink-0"
                              >
                                Change Rating
                              </button>
                            </div>
                          )}

                          {divisionLockNotice && (
                            <div className="rounded-xl bg-gisc-red/10 border border-gisc-red/30 px-4 py-2.5 text-xs font-semibold text-gisc-red">
                              {divisionLockNotice}
                            </div>
                          )}

                          <div className="space-y-3">
                            {DIVISION_OPTIONS.map((opt) => {
                              const active = division === opt.value;
                              const blocked =
                                isDivisionLocked &&
                                opt.value !== suggestedDivision;

                              return (
                                <label
                                  key={opt.slug}
                                  onClick={(e) => {
                                    if (blocked) {
                                      e.preventDefault();
                                      setDivisionLockNotice(
                                        `You cannot select ${opt.value} with a rating of ${rating.trim()}. Please go back to Step 2 and change your rating number to select this division.`
                                      );
                                    }
                                  }}
                                  className={`flex items-start justify-between gap-4 rounded-2xl border p-4 transition-all ${
                                    blocked
                                      ? "bg-gisc-cream/50 text-gisc-ink/45 border-gisc-green/10 opacity-60 cursor-not-allowed"
                                      : active
                                      ? "bg-gisc-green text-gisc-cream border-gisc-gold shadow-md cursor-pointer"
                                      : "bg-gisc-cream text-gisc-ink border-gisc-green/15 hover:border-gisc-gold/60 cursor-pointer"
                                  }`}
                                >
                                  <div className="flex items-start gap-3">
                                    <input
                                      type="radio"
                                      name="division"
                                      value={opt.value}
                                      checked={active}
                                      disabled={blocked}
                                      onChange={() => {
                                        if (!blocked) {
                                          setDivisionLockNotice("");
                                          setDivision(opt.value);
                                        }
                                      }}
                                      className="mt-1 accent-[#D4A024]"
                                    />
                                    <div>
                                      <span className="font-montserrat font-extrabold text-sm sm:text-base">
                                        {opt.value}
                                      </span>
                                      <p
                                        className={`text-xs mt-1 ${
                                          blocked
                                            ? "text-gisc-ink/50"
                                            : active
                                            ? "text-gisc-cream/80"
                                            : "text-gisc-ink/70"
                                        }`}
                                      >
                                        {blocked
                                          ? "Locked — change your rating in Step 2 to select this division."
                                          : opt.desc}
                                      </p>
                                    </div>
                                  </div>
                                  <span
                                    className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                                      blocked
                                        ? "bg-black/5 text-black/45"
                                        : active
                                        ? "bg-gisc-gold-bright text-gisc-green-deep"
                                        : "bg-gisc-green/10 text-gisc-green"
                                    }`}
                                  >
                                    {blocked && <FiLock className="w-3 h-3" />}
                                    <span>{opt.code}</span>
                                  </span>
                                </label>
                              );
                            })}
                          </div>

                          {/* Compact Live Summary Review */}
                          <div className="rounded-2xl bg-gisc-cream border border-gisc-gold/35 p-4 text-xs grid grid-cols-2 gap-3">
                            <div>
                              <span className="text-gisc-ink/55 uppercase tracking-wider text-[10px] font-bold">
                                Player
                              </span>
                              <p className="font-montserrat font-bold text-gisc-green mt-0.5">
                                {fullName}
                              </p>
                            </div>
                            <div>
                              <span className="text-gisc-ink/55 uppercase tracking-wider text-[10px] font-bold">
                                Country / Rating
                              </span>
                              <p className="font-semibold text-gisc-ink mt-0.5">
                                {country} · {rating ? rating : "Unrated"}
                              </p>
                            </div>
                            <div>
                              <span className="text-gisc-ink/55 uppercase tracking-wider text-[10px] font-bold">
                                Contact
                              </span>
                              <p className="text-gisc-ink/80 mt-0.5 truncate">
                                {email}
                              </p>
                            </div>
                            <div>
                              <span className="text-gisc-ink/55 uppercase tracking-wider text-[10px] font-bold">
                                Entry Fee
                              </span>
                              <p className="font-montserrat font-extrabold text-gisc-green mt-0.5">
                                $200 USD (WESPA/PANASA)
                              </p>
                            </div>
                          </div>

                          {/* Consent Checkbox */}
                          <div>
                            <label
                              className={`flex items-start gap-3 rounded-2xl bg-gisc-cream border p-4 cursor-pointer text-xs text-gisc-ink/80 leading-relaxed ${
                                touched.agreed && fieldErrors.agreed
                                  ? "border-gisc-red"
                                  : "border-gisc-gold/30"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={agreed}
                                onChange={(e) => {
                                  setAgreed(e.target.checked);
                                  markTouched("agreed");
                                }}
                                className="mt-0.5 accent-[#0D3B22]"
                              />
                              <span>
                                I confirm that my rating information is accurate
                                and agree to abide by WESPA, PANASA, and SCAG
                                tournament regulations for the Ghana
                                Independence Scrabble Cup 2027 ($200 USD entry
                                fee).
                              </span>
                            </label>
                            {touched.agreed && fieldErrors.agreed && (
                              <p className="mt-1.5 text-xs font-medium text-gisc-red">
                                {fieldErrors.agreed}
                              </p>
                            )}
                          </div>
                        </div>
                      )}

                      {/* STEP NAVIGATION FOOTER (Controls Disabled Until Required Fields Are Valid) */}
                      <div className="pt-5 border-t border-gisc-green/12 flex flex-wrap items-center justify-between gap-3">
                        {step > 1 ? (
                          <button
                            type="button"
                            onClick={handlePrevStep}
                            className="inline-flex items-center gap-2 rounded-full border border-gisc-green/25 hover:border-gisc-green text-gisc-green px-5 py-2.5 font-montserrat text-xs sm:text-sm font-bold"
                          >
                            <FiArrowLeft className="w-4 h-4" />
                            <span>Back</span>
                          </button>
                        ) : (
                          <div className="flex items-center gap-2 text-xs text-gisc-ink/65">
                            <FiShield className="w-4 h-4 text-gisc-green shrink-0" />
                            <span>Step {step} of 3</span>
                          </div>
                        )}

                        {step < 3 ? (
                          <div
                            onClick={() => {
                              const valid =
                                step === 1 ? isStep1Valid : isStep2Valid;
                              if (!valid) revealStepErrors(step);
                            }}
                          >
                            <button
                              type="button"
                              onClick={handleNextStep}
                              disabled={
                                step === 1 ? !isStep1Valid : !isStep2Valid
                              }
                              className="inline-flex items-center gap-3 rounded-full bg-gisc-green hover:bg-gisc-green-soft disabled:opacity-45 disabled:cursor-not-allowed text-gisc-cream pl-6 pr-2 py-2 font-montserrat text-sm font-bold shadow-md group"
                            >
                              <span>
                                {step === 1
                                  ? "Continue to Rating"
                                  : "Continue to Division"}
                              </span>
                              <span className="w-8 h-8 rounded-full bg-gisc-gold-bright text-gisc-green-deep flex items-center justify-center">
                                <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                              </span>
                            </button>
                          </div>
                        ) : (
                          <div
                            onClick={() => {
                              if (!isStep3Valid) revealStepErrors(3);
                            }}
                          >
                            <button
                              type="submit"
                              disabled={!isStep3Valid || submitting}
                              className="inline-flex items-center justify-center gap-3 rounded-full bg-gisc-green hover:bg-gisc-green-soft disabled:opacity-45 disabled:cursor-not-allowed text-gisc-cream pl-7 pr-2.5 py-2.5 font-montserrat text-sm font-bold shadow-lg group"
                            >
                              <span>
                                {submitting
                                  ? "Submitting Entry..."
                                  : "Complete Registration"}
                              </span>
                              <span className="w-8 h-8 rounded-full bg-gisc-gold-bright text-gisc-green-deep flex items-center justify-center">
                                <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                              </span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </main>

        <PortalFooter />
      </div>

      {/* POST-REGISTRATION PAYMENT INSTRUCTIONS MODAL */}
      <PaymentInstructionsModal
        isOpen={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        participant={registered}
      />
    </>
  );
}

IndependenceCupRegisterPage.standaloneLayout = true;
