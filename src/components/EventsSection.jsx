import { useState } from "react";
import SectionHeading from "./SectionHeading.jsx";
import { EVENTS } from "../data/events.js";

export default function EventsSection() {
  const [filter, setFilter] = useState("upcoming");
  const now = Date.now();
  const visibleEvents = EVENTS.filter((event) => (
    filter === "upcoming"
      ? new Date(event.date).getTime() >= now
      : new Date(event.date).getTime() < now
  ));

  return (
    <section className="events section-pad" id="events">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="05 / field notes"
          title={<>Put it<br />on the<br />calendar.</>}
          description="Meet fellow builders, share projects, and learn together at AWS Student Builder Group events."
        />
        <div className="event-filters" role="group" aria-label="Filter events">
          {["upcoming", "past"].map((item) => (
            <button
              className={`news-filter ${filter === item ? "active" : ""}`}
              type="button"
              key={item}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        {visibleEvents.length === 0 ? (
          <p className="news-empty">
            {filter === "upcoming"
              ? "Our first events will be announced after the inauguration. Join the community to hear when registration opens."
              : "Past events and recaps will appear here after the group’s first activities."}
          </p>
        ) : (
          <div className="event-list">
            {visibleEvents.map((event) => (
              <article className="event" key={event.id}>
                <time className="event-date" dateTime={event.date}>
                  {new Date(event.date).toLocaleDateString(undefined, {
                    dateStyle: "medium",
                  })}
                </time>
                <div>
                  <h3>
                    {event.slug ? <a href={`/events/${encodeURIComponent(event.slug)}`}>{event.title}</a> : event.title}
                  </h3>
                  {event.description && <p>{event.description}</p>}
                  {event.tags?.length > 0 && (
                    <div className="build-tags">
                      {event.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                    </div>
                  )}
                </div>
                <span className="event-type">
                  {event.venue || (event.online ? "Online" : "Venue TBA")}
                  <span className="event-arrow" aria-hidden="true">↗</span>
                </span>
                {event.registrationUrl && (
                  <a className="event-registration" href={event.registrationUrl} target="_blank" rel="noreferrer">
                    Register <span aria-hidden="true">↗</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
