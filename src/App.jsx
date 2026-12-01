import { useEffect } from "react";
import HomePage from "./components/HomePage.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import { CommandPalette } from "./components/CommunitySections.jsx";
import { SITE } from "./data/site.js";
import { TEAM } from "./data/team.js";
import { EVENTS } from "./data/events.js";
import NotFoundPage from "./components/NotFoundPage.jsx";
import EventDetailPage from "./components/EventDetailPage.jsx";

export default function App() {
  const isHomePage = window.location.pathname === "/" || window.location.pathname === "/index.html";
  const eventSlug = window.location.pathname.match(/^\/events\/([^/]+)\/?$/)?.[1];
  const event = eventSlug
    ? EVENTS.find((item) => item.slug === eventSlug)
    : undefined;

  useEffect(() => {
    if (window.location.pathname !== "/" && window.location.pathname !== "/index.html") {
      return undefined;
    }
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      revealObserver.observe(element);
    });

    return () => revealObserver.disconnect();
  }, []);

  if (event) return <EventDetailPage event={event} />;
  if (!isHomePage) return <NotFoundPage />;

  return (
    <div className="site-shell">
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              name: SITE.groupName,
              parentOrganization: {
                "@type": "CollegeOrUniversity",
                name: SITE.collegeName,
              },
              sameAs: SITE.socials.filter((social) => social.href).map((social) => social.href),
            },
            ...TEAM.filter((person) => person.name && !person.name.startsWith("REPLACE ME")).map((person) => ({
              "@type": "Person",
              name: person.name,
              jobTitle: person.role,
              sameAs: (person.socials || []).map((social) => social.href).filter(Boolean),
            })),
            ...EVENTS.filter((event) => event.date && event.title).map((event) => ({
              "@type": "Event",
              name: event.title,
              startDate: event.date,
              ...(event.description ? { description: event.description } : {}),
              ...(event.venue
                ? { location: { "@type": "Place", name: event.venue } }
                : {}),
              organizer: { "@type": "Organization", name: SITE.groupName },
            })),
          ],
        })}
      </script>
      <SiteHeader />
      <main id="top">
        <HomePage />
        <div className="section-wrap">
          <SiteFooter />
        </div>
      </main>
      <CommandPalette />
    </div>
  );
}
