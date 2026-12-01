import { useEffect } from "react";
import { SITE } from "../data/site.js";

export default function EventDetailPage({ event }) {
  const isPast = new Date(event.date).getTime() < Date.now();
  const siteUrl = import.meta.env.VITE_SITE_URL || SITE.publicBaseUrl;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    startDate: event.date,
    eventStatus: isPast
      ? "https://schema.org/EventCompleted"
      : "https://schema.org/EventScheduled",
    eventAttendanceMode: event.online
      ? "https://schema.org/OnlineEventAttendanceMode"
      : "https://schema.org/OfflineEventAttendanceMode",
    ...(event.description ? { description: event.description } : {}),
    ...(event.venue
      ? { location: { "@type": "Place", name: event.venue } }
      : {}),
    organizer: { "@type": "Organization", name: SITE.groupName },
  };

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const openGraphTitle = document.querySelector('meta[property="og:title"]');
    const openGraphDescription = document.querySelector('meta[property="og:description"]');
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const originalMetadata = [
      [description, description?.content],
      [openGraphTitle, openGraphTitle?.content],
      [openGraphDescription, openGraphDescription?.content],
      [twitterTitle, twitterTitle?.content],
      [twitterDescription, twitterDescription?.content],
      [canonical, canonical?.href],
    ];

    document.title = `${event.title} | ${SITE.groupName}`;
    if (description) description.content = event.description || event.title;
    if (openGraphTitle) openGraphTitle.content = document.title;
    if (openGraphDescription) openGraphDescription.content = event.description || event.title;
    if (twitterTitle) twitterTitle.content = document.title;
    if (twitterDescription) twitterDescription.content = event.description || event.title;
    if (canonical && siteUrl) canonical.href = `${siteUrl}/events/${encodeURIComponent(event.slug)}`;

    return () => {
      document.title = previousTitle;
      originalMetadata.forEach(([element, value]) => {
        if (element && value !== undefined) {
          if (element === canonical) element.href = value;
          else element.content = value;
        }
      });
    };
  }, [event, siteUrl]);

  return (
    <main className="event-detail">
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
      <div className="section-wrap">
        <a className="event-back" href="/#events">← All events</a>
        <div className="eyebrow">{isPast ? "Past event" : "Upcoming event"}</div>
        <h1>{event.title}</h1>
        <div className="event-detail-meta">
          <time dateTime={event.date}>
            {new Date(event.date).toLocaleString(undefined, { dateStyle: "long", timeStyle: "short" })}
          </time>
          <span>{event.online ? "Online" : event.venue || "Venue to be announced"}</span>
        </div>
        {event.description && <p className="event-detail-description">{event.description}</p>}
        {event.tags?.length > 0 && (
          <div className="build-tags">
            {event.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
          </div>
        )}
        {event.agenda?.length > 0 && (
          <section className="event-detail-section">
            <h2>Agenda</h2>
            <ul>{event.agenda.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        )}
        {event.speakers?.length > 0 && (
          <section className="event-detail-section">
            <h2>Speakers</h2>
            <ul>{event.speakers.map((speaker) => <li key={speaker.name}>{speaker.name}{speaker.role ? ` — ${speaker.role}` : ""}</li>)}</ul>
          </section>
        )}
        {event.resources?.length > 0 && (
          <section className="event-detail-section">
            <h2>Resources</h2>
            <ul>
              {event.resources.map((resource) => (
                <li key={resource.url}>
                  <a href={resource.url} target="_blank" rel="noreferrer">{resource.label} ↗</a>
                </li>
              ))}
            </ul>
          </section>
        )}
        {event.gallery?.length > 0 && (
          <section className="event-detail-section">
            <h2>Gallery</h2>
            <div className="gallery-grid">
              {event.gallery.map((photo) => (
                <figure key={photo.src}>
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                  {photo.caption && <figcaption>{photo.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        )}
        {!isPast && event.registrationUrl && (
          <a className="button-dark" href={event.registrationUrl} target="_blank" rel="noreferrer">
            Register <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </main>
  );
}
