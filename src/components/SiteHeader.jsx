import { useState } from "react";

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
          aria-label="AWS Student Builder Group home"
        >
          <img src="/sbg-mark.svg" alt="" />
          <span className="nav-name">
            AWS Student Builder Group
            <span>PPG Institute of Technology</span>
          </span>
        </a>
        <nav
          className={`nav-links ${menuOpen ? "open" : ""}`}
          aria-label="Main navigation"
        >
          <a href="#about" onClick={closeMenu}>
            About us
          </a>
          <a href="#build" onClick={closeMenu}>
            What we build
          </a>
          <a href="#events" onClick={closeMenu}>
            Events
          </a>
          <a href="#updates" onClick={closeMenu}>
            Updates
          </a>
          <a href="#ai-news" onClick={closeMenu}>
            News
          </a>
          <a className="nav-cta" href="#join" onClick={closeMenu}>
            Get involved <span aria-hidden="true">↗</span>
          </a>
        </nav>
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
