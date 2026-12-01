import { useState } from "react";
import { PILLARS } from "../data/site.js";

async function postForm(path, values) {
  const response = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  if (!response.ok) {
    throw new Error(
      response.status === 404 || response.status === 405
        ? "Submission service is not configured yet."
        : "Your submission could not be sent. Please try again later.",
    );
  }
}

export function JoinForm() {
  const [status, setStatus] = useState("");

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    values.interests = new FormData(form).getAll("interests");
    if (values.website) return;

    try {
      await postForm("/api/join", values);
      form.reset();
      setStatus("Thanks! Your interest has been received.");
    } catch (error) {
      setStatus(`${error.message} You can join the WhatsApp community below.`);
    }
  }

  return (
    <form className="contact-form join-form" onSubmit={submit}>
      <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      <label>Roll number<input name="rollNumber" required maxLength={40} /></label>
      <label>Department<input name="department" required maxLength={100} /></label>
      <label>
        Year
        <select name="year" required defaultValue="">
          <option value="" disabled>Select your year</option>
          {["1", "2", "3", "4", "Other"].map((year) => (
            <option key={year} value={year}>{year === "Other" ? year : `Year ${year}`}</option>
          ))}
        </select>
      </label>
      <fieldset className="interest-options">
        <legend>What are you interested in?</legend>
        {PILLARS.map((pillar) => (
          <label key={pillar.title}>
            <input type="checkbox" name="interests" value={pillar.title} />
            {pillar.title}
          </label>
        ))}
      </fieldset>
      <label className="honeypot" aria-hidden="true">
        Website<input name="website" tabIndex="-1" autoComplete="off" />
      </label>
      <button className="button-dark" type="submit">Send interest</button>
      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  );
}

export function NewsletterForm() {
  const [status, setStatus] = useState("");

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    if (values.website) return;

    try {
      await postForm("/api/newsletter", values);
      form.reset();
      setStatus("You’re on the list. We’ll be in touch.");
    } catch (error) {
      setStatus(`${error.message} Join the WhatsApp community for updates.`);
    }
  }

  return (
    <form className="newsletter-form" onSubmit={submit}>
      <label className="sr-only" htmlFor="newsletter-email">Email address for updates</label>
      <input id="newsletter-email" name="email" type="email" required maxLength={254} placeholder="you@example.com" />
      <label className="honeypot" aria-hidden="true">
        Website<input name="website" tabIndex="-1" autoComplete="off" />
      </label>
      <button className="button-dark" type="submit">Notify me</button>
      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  );
}

export function ProjectSubmissionForm() {
  const [status, setStatus] = useState("");

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    if (values.website) return;

    try {
      await postForm("/api/projects", values);
      form.reset();
      setStatus("Thanks! Your project submission has been received.");
    } catch (error) {
      setStatus(`${error.message} Please contact the group to share your project.`);
    }
  }

  return (
    <form className="contact-form project-form" onSubmit={submit}>
      <label>Project name<input name="projectName" required maxLength={120} /></label>
      <label>Project description<textarea name="description" rows="4" required maxLength={2000} /></label>
      <label>Repository or demo URL<input name="url" type="url" required maxLength={500} placeholder="https://" /></label>
      <label>Contact email<input name="email" type="email" required maxLength={254} /></label>
      <label className="honeypot" aria-hidden="true">
        Website<input name="website" tabIndex="-1" autoComplete="off" />
      </label>
      <button className="button-dark" type="submit">Submit project</button>
      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  );
}
