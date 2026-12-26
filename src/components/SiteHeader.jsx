import { SITE } from "../data/site.js";
import Brand from "./Brand.jsx";
import { useState } from "react";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-nav">
      <div className="section-wrap nav-inner">
        <Brand href="#top" onClick={closeMenu} />
        <nav
          className={`nav-links ${menuOpen ? "open" : ""}`}
          aria-label="Main navigation"
        >
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#learn" onClick={closeMenu}>
            Learn
          </a>
          <a href="#events" onClick={closeMenu}>
            Events
          </a>
          <a href="#registration" onClick={closeMenu}>
            Join
          </a>
          <a href="#blog" onClick={closeMenu}>
            Blog
          </a>
          <a className="nav-cta" href={SITE.builderSignInUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>
            Builder ID sign in <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <button
          className="nav-search"
          type="button"
          onClick={() => window.dispatchEvent(new Event("open-site-search"))}
          aria-label="Search the website (Control or Command K)"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        </button>
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}
