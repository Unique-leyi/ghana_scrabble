import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiAward, FiUsers } from "react-icons/fi";

const PATRONS = [
  { name: "Arch. S. M. Quartey", org: "Atelier" },
  { name: "Mr. Bennet Kpentey", org: "SYNC Consult" },
  { name: "Mr. Gaddy Laryea", org: "MMRS Ogilvy" },
  { name: "Mr. Michael Ofori", org: "SCAG Patron" },
];

function SectionAbout() {
  return (
    <section className="bg-gisc-cream bg-grid-cream py-16 sm:py-24 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Sticky Editorial Visual Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-6">
              <div className="relative rounded-[2rem] overflow-hidden border-2 border-gisc-gold/50 shadow-[0_22px_55px_rgba(13,59,34,0.16)] bg-black aspect-[4/4]">
                <Image
                  src={require("../../assets/images/scrabble_1.png")}
                  alt="SCAG Scrabble Board"
                  fill
                  style={{ objectFit: "cover" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-siteyellow text-black px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-widest">
                    <FiAward className="w-3.5 h-3.5" />
                    Since 1988
                  </span>
                  <p className="mt-2 font-montserrat font-bold text-lg">
                    Scrabble Association of Ghana
                  </p>
                  <p className="text-xs text-white/75">
                    National Sports Authority &amp; GOC Recognized
                  </p>
                </div>
              </div>

              {/* Leadership & Patrons Card */}
              <div className="rounded-3xl bg-white border border-black/10 p-6 shadow-sm">
                <div className="flex items-center gap-2 text-gisc-green">
                  <FiUsers className="w-4 h-4 text-gisc-gold-muted" />
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em]">
                    President &amp; Patrons
                  </p>
                </div>
                <div className="mt-4 pb-4 border-b border-black/10">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gisc-gold-muted">
                    SCAG President
                  </p>
                  <p className="font-montserrat font-extrabold text-base text-gisc-green mt-0.5">
                    Mr. Haruna Adamu
                  </p>
                  <p className="text-xs text-black/65">
                    Security Expert &amp; CEO, OJEYZ Security Services
                  </p>
                </div>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PATRONS.map((patron) => (
                    <div
                      key={patron.name}
                      className="rounded-xl bg-gisc-cream border border-gisc-gold/25 px-3.5 py-2.5"
                    >
                      <p className="font-montserrat text-xs font-bold text-gisc-green">
                        {patron.name}
                      </p>
                      <p className="text-[11px] text-black/60">{patron.org}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative Column */}
          <div className="lg:col-span-7">
            <article className="rounded-3xl bg-white border border-black/10 p-7 sm:p-11 shadow-[0_14px_45px_rgba(0,0,0,0.05)]">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-gisc-gold-muted">
                01 / HISTORY OF SCAG
              </p>
              <h2 className="mt-3 font-montserrat text-3xl sm:text-4xl font-extrabold text-gisc-green leading-tight">
                How It All{" "}
                <span className="font-playfair font-normal italic text-gisc-gold-muted">
                  Began
                </span>
              </h2>
              <div className="mt-5 h-px w-20 bg-gisc-gold" />

              <div className="mt-7 space-y-5 text-sm sm:text-base text-black/80 leading-[1.82]">
                <p>
                  The <strong>Scrabble Association of Ghana (SCAG)</strong> was
                  established in <strong>1988</strong> and became affiliated
                  with the National Sports Authority in the same year. Over the
                  decades, the association has championed Scrabble from basic
                  schools through second-cycle institutions to tertiary campuses
                  across Ghana.
                </p>

                <blockquote className="border-l-4 border-gisc-gold bg-gisc-cream rounded-r-2xl px-5 py-4 font-playfair italic text-lg sm:text-xl text-gisc-green">
                  “The ideals of Scrabble prepare individuals for the unknown —
                  to maintain focus, seize opportunities, and apply sharp
                  decision-making under pressure.”
                </blockquote>

                <p>
                  Throughout the years, SCAG has represented Ghana in major
                  international competitions and achieved landmark successes —
                  including <strong>Michael Quao</strong> winning the{" "}
                  <strong>2002 Mind Sports Olympiad</strong> in Coventry,
                  England, and Team Ghana placing{" "}
                  <strong>third at the 2022 African Scrabble Championship (ASC)</strong>{" "}
                  in Lusaka, Zambia.
                </p>

                <p>
                  Backed by distinguished Ghanaian business leaders as patrons
                  and led by SCAG President <strong>Mr. Haruna Adamu</strong>,
                  the association continues to build a world-class foundation
                  for the next generation of Ghanaian Scrabble champions —
                  culminating in the landmark{" "}
                  <strong>Ghana Independence Scrabble Cup 2027 (Ghana @ 70)</strong>{" "}
                  in Accra.
                </p>
              </div>

              <div className="mt-9 pt-6 border-t border-black/10 flex flex-wrap items-center gap-3.5">
                <a
                  href="#team"
                  className="inline-flex items-center gap-3 rounded-full bg-black hover:bg-siteyellow text-white hover:text-black pl-6 pr-2 py-2 font-montserrat text-sm font-bold shadow-md group"
                >
                  <span>Meet the Team</span>
                  <span className="w-8 h-8 rounded-full bg-siteyellow group-hover:bg-black text-black group-hover:text-siteyellow flex items-center justify-center">
                    <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </a>

                <Link
                  href="/independence-cup"
                  className="inline-flex items-center gap-2 rounded-full border border-gisc-green/30 hover:bg-gisc-green hover:text-white text-gisc-green px-5 py-2.5 font-montserrat text-xs sm:text-sm font-bold"
                >
                  <span>Ghana @ 70 Cup</span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SectionAbout;
