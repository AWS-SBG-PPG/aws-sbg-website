import { useEffect, useState } from "react";
import SectionHeading from "./SectionHeading.jsx";

export default function UpdatesSection() {
  const [updates, setUpdates] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();

    async function loadUpdates() {
      try {
        const response = await fetch("/api/updates", {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Updates request failed (${response.status})`);
        const result = await response.json();
        setUpdates(Array.isArray(result.updates) ? result.updates : []);
        setStatus("ready");
      } catch (error) {
        if (error.name !== "AbortError") setStatus("error");
      }
    }

    loadUpdates();
    return () => controller.abort();
  }, []);

  return (
    <section className="updates section-pad" id="updates">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="05.5 / updates"
          title={<>The rest<br />of the<br />story.</>}
          description="Announcements, project highlights, and updates from the AWS Student Builder Group at PPG Institute of Technology."
        />
        {status === "loading" && (
          <p className="updates-loading" role="status">Loading updates…</p>
        )}
        {status === "error" && (
          <p className="news-empty" role="status">
            Couldn’t load updates right now. Check back shortly.
          </p>
        )}
        {status === "ready" && updates.length === 0 && (
          <p className="news-empty">No updates yet.</p>
        )}
        <div className="update-list reveal delay-1">
          {updates.map((update) => (
            <article className="update-item" key={update.id}>
              <time className="update-meta" dateTime={update.createdAt}>
                {update.createdAt
                  ? new Date(update.createdAt).toLocaleDateString()
                  : ""}
              </time>
              <h3>{update.title}</h3>
              {update.images?.length > 0 && (
                <div className="update-images">
                  {update.images.map((image, index) => (
                    <img
                      className="update-image"
                      src={image}
                      alt=""
                      key={`${image}-${index}`}
                      loading="lazy"
                    />
                  ))}
                </div>
              )}
              <p>{update.content}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
