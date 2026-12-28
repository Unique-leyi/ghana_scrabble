import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { HiStar } from "react-icons/hi2";

const AFFILIATIONS = [
  "National Sports Authority",
  "Ghana Olympic Committee (GOC)",
  "WESPA & PANASA Member",
];

const SCAG_TILES = [
  { letter: "S", pts: 1 },
  { letter: "C", pts: 3 },
  { letter: "A", pts: 1 },
  { letter: "G", pts: 2 },
];

function About() {
  return (
    <section className="bg-gisc-cream bg-grid-cream py-20 lg:py-28 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Editorial Copy & Credentials */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-gisc-green/10 border border-gisc-gold/40 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gisc-green">
              <HiStar className="w-3.5 h-3.5 text-gisc-gold-muted" />
              <span>About SCAG · Established 1988</span>
            </div>

            <h2 className="mt-5 font-montserrat text-3xl sm:text-4xl lg:text-5xl font-extrabold text-black leading-[1.06] tracking-tight">
              Scrabble,{" "}
              <span className="font-playfair font-normal italic text-gisc-gold-muted">
                A Mental Sport
              </span>
            </h2>

            <div className="mt-5 h-px w-20 bg-gisc-gold" />

            <p className="mt-6 text-sm sm:text-base text-black/75 leading-[1.82]">
              The <strong>Scrabble Association of Ghana (SCAG)</strong> is a
              recognized and affiliated sporting discipline under the National
              Sports Authority and the Ministry of Youth and Sports, playing a
              pivotal role within the Ghana Olympic Committee (GOC).
            </p>

            <p className="mt-4 text-sm sm:text-base text-black/75 leading-[1.82]">
              As the sole recognized association mandated to organize, develop,
              and promote Scrabble in Ghana, SCAG is a proud member of the{" "}
              <strong>
                World English-Language Scrabble Players Association (WESPA)
              </strong>{" "}
              and the{" "}
              <strong>Pan-African Scrabble Association (PANASA)</strong>.
            </p>

            {/* Affiliation Checkmarks */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {AFFILIATIONS.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white border border-black/10 px-3.5 py-1.5 text-xs font-semibold text-gisc-green shadow-sm"
                >
                  <FiCheckCircle className="w-3.5 h-3.5 text-gisc-gold-muted shrink-0" />
                  <span>{item}</span>
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-3 rounded-full bg-black hover:bg-siteyellow text-white hover:text-black pl-6 pr-2 py-2 font-montserrat text-sm font-bold shadow-md group"
              >
                <span>Learn More</span>
                <span className="w-8 h-8 rounded-full bg-siteyellow group-hover:bg-black text-black group-hover:text-siteyellow flex items-center justify-center">
                  <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>

              <Link
                href="/about#team"
                className="font-montserrat text-xs sm:text-sm font-bold text-gisc-green hover:text-gisc-gold-muted underline underline-offset-4"
              >
                Meet the Leadership →
              </Link>
            </div>
          </div>

          {/* Right: Sculpted Editorial Image Frame */}
          <div className="lg:col-span-6">
            <div className="relative">
              {/* Main Sculpted Photo Card */}
              <div className="relative rounded-[2.25rem] overflow-hidden border-2 border-gisc-gold/55 shadow-[0_26px_65px_rgba(13,59,34,0.18)] bg-black aspect-[4/3] sm:aspect-[5/4]">
                <Image
                  src={require("../../assets/images/scrabble_1.png")}
                  alt="SCAG Scrabble Board"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

                {/* Top-Right Tactile SCAG Scrabble Tiles */}
                <div className="absolute top-4 right-4 flex items-center gap-1 z-10">
                  {SCAG_TILES.map((t) => (
                    <span
                      key={t.letter}
                      className="relative w-8 h-8 rounded-lg bg-gisc-cream/95 text-gisc-green-deep border border-gisc-gold/80 shadow-md flex items-center justify-center font-montserrat font-extrabold text-xs leading-none"
                    >
                      {t.letter}
                      <span className="absolute bottom-0.5 right-0.5 text-[7px] font-bold text-gisc-green/75 leading-none">
                        {t.pts}
                      </span>
                    </span>
                  ))}
                </div>

                {/* Bottom-Left Floating Heritage Badge */}
                <div className="absolute inset-x-4 sm:inset-x-6 bottom-4 sm:bottom-6 rounded-2xl bg-gisc-green-deep/90 backdrop-blur-md border border-gisc-gold/40 p-4 sm:p-5 text-white flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-siteyellow">
                      Official Mandate · Ghana
                    </p>
                    <p className="mt-1 font-montserrat font-extrabold text-sm sm:text-base text-white">
                      Developing Champions Since 1988
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-montserrat text-2xl sm:text-3xl font-extrabold text-siteyellow leading-none">
                      35+
                    </p>
                    <p className="font-mono text-[9px] uppercase tracking-widest text-white/65 mt-0.5">
                      Years
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
