import { useEffect, useState } from "react";
import SectionHeading from "./SectionHeading.jsx";

export default function EventsSection() {
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();

    async function loadEvents() {
      try {
        const response = await fetch("/api/events", {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Events request failed (${response.status})`);
        const result = await response.json();
        setEvents(Array.isArray(result.events) ? result.events : []);
        setStatus("ready");
      } catch (error) {
        if (error.name !== "AbortError") setStatus("error");
      }
    }

    loadEvents();
    return () => controller.abort();
  }, []);

  return (
    <section className="events section-pad" id="events">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="05 / field notes"
          title={<>Put it<br />on the<br />calendar.</>}
          description="Meet fellow builders, share projects, and learn together at upcoming AWS Student Builder Group events."
        />
        {status === "loading" && (
          <p className="events-loading" role="status">Loading events…</p>
        )}
        {status === "error" && (
          <p className="news-empty" role="status">
            Couldn’t load events right now. Check back shortly.
          </p>
        )}
        {status === "ready" && events.length === 0 && (
          <p className="news-empty">No events are on the calendar yet.</p>
        )}
        {events.length > 0 && (
          <div className="event-list">
            {events.map((event) => (
              <article className="event" key={event.id}>
                <time className="event-date" dateTime={event.date}>
                  {event.date}
                </time>
                <div>
                  <h3>{event.title}</h3>
                  {event.description && <p>{event.description}</p>}
                </div>
                <span className="event-type">
                  {event.venue || "Community event"}
                  <span className="event-arrow" aria-hidden="true">↗</span>
                </span>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
