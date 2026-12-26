import Brand from "./Brand.jsx";

export default function NotFoundPage() {
  return (
    <main className="not-found">
      <div className="section-wrap">
        <Brand />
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
