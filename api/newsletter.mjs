import { createVercelSubmissionHandler } from "../backend/vercel-submission.mjs";

export const { POST, OPTIONS, GET } = createVercelSubmissionHandler("/api/newsletter");
