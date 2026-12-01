import { SITE } from "../data/site.js";

export default function NotFoundPage() {
  return (
    <main className="not-found">
      <div className="section-wrap">
        <a className="nav-mark" href="/" aria-label={`${SITE.groupName} home`}>
          <img src="/aws-sbg-logo.jpeg" alt="" />
          <span className="nav-name">
            {SITE.groupName}
            <span>{SITE.collegeName}</span>
          </span>
        </a>
        <div className="not-found-copy">
          <div className="eyebrow">404 / page not found</div>
          <h1>Lost in the<br /><span>cloud?</span></h1>
          <p>This page isn’t here yet. Head back to the group homepage.</p>
          <a className="button-dark" href="/">Return to homepage <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </main>
  );
}
