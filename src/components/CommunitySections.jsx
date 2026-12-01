import { useEffect, useMemo, useRef, useState } from "react";
import { FAQS, PILLARS, ROADMAP, SITE, TIMELINE } from "../data/site.js";
import { TEAM } from "../data/team.js";
import { POSTS } from "../data/posts.js";
import { EVENTS } from "../data/events.js";
import { GALLERY } from "../data/gallery.js";
import {
  JoinForm,
  NewsletterForm,
  ProjectSubmissionForm,
} from "./Forms.jsx";

function Section({ id, className = "", children }) {
  return (
    <section className={`${className} section-pad`} id={id}>
      <div className="section-wrap">{children}</div>
    </section>
  );
}

function EmptyState({ children }) {
  return <p className="news-empty">{children}</p>;
}

export function InaugurationSection() {
  const [remaining, setRemaining] = useState(null);
  const timestamp = SITE.inauguration.date
    ? new Date(SITE.inauguration.date).getTime()
    : Number.NaN;
  const displayDate = Number.isFinite(timestamp)
    ? new Date(timestamp).toLocaleString(undefined, {
        dateStyle: "long",
        timeStyle: "short",
      })
    : "To be announced";

  useEffect(() => {
    if (!Number.isFinite(timestamp)) return undefined;

    const updateCountdown = () => {
      const difference = timestamp - Date.now();
      if (difference <= 0) {
        setRemaining({ live: true });
        window.clearInterval(intervalId);
        return;
      }

      setRemaining({
        days: Math.floor(difference / 86_400_000),
        hours: Math.floor((difference % 86_400_000) / 3_600_000),
        minutes: Math.floor((difference % 3_600_000) / 60_000),
        seconds: Math.floor((difference % 60_000) / 1_000),
      });
    };

    const intervalId = window.setInterval(updateCountdown, 1_000);
    updateCountdown();
    return () => window.clearInterval(intervalId);
  }, [timestamp]);

  const agenda = SITE.inauguration.agenda;
  const calendarHref = SITE.inauguration.date
    ? `data:text/calendar;charset=utf-8,${encodeURIComponent(
        [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//AWS Student Builder Group PPGIT//Inauguration//EN",
          "BEGIN:VEVENT",
          `DTSTART:${new Date(timestamp).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}`,
          `SUMMARY:${SITE.groupName} Inauguration`,
          `LOCATION:${SITE.inauguration.venue}`,
          "END:VEVENT",
          "END:VCALENDAR",
        ].join("\r\n"),
      )}`
    : "";

  return (
    <Section id="inauguration" className="inauguration">
      <div className="section-heading">
        <div>
          <div className="eyebrow">Coming soon / inauguration</div>
          <h2>Our first<br />chapter.</h2>
        </div>
        <p className="heading-aside">
          The group is getting ready to welcome its first builders. Details will
          be shared here as soon as they are confirmed.
        </p>
      </div>
      <div className="inauguration-grid">
        <div className="inauguration-countdown">
          {remaining?.live ? (
            <p className="countdown-live" role="status">We are live</p>
          ) : remaining ? (
            <div className="countdown-values" aria-label="Countdown to inauguration">
              {[
                ["days", remaining.days],
                ["hours", remaining.hours],
                ["minutes", remaining.minutes],
                ["seconds", remaining.seconds],
              ].map(([label, value]) => (
                <div className="countdown-unit" key={label}>
                  <strong>{String(value).padStart(2, "0")}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="countdown-tbd">Date and time to be announced</p>
          )}
          <div className="inauguration-details">
            <span><strong>When</strong>{displayDate}</span>
            <span><strong>Where</strong>{SITE.inauguration.venue}</span>
          </div>
          {agenda.length > 0 ? (
            <ul className="agenda-list">
              {agenda.map((item) => <li key={item}>{item}</li>)}
            </ul>
          ) : (
            <p className="inauguration-note">Agenda coming soon.</p>
          )}
          <div className="hero-actions">
            <a className="button-dark" href={SITE.registrationUrl} target="_blank" rel="noreferrer">
              Register interest <span aria-hidden="true">↗</span>
            </a>
            {calendarHref && (
              <a className="button-light" href={calendarHref} download="ppgit-sbg-inauguration.ics">
                Add to calendar
              </a>
            )}
          </div>
        </div>
        <div className="founding-card">
          <span className="eyebrow">A new community starts here</span>
          <h3>Be a founding member.</h3>
          <p>
            Help shape what the group learns, builds, and shares. Join the
            community and hear when the first activities are announced.
          </p>
          <a className="join-link" href={SITE.registrationUrl} target="_blank" rel="noreferrer">
            <span>Join the WhatsApp community</span><span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </Section>
  );
}

export function LearningSection() {
  return (
    <Section id="learn" className="learning">
      <div className="section-heading">
        <div>
          <div className="eyebrow">Learning / build skills step by step</div>
          <h2>Start curious.<br />Grow cloud skills.</h2>
        </div>
        <p className="heading-aside">
          Follow a flexible path from cloud fundamentals to role-focused
          learning. Use official AWS resources for current course details.
        </p>
      </div>
      <div className="pillar-grid">
        {PILLARS.map((pillar, index) => (
          <article className="pillar-card" key={pillar.title}>
            <span className="value-number">{String(index + 1).padStart(2, "0")}</span>
            <h3>{pillar.title}</h3>
            <p>{pillar.description}</p>
          </article>
        ))}
      </div>
      <div className="roadmap">
        <h3 className="eyebrow">A suggested learning roadmap</h3>
        <div className="roadmap-list">
          {ROADMAP.map((item, index) => (
            <article className="roadmap-step" key={item.stage}>
              <span className="value-number">0{index + 1}</span>
              <div>
                <h4>{item.stage}</h4>
                <p>{item.description}</p>
                {item.link && (
                  <a href={item.link} target="_blank" rel="noreferrer">
                    Explore official resources <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function TeamSection() {
  return (
    <Section id="team" className="team-section">
      <div className="section-heading">
        <div>
          <div className="eyebrow">People / the founding team</div>
          <h2>Meet the<br />builders.</h2>
        </div>
        <p className="heading-aside">
          Leadership details will be updated once names and roles are confirmed.
        </p>
      </div>
      <div className="team-grid">
        {TEAM.map((person) => (
          <article className="team-card" key={person.role}>
            <img src={person.image} alt={person.name} loading="lazy" />
            <div>
              <h3>{person.name}</h3>
              <p>{person.role}</p>
              {person.socials?.length > 0 && (
                <div className="team-socials">
                  {person.socials.map((social) => (
                    <a href={social.href} target="_blank" rel="noreferrer" key={social.label}>
                      {social.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
      <a className="button-light team-cta" href={SITE.registrationUrl} target="_blank" rel="noreferrer">
        Join the founding team <span aria-hidden="true">↗</span>
      </a>
    </Section>
  );
}

export function FAQSection() {
  return (
    <Section id="faq" className="faq-section">
      <div className="section-heading">
        <div>
          <div className="eyebrow">FAQ / good to know</div>
          <h2>Questions,<br />answered.</h2>
        </div>
        <p className="heading-aside">A few useful notes for new members.</p>
      </div>
      <div className="faq-list">
        {FAQS.map((item) => (
          <details className="faq-item" key={item.question}>
            <summary>{item.question}<span aria-hidden="true">+</span></summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function JoinSection() {
  return (
    <Section id="registration" className="registration-section">
      <div className="section-heading">
        <div>
          <div className="eyebrow">Founding members / get involved</div>
          <h2>Start your<br />cloud journey.</h2>
        </div>
        <p className="heading-aside">
          Share your interest and help shape the group’s first learning
          activities. The registration endpoint must be connected before
          submissions can be received.
        </p>
      </div>
      <div className="contact-grid">
        <JoinForm />
        <aside className="contact-aside">
          <h3>Stay in the loop</h3>
          <p>Get a note when the inauguration and first activities are announced.</p>
          <NewsletterForm />
          <a className="join-link" href={SITE.registrationUrl} target="_blank" rel="noreferrer">
            <span>Join the WhatsApp community</span><span aria-hidden="true">↗</span>
          </a>
        </aside>
      </div>
    </Section>
  );
}

export function BlogSection() {
  return (
    <Section id="blog" className="blog-section">
      <div className="section-heading">
        <div>
          <div className="eyebrow">Notes / stories from the group</div>
          <h2>Ideas worth<br />sharing.</h2>
        </div>
        <p className="heading-aside">The first welcome post is being prepared.</p>
      </div>
      <div className="post-grid">
        {POSTS.map((post) => (
          <article className="post-card" key={post.slug}>
            <div className="news-meta">
              <span>{post.date || "Welcome"}</span><span className="news-dot" aria-hidden="true" />
              <span>{post.readingTime}</span>
            </div>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <div className="post-content">
              {post.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="post-tags">{post.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function ProjectsAndGallerySection() {
  return (
    <>
      <Section id="projects" className="projects-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Projects / made by students</div>
            <h2>Make ideas<br />real.</h2>
          </div>
          <p className="heading-aside">Student projects will appear here as they are shared.</p>
        </div>
        <EmptyState>
          Student projects will appear here. Become a founding member and help
          decide what we build first.
        </EmptyState>
        <div className="project-submit">
          <h3>Have a project to share?</h3>
          <p>Submissions are reviewed before appearing on the site.</p>
          <ProjectSubmissionForm />
        </div>
      </Section>
      <GallerySection />
    </>
  );
}

export function GallerySection() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (selectedPhoto && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [selectedPhoto]);

  return (
    <Section id="gallery" className="gallery-section">
      <div className="section-heading">
        <div>
          <div className="eyebrow">Gallery / moments together</div>
          <h2>Our story,<br />in pictures.</h2>
        </div>
        <p className="heading-aside">Photos will be added after the group’s first activities.</p>
      </div>
      {GALLERY.length === 0 ? (
        <EmptyState>Gallery coming soon. We’ll share photos after the inauguration.</EmptyState>
      ) : (
        <div className="gallery-grid">
          {GALLERY.map((photo) => (
            <button
              className="gallery-photo"
              type="button"
              key={photo.src}
              onClick={() => setSelectedPhoto(photo)}
              aria-label={`View photo: ${photo.alt}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              {photo.caption && <span>{photo.caption}</span>}
            </button>
          ))}
        </div>
      )}
      <dialog
        className="gallery-lightbox"
        ref={dialogRef}
        onClose={() => setSelectedPhoto(null)}
      >
        {selectedPhoto && (
          <>
            <button
              className="gallery-close"
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close photo"
            >
              ×
            </button>
            <img src={selectedPhoto.src} alt={selectedPhoto.alt} />
            {selectedPhoto.caption && <p>{selectedPhoto.caption}</p>}
          </>
        )}
      </dialog>
    </Section>
  );
}

export function TimelineSection() {
  return (
    <div className="timeline-list">
      {TIMELINE.map((item, index) => (
        <article className="timeline-item" key={item.title}>
          <span className="value-number">0{index + 1}</span>
          <div><h3>{item.title}</h3><p>{item.description}</p></div>
        </article>
      ))}
    </div>
  );
}

export function ConductAndPrivacySections() {
  return (
    <>
      <Section id="conduct" className="policy-section">
        <div className="eyebrow">Community / code of conduct</div>
        <h2 className="policy-title">Learn and build<br />with respect.</h2>
        <p>
          We aim to create a welcoming learning environment. Treat everyone
          with respect, give constructive feedback, credit other people’s work,
          and help keep group activities accessible and inclusive. Harassment,
          discrimination, and disruptive behavior are not acceptable. Contact
          the group coordinators to raise a concern.
        </p>
      </Section>
      <Section id="privacy" className="policy-section">
        <div className="eyebrow">Community / privacy</div>
        <h2 className="policy-title">Your information<br />matters.</h2>
        <p>
          Contact and membership forms should collect only information needed
          to respond or coordinate group activities. No analytics or tracking
          is enabled by default. Replace this notice with the college-approved
          privacy policy and retention details before collecting submissions.
        </p>
      </Section>
    </>
  );
}

export function ContactSection() {
  const [formStatus, setFormStatus] = useState("");

  async function submitContact(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    if (values.website) return;
    setFormStatus("Sending message…");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) {
        throw new Error(
          response.status === 404 || response.status === 405
            ? "Contact delivery is not configured yet."
            : "Your message could not be sent. Please try again later.",
        );
      }
      form.reset();
      setFormStatus("Thanks! Your message has been received.");
    } catch (error) {
      setFormStatus(`${error.message} You can contact us through the community links.`);
    }
  }

  return (
    <Section id="contact" className="contact-section">
      <div className="section-heading">
        <div>
          <div className="eyebrow">Contact / say hello</div>
          <h2>Let’s build<br />something.</h2>
        </div>
        <p className="heading-aside">
          Connect with the group or send a note. Email and campus location will
          be published once confirmed.
        </p>
      </div>
      <div className="contact-grid">
        <form className="contact-form" onSubmit={submitContact}>
          <label>
            Name
            <input name="name" autoComplete="name" required maxLength={100} />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required maxLength={254} />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" required maxLength={2000} />
          </label>
          <label className="honeypot" aria-hidden="true">
            Website
            <input name="website" tabIndex="-1" autoComplete="off" />
          </label>
          <button className="button-dark" type="submit">Send message</button>
          {formStatus && <p role="status" className="form-status">{formStatus}</p>}
        </form>
        <div className="contact-aside">
          <h3>Find the group</h3>
          <p>{SITE.collegeName}<br />{SITE.location}</p>
          <p>{SITE.contacts.email}</p>
          <div className="social-list">
            {SITE.socials.filter((social) => social.href).map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                {social.label}<span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
          {SITE.mapEmbedUrl ? (
            <iframe
              className="campus-map"
              src={SITE.mapEmbedUrl}
              title={`Map of ${SITE.collegeName}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <p className="inauguration-note">Campus map will be added when the location is confirmed.</p>
          )}
        </div>
      </div>
    </Section>
  );
}

const SEARCH_ITEMS = [
  ["Home", "#top"],
  ["About", "#about"],
  ["Learning roadmap", "#learn"],
  ["Inauguration", "#inauguration"],
  ["Upcoming events", "#events"],
  ["Team", "#team"],
  ["Blog", "#blog"],
  ["Projects", "#projects"],
  ["Gallery", "#gallery"],
  ["FAQ", "#faq"],
  ["Join the group", "#registration"],
  ["Code of conduct", "#conduct"],
  ["Privacy", "#privacy"],
  ["Contact", "#contact"],
  ...EVENTS.map((event) => [event.title, "#events"]),
  ...POSTS.map((post) => [post.title, "#blog"]),
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const matches = useMemo(
    () => SEARCH_ITEMS.filter(([label]) => label.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  useEffect(() => {
    function onKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
      if (event.key === "Escape") setOpen(false);
    }
    function openSearch() {
      setOpen(true);
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-site-search", openSearch);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-site-search", openSearch);
    };
  }, []);

  if (!open) return null;

  return (
    <div className="palette-backdrop" onMouseDown={() => setOpen(false)}>
      <div
        className="command-palette"
        role="dialog"
        aria-modal="true"
        aria-label="Search the website"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <label className="sr-only" htmlFor="site-search">Search pages and posts</label>
        <input
          id="site-search"
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search pages and posts…"
        />
        <div className="palette-results">
          {matches.length ? matches.map(([label, href]) => (
            <a href={href} key={`${label}-${href}`} onClick={() => setOpen(false)}>{label}<span>↗</span></a>
          )) : <p>No matching pages or posts.</p>}
        </div>
        <span className="palette-hint">ESC to close · Ctrl/Cmd + K to search</span>
      </div>
    </div>
  );
}
