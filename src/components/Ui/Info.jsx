import { useState } from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from "react-icons/fi";
import {
  FaFacebookF,
  FaInstagram,
  FaTelegramPlane,
  FaTwitter,
} from "react-icons/fa";
import { HiStar } from "react-icons/hi2";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const TOPICS = [
  "General Inquiry",
  "Ghana Independence Cup 2027",
  "School / Youth Club Program",
  "Ratings & Membership",
  "Sponsorship & Media",
];

const SOCIALS = [
  { label: "Facebook", href: "#", Icon: FaFacebookF },
  { label: "Telegram", href: "#", Icon: FaTelegramPlane },
  { label: "Instagram", href: "#", Icon: FaInstagram },
  { label: "Twitter", href: "#", Icon: FaTwitter },
];

function Info() {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const markTouched = (field) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const fieldErrors = {
    fullname:
      fullname.trim().length < 2
        ? "Please enter your full name (at least 2 characters)."
        : "",
    email: !EMAIL_REGEX.test(email.trim())
      ? "Please enter a valid email address."
      : "",
    message:
      message.trim().length < 10
        ? "Please write at least 10 characters so we can assist you."
        : "",
  };

  const isValid =
    !fieldErrors.fullname && !fieldErrors.email && !fieldErrors.message;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ fullname: true, email: true, message: true });
    if (!isValid) return;

    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullname: fullname.trim(),
          email: email.trim(),
          subject,
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not send message.");
      }
      setSubmitted(true);
      setFullname("");
      setEmail("");
      setMessage("");
      setTouched({});
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (hasErr) =>
    `w-full rounded-xl border bg-gisc-cream px-4 py-3 text-sm text-gisc-ink focus:outline-none ${
      hasErr
        ? "border-gisc-red focus:border-gisc-red"
        : "border-gisc-green/20 focus:border-gisc-gold"
    }`;

  return (
    <div className="bg-gisc-cream bg-grid-cream pb-24">
      {/* Dark Architectural Header Band */}
      <section className="relative bg-black bg-grid-forest text-white py-16 sm:py-20 px-5 sm:px-8 overflow-hidden">
        <div
          className="pointer-events-none absolute -top-20 right-0 w-96 h-96 rounded-full opacity-[0.09] blur-3xl"
          style={{ background: "#FFD100" }}
        />
        <div className="relative max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-siteyellow/35 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-siteyellow">
            <HiStar className="w-3.5 h-3.5" />
            <span>SCAG Secretariat · Accra, Ghana</span>
          </div>
          <h1 className="mt-4 font-montserrat text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Contact{" "}
            <span className="font-playfair font-normal italic text-siteyellow">
              SCAG
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-white/75 leading-relaxed">
            Questions about membership, school Scrabble clubs, national ratings,
            sponsorships, or the Ghana Independence Scrabble Cup 2027? Reach out
            to our secretariat directly.
          </p>
        </div>
        <div className="kente-ribbon h-1.5 w-full absolute bottom-0 left-0" />
      </section>

      {/* Main 12-Column Contact Body */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: Official Contact Cards + Tournament Shortcut */}
          <aside className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-white border border-black/10 p-6 sm:p-7 shadow-[0_12px_35px_rgba(0,0,0,0.05)] space-y-5">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-gisc-gold-muted">
                  Direct Channels
                </p>
                <h2 className="mt-1 font-montserrat text-2xl font-extrabold text-gisc-green">
                  Get in Touch
                </h2>
              </div>

              <div className="space-y-4">
                <a
                  href="tel:+233267771857"
                  className="flex items-start gap-3.5 rounded-2xl bg-gisc-cream border border-gisc-gold/30 hover:border-gisc-gold p-4 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gisc-green text-siteyellow flex items-center justify-center shrink-0">
                    <FiPhone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-gisc-gold-muted">
                      Phone / Secretariat
                    </p>
                    <p className="mt-0.5 font-montserrat text-sm font-bold text-gisc-green group-hover:text-black">
                      +233 267 771 857
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:info@scrabbleghana.com"
                  className="flex items-start gap-3.5 rounded-2xl bg-gisc-cream border border-gisc-gold/30 hover:border-gisc-gold p-4 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gisc-green text-siteyellow flex items-center justify-center shrink-0">
                    <FiMail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-gisc-gold-muted">
                      Email
                    </p>
                    <p className="mt-0.5 font-montserrat text-sm font-bold text-gisc-green group-hover:text-black break-all">
                      info@scrabbleghana.com
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-2xl bg-gisc-cream border border-gisc-gold/30 p-4">
                  <div className="w-10 h-10 rounded-xl bg-gisc-green text-siteyellow flex items-center justify-center shrink-0">
                    <FiMapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-gisc-gold-muted">
                      SCAG Secretariat
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm font-semibold text-gisc-green leading-snug">
                      Media Center, Accra Sport Stadium, Accra, Ghana.
                    </p>
                    <p className="mt-1 text-[11px] text-black/60 leading-snug">
                      11 Pike Street, East Airport, Tseaddo Roundabout, Greater
                      Accra Region
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Icons */}
              <div className="pt-4 border-t border-black/10 flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-black/50">
                  Follow SCAG
                </span>
                <div className="flex items-center gap-2">
                  {SOCIALS.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={`SCAG ${label}`}
                      className="w-9 h-9 rounded-full bg-gisc-green hover:bg-siteyellow text-white hover:text-black flex items-center justify-center transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Tournament Registration Card */}
            <div className="rounded-3xl bg-gisc-green-deep text-white border border-gisc-gold/40 p-6 shadow-lg">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-siteyellow">
                Ghana @ 70 Championship
              </p>
              <h3 className="mt-1.5 font-montserrat text-lg font-extrabold">
                Registering for Independence Cup 2027?
              </h3>
              <p className="mt-1.5 text-xs text-white/75 leading-relaxed">
                Complete your player entry directly on the tournament portal to
                receive your Pass ID and wire/Zelle payment instructions.
              </p>
              <Link
                href="/independence-cup/register"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-siteyellow hover:bg-white text-black px-5 py-2 font-montserrat text-xs font-bold group"
              >
                <span>Go to Registration</span>
                <FiArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </aside>

          {/* RIGHT COLUMN: Modern Validated Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-black/10 p-7 sm:p-10 shadow-[0_14px_45px_rgba(0,0,0,0.06)]">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gisc-green text-siteyellow flex items-center justify-center shadow-md">
                    <FiCheck className="w-8 h-8 stroke-[3]" />
                  </div>
                  <p className="mt-5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-gisc-gold-muted">
                    Message Received
                  </p>
                  <h2 className="mt-2 font-montserrat text-2xl sm:text-3xl font-extrabold text-gisc-green">
                    Thank You for Reaching Out!
                  </h2>
                  <p className="mt-3 max-w-md mx-auto text-sm text-black/70 leading-relaxed">
                    Your message has been delivered to the Scrabble Association
                    of Ghana (SCAG) secretariat. We will get back to you
                    shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-black hover:bg-siteyellow text-white hover:text-black px-6 py-3 font-montserrat text-xs sm:text-sm font-bold"
                  >
                    <span>Send Another Message</span>
                    <FiArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-gisc-gold-muted">
                      Send a Message
                    </p>
                    <h2 className="mt-1 font-montserrat text-2xl sm:text-3xl font-extrabold text-gisc-green">
                      Write to the Secretariat
                    </h2>
                  </div>

                  {error && (
                    <div className="rounded-2xl bg-gisc-red/10 border border-gisc-red/30 px-4 py-3 text-xs sm:text-sm font-semibold text-gisc-red">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullname}
                        onChange={(e) => setFullname(e.target.value)}
                        onBlur={() => markTouched("fullname")}
                        placeholder="e.g. Ama Mensah"
                        className={inputClass(
                          touched.fullname && fieldErrors.fullname
                        )}
                      />
                      {touched.fullname && fieldErrors.fullname && (
                        <p className="mt-1 text-xs font-medium text-gisc-red">
                          {fieldErrors.fullname}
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
                        onChange={(e) => setEmail(e.target.value)}
                        onBlur={() => markTouched("email")}
                        placeholder="you@email.com"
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
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                      Topic
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-xl border border-gisc-green/20 bg-gisc-cream px-4 py-3 text-sm text-gisc-ink focus:outline-none focus:border-gisc-gold"
                    >
                      {TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gisc-green mb-1.5">
                      Message *
                    </label>
                    <textarea
                      rows={6}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onBlur={() => markTouched("message")}
                      placeholder="Tell us how the SCAG secretariat can help..."
                      className={inputClass(
                        touched.message && fieldErrors.message
                      )}
                    />
                    {touched.message && fieldErrors.message && (
                      <p className="mt-1 text-xs font-medium text-gisc-red">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-black/55">
                      We typically respond within 24–48 hours.
                    </span>
                    <button
                      type="submit"
                      disabled={!isValid || submitting}
                      className="inline-flex items-center gap-3 rounded-full bg-black hover:bg-gisc-green disabled:opacity-45 disabled:cursor-not-allowed text-white pl-6 pr-2 py-2 font-montserrat text-sm font-bold shadow-md group"
                    >
                      <span>{submitting ? "Sending..." : "Send Message"}</span>
                      <span className="w-8 h-8 rounded-full bg-siteyellow text-black flex items-center justify-center">
                        <FiSend className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Framed Accra Interactive Map */}
        <div className="mt-14 rounded-[2rem] overflow-hidden border border-gisc-gold/40 shadow-xl bg-white">
          <div className="px-6 py-4 bg-gisc-green-deep text-white flex flex-wrap items-center justify-between gap-2">
            <span className="font-montserrat text-sm font-bold flex items-center gap-2">
              <FiMapPin className="w-4 h-4 text-siteyellow" />
              Accra, Ghana — SCAG Secretariat Location
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-siteyellow">
              Media Center · Accra Sport Stadium
            </span>
          </div>
          <iframe
            title="SCAG Secretariat Location Map — Accra, Ghana"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127066.7223842064!2d-0.24977056420423463!3d5.591375401345774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9084b2b7a773%3A0xbed14ed8650e2dd3!2sAccra%2C%20Ghana!5e0!3m2!1sen!2sng!4v1672720928123!5m2!1sen!2sng"
            width="100%"
            height="420"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}

export default Info;
