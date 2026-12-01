import { useState } from "react";
import { SITE } from "../data/site.js";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-nav">
      <div className="section-wrap nav-inner">
        <a
          className="nav-mark"
          href="#top"
          onClick={closeMenu}
          aria-label={`${SITE.groupName} home`}
        >
          <img src="/aws-sbg-logo.jpeg" alt="" />
          <span className="nav-name">
            {SITE.groupName}
            <span>{SITE.collegeName}</span>
          </span>
        </a>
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
          <a href="#team" onClick={closeMenu}>
            Team
          </a>
          <a href="#blog" onClick={closeMenu}>
            Blog
          </a>
          <a className="nav-cta" href="#join" onClick={closeMenu}>
            Get involved <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <button
          className="nav-search"
          type="button"
          onClick={() => window.dispatchEvent(new Event("open-site-search"))}
          aria-label="Search the website (Control or Command K)"
        >
          Search <kbd>⌘K</kbd>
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
