import { persistSubmission } from "./submission-adapter.mjs";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 10_000;
const SUBMISSION_FIELDS = {
  join: ["name", "email", "rollNumber", "department", "year", "interests"],
  contact: ["name", "email", "message"],
  newsletter: ["email"],
  projects: ["projectName", "description", "url", "email"],
};

function response(statusCode, body) {
  return {
    statusCode,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "access-control-allow-origin": process.env.ALLOWED_ORIGIN || "*",
      "access-control-allow-headers": "content-type",
      "access-control-allow-methods": "POST, OPTIONS",
    },
    body: statusCode === 204 ? "" : JSON.stringify(body),
  };
}

function isText(value, maxLength) {
  return typeof value === "string" && value.trim().length > 0 && value.length <= maxLength;
}

function isEmail(value) {
  return isText(value, 254) && EMAIL_PATTERN.test(value);
}

export function validateSubmission(kind, values) {
  if (!values || typeof values !== "object" || Array.isArray(values)) {
    return "Invalid submission.";
  }
  if (typeof values.website === "string" && values.website.trim()) {
    return "Invalid submission.";
  }

  if (kind === "join") {
    const validInterests = values.interests === undefined
      || (Array.isArray(values.interests)
        && values.interests.length <= 6
        && values.interests.every((item) => isText(item, 80)));
    if (
      !isText(values.name, 100)
      || !isEmail(values.email)
      || !isText(values.rollNumber, 40)
      || !isText(values.department, 100)
      || !["1", "2", "3", "4", "Other"].includes(values.year)
      || !validInterests
    ) {
      return "Check the required fields and try again.";
    }
    return null;
  }

  if (kind === "contact") {
    if (
      !isText(values.name, 100)
      || !isEmail(values.email)
      || !isText(values.message, 2_000)
    ) {
      return "Check the required fields and try again.";
    }
    return null;
  }

  if (kind === "newsletter") {
    return isEmail(values.email) ? null : "Enter a valid email address.";
  }

  if (kind === "projects") {
    let validUrl = false;
    try {
      validUrl = new URL(values.url).protocol === "https:";
    } catch {
      validUrl = false;
    }
    if (
      !isText(values.projectName, 120)
      || !isText(values.description, 2_000)
      || !validUrl
      || !isEmail(values.email)
    ) {
      return "Check the required fields and try again.";
    }
    return null;
  }

  return "Unknown submission type.";
}

export async function handler(event) {
  const method = event.requestContext?.http?.method || event.httpMethod;
  if (method === "OPTIONS") return response(204, {});
  if (method !== "POST") return response(405, { error: "Method not allowed." });

  const path = event.rawPath || event.path || "";
  const kind = {
    "/api/join": "join",
    "/api/contact": "contact",
    "/api/newsletter": "newsletter",
    "/api/projects": "projects",
  }[path];
  if (!kind) return response(404, { error: "Endpoint not found." });

  const contentType = Object.entries(event.headers || {})
    .find(([name]) => name.toLowerCase() === "content-type")?.[1] || "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return response(415, { error: "Content-Type must be application/json." });
  }

  const body = event.isBase64Encoded
    ? Buffer.from(event.body || "", "base64").toString("utf8")
    : event.body || "";
  if (Buffer.byteLength(body, "utf8") > MAX_BODY_BYTES) {
    return response(413, { error: "Submission is too large." });
  }

  let values;
  try {
    values = JSON.parse(body);
  } catch {
    return response(400, { error: "Request body must be valid JSON." });
  }

  const validationError = validateSubmission(kind, values);
  if (validationError) return response(400, { error: validationError });

  const submission = Object.fromEntries(
    SUBMISSION_FIELDS[kind]
      .filter((field) => values[field] !== undefined)
      .map((field) => [
        field,
        typeof values[field] === "string" ? values[field].trim() : values[field],
      ]),
  );

  try {
    await persistSubmission(kind, submission);
    return response(202, { message: "Submission received." });
  } catch (error) {
    if (error?.code === "INTEGRATION_NOT_CONFIGURED") {
      return response(503, { error: "Submission delivery is not configured." });
    }
    console.error(`Submission integration failed for ${kind}.`);
    return response(500, { error: "Submission could not be processed." });
  }
}
