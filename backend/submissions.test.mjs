import assert from "node:assert/strict";
import test from "node:test";
import { handler, validateSubmission } from "./submissions.mjs";
import { POST as vercelJoin } from "../api/join.mjs";

test("valid join submissions pass server-side validation", () => {
  assert.equal(validateSubmission("join", {
    name: "Student",
    email: "student@example.edu",
    rollNumber: "PPG-001",
    department: "Engineering",
    year: "1",
    interests: ["Cloud fundamentals"],
  }), null);
});

test("invalid email and honeypot values are rejected", () => {
  assert.ok(validateSubmission("newsletter", { email: "not-an-email" }));
  assert.ok(validateSubmission("contact", {
    name: "Bot",
    email: "bot@example.edu",
    message: "Spam",
    website: "https://spam.example",
  }));
});

test("projects require a secure URL", () => {
  assert.ok(validateSubmission("projects", {
    projectName: "Demo",
    description: "A student project",
    url: "http://example.com",
    email: "student@example.edu",
  }));
});

test("valid submissions fail explicitly until a delivery adapter is configured", async () => {
  const result = await handler({
    rawPath: "/api/newsletter",
    requestContext: { http: { method: "POST" } },
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email: "student@example.edu" }),
  });
  assert.equal(result.statusCode, 503);
  assert.match(JSON.parse(result.body).error, /not configured/);
});

test("Vercel function route forwards validated join requests", async () => {
  const preflight = await vercelJoin(new Request("https://site.test/api/join", {
    method: "OPTIONS",
  }));
  assert.equal(preflight.status, 204);
  assert.equal(await preflight.text(), "");

  const result = await vercelJoin(new Request("https://site.test/api/join", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: "Student",
      email: "student@example.edu",
      rollNumber: "PPG-001",
      department: "Engineering",
      year: "1",
    }),
  }));
  assert.equal(result.status, 503);
  assert.match((await result.json()).error, /not configured/);
});
