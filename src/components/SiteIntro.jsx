import { useEffect, useRef, useState } from "react";
import aws from "../../kit/logos/aws-on-dark.svg";
import "./SiteIntro.css";

export default function SiteIntro() {
  const [visible, setVisible] = useState(() =>
    !window.location.hash && !window.scrollY &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const overlay = useRef(null);
  const count = useRef(null);

  useEffect(() => {
    if (!visible) return;
    const intro = overlay.current;
    const finish = () => setVisible(false);
    const skipEvents = ["keydown", "wheel", "touchstart", "pointerdown", "resize"];
    skipEvents.forEach(type => window.addEventListener(type, finish, { passive: true }));

    // Measure after the counter runs so the hero has time to settle.
    const start = performance.now();
    let frame;
    function tick(now) {
      const t = Math.min(1, Math.max(0, now - start) / 950);
      const progress = 1 - (1 - t) ** 1.6;
      count.current.textContent = Math.floor(progress * 100);
      intro.style.setProperty("--remaining", 1 - progress);
      if (t < 1) {
        frame = requestAnimationFrame(tick);
        return;
      }

      const target = document.querySelector(".tile-grid .aws-dark")?.getBoundingClientRect();
      if (target?.width && target.top >= 0 && target.bottom <= window.innerHeight) {
        const card = intro.querySelector(".intro-card").getBoundingClientRect();
        intro.style.setProperty("--dx", target.left + target.width / 2 - card.left - card.width / 2 + "px");
        intro.style.setProperty("--dy", target.top + target.height / 2 - card.top - card.height / 2 + "px");
        intro.style.setProperty("--scale", target.width / card.width);
        intro.classList.add("has-target");
      }
      intro.classList.add("is-ready");
    }
    frame = requestAnimationFrame(tick);
    const fallback = window.setTimeout(finish, 3000);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(fallback);
      skipEvents.forEach(type => window.removeEventListener(type, finish));
    };
  }, [visible]);

  if (!visible) return null;
  return (
    <div className="site-intro" ref={overlay} aria-hidden="true" onAnimationEnd={event => {
      if (event.animationName === "intro-land") setVisible(false);
    }}>
      <div className="intro-card">
        <div className="intro-counter">
          <svg viewBox="0 0 100 100">
            <rect x="1" y="1" width="98" height="98" pathLength="1" />
          </svg>
          <span ref={count}>0</span><sup>%</sup>
        </div>
        <img className="intro-logo aws-dark" src={aws} alt="" />
      </div>
    </div>
  );
}
