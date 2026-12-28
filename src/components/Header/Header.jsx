import React from "react";
import styles from "./Header.module.css";
import TopNav from "./TopNav";
import Navbar from "./Navbar";
import Hero from "../Hero/Hero";

function Header() {
  return (
    <header className="relative">
      <TopNav />
      <section
        className={`${styles.navbar_bg} bg-cover bg-no-repeat bg-center min-h-[78vh] sm:min-h-[84vh] lg:min-h-[88vh] flex flex-col justify-between z-[40] relative overflow-hidden`}
      >
        {/* Layered Modern Atmospheric Scrim + Architectural Grid */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/80 via-black/65 to-black/95 z-0" />
        <div className="pointer-events-none absolute inset-0 bg-grid-forest opacity-70 z-0" />
        <div
          className="pointer-events-none absolute -top-24 right-0 w-[28rem] h-[28rem] rounded-full opacity-[0.09] blur-3xl z-0"
          style={{ background: "#FFD100" }}
        />

        <div className="relative z-20">
          <Navbar styleName="nav_menu" />
        </div>

        <div className="relative z-10 flex-1 flex items-center">
          <Hero />
        </div>

        {/* Subtle Kente / Ghana Tricolor Accent Bottom Edge */}
        <div className="kente-ribbon h-1.5 w-full relative z-10" />
      </section>
    </header>
  );
}

export default Header;
