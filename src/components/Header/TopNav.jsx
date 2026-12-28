import Link from "next/link";
import { FiArrowRight, FiMail, FiPhone } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

function TopNav() {
  return (
    <div className="hidden lg:block bg-black text-white/80 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-2 flex items-center justify-between text-xs">
        {/* Left: Contact details */}
        <div className="flex items-center gap-6">
          <a
            href="tel:+233267771857"
            className="inline-flex items-center gap-2 hover:text-siteyellow"
          >
            <FiPhone className="w-3.5 h-3.5 text-siteyellow" />
            <span>+233 267 771 857</span>
          </a>
          <span className="h-3.5 w-px bg-white/15" />
          <a
            href="mailto:info@scrabbleghana.com"
            className="inline-flex items-center gap-2 hover:text-siteyellow"
          >
            <FiMail className="w-3.5 h-3.5 text-siteyellow" />
            <span>info@scrabbleghana.com</span>
          </a>
        </div>

        {/* Center/Right: Featured Tournament Pill + Socials */}
        <div className="flex items-center gap-6">
          <Link
            href="/independence-cup"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-siteyellow hover:text-black border border-white/15 px-3 py-1 text-[11px] font-semibold text-white group"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-siteyellow group-hover:bg-black animate-pulse" />
            <span>Ghana Independence Cup 2027</span>
            <FiArrowRight className="w-3 h-3 text-siteyellow group-hover:text-black transition-transform group-hover:translate-x-0.5" />
          </Link>

          <div className="flex items-center gap-3.5 text-white/75">
            <a
              href="#"
              aria-label="SCAG Facebook"
              className="hover:text-siteyellow"
            >
              <FaFacebookF className="w-3.5 h-3.5" />
            </a>
            <a
              href="#"
              aria-label="SCAG Instagram"
              className="hover:text-siteyellow"
            >
              <FaInstagram className="w-3.5 h-3.5" />
            </a>
            <a
              href="#"
              aria-label="SCAG Twitter"
              className="hover:text-siteyellow"
            >
              <FaTwitter className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopNav;
