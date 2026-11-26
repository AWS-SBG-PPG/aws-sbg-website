import { useEffect, useState } from "react";
import SectionHeading from "./SectionHeading.jsx";

const CATEGORIES = [
  { value: "", label: "All" },
  { value: "research", label: "Research" },
  { value: "product", label: "Product" },
  { value: "business", label: "Business" },
  { value: "open-source", label: "Open Source" },
];
const PAGE_SIZE = 9;

function relativeTime(value) {
  const minutes = Math.round((Date.now() - new Date(value).getTime()) / 60_000);
  if (!Number.isFinite(minutes)) return "";
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.round(hours / 24)}d ago`;
}

export default function NewsSection() {
  const [category, setCategory] = useState("");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [feed, setFeed] = useState({ items: [], hasMore: false });
  const [status, setStatus] = useState("loading");
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ limit: String(limit) });
    if (category) params.set("category", category);

    async function loadNews() {
      setStatus("loading");
      try {
        const response = await fetch(`/api/ai-news?${params}`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`News request failed (${response.status})`);
        const result = await response.json();
        setFeed({
          ...result,
          items: Array.isArray(result.items) ? result.items : [],
        });
        setStatus("ready");
      } catch (error) {
        if (error.name !== "AbortError") setStatus("error");
      } finally {
        setIsLoadingMore(false);
      }
    }

    loadNews();
    const refresh = window.setInterval(loadNews, 5 * 60 * 1000);
    return () => {
      controller.abort();
      window.clearInterval(refresh);
    };
  }, [category, limit]);

  function chooseCategory(value) {
    setCategory(value);
    setLimit(PAGE_SIZE);
  }

  return (
    <section className="ai-news section-pad" id="ai-news">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="04 / cloud signals"
          title={<>Cloud &amp; AI,<br />what’s next.</>}
          description="Follow the latest ideas across cloud computing, AI, and open source — selected to keep curious builders learning."
        />
        <div className="news-toolbar reveal delay-1">
          <div className="news-filters" aria-label="Filter news by category">
            {CATEGORIES.map((item) => (
              <button
                className={`news-filter ${category === item.value ? "active" : ""}`}
                type="button"
                key={item.label}
                aria-pressed={category === item.value}
                onClick={() => chooseCategory(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="news-status mono" role="status">
            {status === "loading" ? "syncing…" : "live feed"}
          </div>
        </div>
        {status === "error" ? (
          <p className="news-empty" role="status">
            Couldn’t reach the feed right now — check back shortly.
          </p>
        ) : status === "loading" ? (
          <p className="news-empty" role="status">Loading the latest stories…</p>
        ) : feed.items.length === 0 ? (
          <p className="news-empty">First sync in progress. Check back soon.</p>
        ) : (
          <div className="news-grid">
            {feed.items.map((item, index) => (
              <a
                className="news-card"
                href={item.url}
                target="_blank"
                rel="noreferrer"
                key={item.id}
              >
                <span className="news-index mono">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="news-body">
                  <div className="news-meta">
                    <span className="news-source">{item.source}</span>
                    <span className="news-dot" aria-hidden="true" />
                    <span>{relativeTime(item.publishedAt)}</span>
                    <span className="tag">
                      {item.category?.replace("-", " ")}
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
                <span className="news-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
        {status === "ready" && feed.hasMore && (
          <button
            className="news-more button-light"
            type="button"
            disabled={isLoadingMore}
            onClick={() => {
              setIsLoadingMore(true);
              setLimit((currentLimit) => currentLimit + PAGE_SIZE);
            }}
          >
            {isLoadingMore ? "Loading…" : "Load more"}
          </button>
        )}
      </div>
    </section>
  );
}
