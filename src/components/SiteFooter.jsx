import { SITE } from "../data/site.js";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div>
        <span>{SITE.groupName} — {SITE.collegeName}</span>
        <span className="footer-tagline">{SITE.tagline}</span>
      </div>
      <nav className="footer-links" aria-label="Legal and social links">
        <a href="#conduct">Code of conduct</a>
        <a href="#privacy">Privacy</a>
        {SITE.socials.filter((social) => social.href).map((social) => (
          <a href={social.href} target="_blank" rel="noreferrer" key={social.label}>
            {social.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
