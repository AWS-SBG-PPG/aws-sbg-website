import { useState } from "react";
import EventVideo from "./EventVideo.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { EVENTS, eventSchedule, isPastEvent } from "../data/events.js";

import { meetupUrl } from "../data/site.js";

export default function EventsSection() {
  const [filter, setFilter] = useState(() =>
    EVENTS.length && EVENTS.every(isPastEvent) ? "past" : "upcoming"
  );
  const visibleEvents = EVENTS.filter((event) => isPastEvent(event) === (filter === "past"));

  return (
    <section className="events section-pad" id="events">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Community events"
          title="Events"
          description="Explore upcoming events and highlights from past events at PPG Institute of Technology."
        />
        {EVENTS.length > 0 && <div className="event-filters" role="group" aria-label="Filter events">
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
          <a className="event-registration" href={meetupUrl} target="_blank" rel="noreferrer">Meetup group ↗</a>
        </div>}
        {visibleEvents.length === 0 ? (
          <p className="news-empty">
            {filter === "upcoming"
              ? "No upcoming events are scheduled. Join the group for updates."
              : "Past events and recaps will appear here after the group’s first activities."}
          </p>
        ) : (
          <div className="event-list">
            {visibleEvents.map((event) => (
              <article className="event" key={event.id}>
                <a className="event-preview" href={`/events/${encodeURIComponent(event.slug)}`} aria-label={event.title}>
                  {event.videoUrl ? <EventVideo event={event} /> : (
                    <img src={event.image} alt="" loading="lazy" />
                  )}
                </a>
                <div>
                  {event.date ? (
                    <time className="event-date" dateTime={event.date}>{eventSchedule(event)}</time>
                  ) : (
                    <span className="event-date">{filter === "past" ? "Past event" : "Date to be announced"}</span>
                  )}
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
                <div className="event-type">
                  <span>{event.venue || (event.online ? "Online" : "Venue TBA")}</span>
                  {!event.meetupUrl && !isPastEvent(event) && (
                    <a className="event-registration" href={`/events/${encodeURIComponent(event.slug)}`}>View details →</a>
                  )}
                  {event.meetupUrl && (
                    <a className="event-registration" href={event.meetupUrl} target="_blank" rel="noreferrer">
                      {filter === "past" ? "View on Meetup" : "RSVP on Meetup"} ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
