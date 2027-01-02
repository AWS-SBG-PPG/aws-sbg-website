import { eventSchedule, isPastEvent } from "../data/events.js";
import { useEffect } from "react";
import awsLogo from "../../kit/logos/aws-on-light.svg";
import { CYBERZEN, SITE } from "../data/site.js";
import EventVideo from "./EventVideo.jsx";

const organizerLogos = {
  [SITE.groupName]: awsLogo,
  [CYBERZEN.name]: CYBERZEN.logo,
};

export default function EventDetailPage({ event }) {
  const date = Date.parse(event.date);
  const hasDate = Number.isFinite(date);
  const isPast = isPastEvent(event);
  const siteUrl = import.meta.env.VITE_SITE_URL || SITE.publicBaseUrl;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    startDate: event.date,
    endDate: event.endDate,
    image: event.image,
    sameAs: event.meetupUrl,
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
    organizer: (event.organizers ?? [SITE.groupName]).map((name) => ({ "@type": "Organization", name })),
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

    document.title = `${event.title} | ${event.organizers?.join(" & ") || SITE.groupName}`;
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
      {hasDate && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
      <div className="section-wrap">
        <a className="event-back" href="/#events">← All events</a>
        <div className="eyebrow">{isPast ? "Past event" : hasDate ? "Upcoming event" : "Community event"}</div>
        <h1>{event.title}</h1>
        <div className="event-detail-meta">
          {hasDate ? (
            <time dateTime={event.date}>
              {eventSchedule(event)}
            </time>
          ) : (
            !isPast && <span>Date to be announced</span>
          )}
          <span>{event.online ? "Online" : event.venue || "Venue to be announced"}</span>
        </div>
        {event.organizers?.length > 0 && (
          <div className="event-organizers">
            <h2 className="eyebrow">Organized by</h2>
            <ul>
              {event.organizers.map((name) => (
                <li key={name}>
                  {organizerLogos[name] && <img src={organizerLogos[name]} alt="" width="52" height="52" />}
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {event.videoUrl ? <EventVideo event={event} /> : event.image && (
          <img className="event-video" src={event.image} alt={event.title} />
        )}
        {event.aboutTitle ? (
          <section className="event-detail-section">
            <h2>{event.aboutTitle}</h2>
            <p className="event-detail-description">{event.description}</p>
          </section>
        ) : (
          event.description && <p className="event-detail-description">{event.description}</p>
        )}
        {event.sections?.map(({ title, paragraphs, items }) => (
          <section className="event-detail-section" key={title}>
            <h2>{title}</h2>
            {paragraphs?.map((paragraph) => (
              <p className="event-detail-description" key={paragraph}>{paragraph}</p>
            ))}
            {items && (
              <ul>
                {items.map(([label, detail, services]) => (
                  <li key={label}>
                    <strong>{label}</strong> — {detail}
                    {services && <div>Suggested tools · {services}</div>}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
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
        {event.meetupUrl && (
          <a className="button-dark" href={event.meetupUrl} target="_blank" rel="noreferrer">
            {isPast ? "View on Meetup" : "RSVP on Meetup"} <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </main>
  );
}
