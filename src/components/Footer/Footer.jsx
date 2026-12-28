import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FiArrowRight,
  FiArrowUp,
  FiArrowUpRight,
  FiCheck,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import {
  FaFacebookF,
  FaInstagram,
  FaTelegramPlane,
  FaTwitter,
} from "react-icons/fa";
import { HiStar } from "react-icons/hi2";

const NAV_LINKS = [
  { path: "/", display: "Home" },
  { path: "/about", display: "About SCAG" },
  { path: "/ratings", display: "Ratings" },
  { path: "/news", display: "Newsroom" },
  { path: "/gallery", display: "Gallery" },
  { path: "/resources", display: "Resources" },
  { path: "/contact", display: "Contact Us" },
  { path: "/independence-cup", display: "Independence Cup" },
];

const SOCIALS = [
  { label: "Facebook", href: "#", Icon: FaFacebookF },
  { label: "Telegram", href: "#", Icon: FaTelegramPlane },
  { label: "Instagram", href: "#", Icon: FaInstagram },
  { label: "Twitter", href: "#", Icon: FaTwitter },
];

function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-black bg-grid-forest text-white overflow-hidden">
      {/* Subtle Top Kente Ribbon */}
      <div className="kente-ribbon h-1.5 w-full" />

      {/* Subtle Ambient Gold Glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full opacity-[0.08] blur-3xl"
        style={{ background: "#FFD100" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        {/* Featured Championship Callout Banner */}
        <div className="rounded-[2rem] bg-gisc-green-deep border border-gisc-gold/35 p-6 sm:p-8 lg:p-10 mb-16 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-gisc-gold/40 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-gisc-gold-bright">
              <HiStar className="w-3.5 h-3.5" />
              <span>Upcoming Flagship · Ghana @ 70</span>
            </div>
            <h3 className="mt-3 font-montserrat text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Ghana Independence Scrabble Cup{" "}
              <span className="font-playfair font-normal italic text-gisc-gold-bright">
                2027
              </span>
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-white/75">
              18–21st March, 2027 · Wan Shi Gardens, Accra · $5,000 Star Prize ·
              WESPA &amp; PANASA Rated
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/independence-cup/register"
              className="inline-flex items-center gap-3 rounded-full bg-siteyellow hover:bg-white text-black pl-6 pr-2 py-2 font-montserrat text-xs sm:text-sm font-bold shadow-lg group"
            >
              <span>Register ($200)</span>
              <span className="w-8 h-8 rounded-full bg-black text-siteyellow flex items-center justify-center">
                <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>

            <Link
              href="/independence-cup"
              className="inline-flex items-center gap-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-2.5 font-montserrat text-xs sm:text-sm font-semibold group"
            >
              <span>Tournament Portal</span>
              <FiArrowUpRight className="w-4 h-4 text-siteyellow transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Main 12-Column Footer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Col 1: Brand, Contact & Legal (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <div className="w-14 h-14 rounded-full overflow-hidden bg-white/10 ring-1 ring-siteyellow/50 p-1 relative shrink-0">
                <Image
                  src={require("../../assets/images/ghana_logo.png")}
                  alt="SCAG Logo"
                  width={100}
                  height={100}
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div>
                <h4 className="font-montserrat text-base sm:text-lg font-extrabold uppercase tracking-wide text-white group-hover:text-siteyellow transition-colors">
                  Ghana Scrabble Association
                </h4>
                <p className="text-xs text-white/60">
                  Official WESPA &amp; PANASA Member Federation
                </p>
              </div>
            </Link>

            {/* Contact Rows */}
            <div className="space-y-3 text-xs sm:text-sm text-white/80">
              <a
                href="tel:+233267771857"
                className="flex items-center gap-3 hover:text-siteyellow transition-colors"
              >
                <span className="w-8 h-8 rounded-xl bg-siteyellow/15 text-siteyellow flex items-center justify-center shrink-0">
                  <FiPhone className="w-3.5 h-3.5" />
                </span>
                <span>+233 267 771 857</span>
              </a>

              <a
                href="mailto:info@scrabbleghana.com"
                className="flex items-center gap-3 hover:text-siteyellow transition-colors"
              >
                <span className="w-8 h-8 rounded-xl bg-siteyellow/15 text-siteyellow flex items-center justify-center shrink-0">
                  <FiMail className="w-3.5 h-3.5" />
                </span>
                <span>info@scrabbleghana.com</span>
              </a>

              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-xl bg-siteyellow/15 text-siteyellow flex items-center justify-center shrink-0 mt-0.5">
                  <FiMapPin className="w-3.5 h-3.5" />
                </span>
                <span className="leading-relaxed">
                  Media Center, Accra Sport Stadium, Accra, Ghana.
                </span>
              </div>
            </div>

            {/* Trademark Notice */}
            <p className="text-[11px] leading-relaxed text-white/45 pt-2">
              SCRABBLE® is a registered trademark. All intellectual property
              rights in and to the game are owned in the US by Hasbro Inc, in
              Canada by Hasbro Canada Inc and throughout the rest of the world
              by JW Spear &amp; Sons Ltd of Maidenhead, SL6 4UB, England, a
              subsidiary of Mattel Inc. Mattel and Spear are not affiliated with
              Hasbro or Hasbro Canada.
            </p>
          </div>

          {/* Col 2: Quick Navigation (3 cols) */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-siteyellow mb-5">
              Quick Links
            </p>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/75 hover:text-siteyellow transition-colors"
                  >
                    <span>{item.display}</span>
                    <FiArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Modern Newsletter Card + Socials (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-6">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-siteyellow">
                Stay Informed
              </p>
              <h5 className="mt-2 font-montserrat text-xl font-extrabold text-white">
                Get Latest Updates
              </h5>
              <p className="mt-1.5 text-xs text-white/65 leading-relaxed">
                Receive national rating updates, tournament calendars, and
                official SCAG announcements.
              </p>

              {subscribed ? (
                <div className="mt-5 rounded-2xl bg-gisc-green border border-gisc-gold/40 px-4 py-3 text-xs font-semibold text-white flex items-center gap-2">
                  <FiCheck className="w-4 h-4 text-siteyellow shrink-0" />
                  <span>Subscribed! You&apos;re on the SCAG updates list.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-5 space-y-2.5">
                  <input
                    name="newsletter"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full rounded-full bg-white/10 border border-white/15 focus:border-siteyellow px-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-white/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-siteyellow hover:bg-white text-black pl-6 pr-2 py-2 font-montserrat text-xs sm:text-sm font-bold group"
                  >
                    <span>Subscribe to Newsletter</span>
                    <span className="w-7 h-7 rounded-full bg-black text-siteyellow flex items-center justify-center">
                      <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </button>
                </form>
              )}
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                Follow SCAG
              </span>
              <div className="flex items-center gap-2">
                {SOCIALS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={`SCAG ${label}`}
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-siteyellow text-white hover:text-black border border-white/15 hover:border-siteyellow flex items-center justify-center transition-all"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p className="text-center sm:text-left">
            &copy; {year} Scrabble Association of Ghana (SCAG). All rights
            reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
              WESPA · PANASA · GOC
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-siteyellow text-white hover:text-black px-3.5 py-1.5 font-montserrat text-[11px] font-bold transition-colors"
            >
              <span>Top</span>
              <FiArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
