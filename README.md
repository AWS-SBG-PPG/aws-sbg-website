# AWS Student Builder Group — PPG Institute of Technology

Responsive React + Vite website for the newly formed student group. The
existing visual design is preserved; the new sections use the site's current
palette and typography. Events, team members, and posts are local data, so
unannounced activities are shown as coming soon rather than presented as past
events.

## Run locally

```sh
cd aws-sbg-website
npm ci
npm run dev
```

Create and preview a production build:

```sh
npm run build
npm run preview
```

## Update site content

- Replace launch placeholders, inauguration details, the registration URL,
  group contacts, social URLs, and approved college copy in
  `src/data/site.js`.
- Add only confirmed events to `src/data/events.js`. Each event should include
  a unique `id`, an ISO 8601 `date`, a `title`, and optional `description`,
  `venue`, `online`, `tags`, and `registrationUrl` values.
- Replace the two leadership records in `src/data/site.js`; edit the roster in
  `src/data/team.js` when adding other members. Use consented photos and
  approved social links.
- Add welcome/blog entries in `src/data/posts.js` with a unique `slug`, title,
  excerpt, reading time, tags, and original article paragraphs in `body`.
- Add approved photo records to `src/data/gallery.js` with `src`, descriptive
  `alt` text, and an optional `caption`; the gallery lightbox is enabled as
  soon as photos are added.
- Set an approved Google Maps embed URL in `src/data/site.js` when the college
  location is confirmed.
- The website logo and favicon are in `public/aws-sbg-logo.jpeg`. Keep an
  original group mark; do not use AWS branding without authorization.
- Update the CSS variables near the top of `src/styles.css` to change the
  palette. The current light/purple UI is intentionally retained.

## Forms and integrations

The join, contact, newsletter, and project forms perform browser-side required
field, email, URL, and length validation and include honeypot fields. They send
JSON to these same-origin endpoints:

- `POST /api/join`
- `POST /api/contact`
- `POST /api/newsletter`
- `POST /api/projects`

`backend/submissions.mjs` contains the server-side validation core and
API-Gateway-compatible handler; the Vercel `api/*.mjs` functions adapt the
same handler to Vercel's Web Request/Response interface. Both enforce
request-size limits and field validation. `backend/submission-adapter.mjs`
intentionally returns an explicit 503 until an approved Sheets, DynamoDB, or
SES adapter is configured. Before
collecting personal information, add API Gateway throttling and spam
protection, configure a specific allowed origin, and implement the chosen
storage/delivery adapter. Until configured, the forms report that delivery is
unavailable; they do not show a false success message. Do not store credentials
in frontend code.

Run the API handler's validation tests with `npm test`.

## SEO and launch checklist

- Set `publicBaseUrl` in `src/data/site.js` or configure the
  `VITE_SITE_URL` build environment variable to the final HTTPS website origin.
  The production build then emits `sitemap.xml` and `robots.txt`. Without a
  confirmed domain, those files are intentionally not generated.
- Update the page title, description, social preview image, college location,
  legal/privacy wording, and map link when approved details are available.
- Replace every `REPLACE ME` value, check the LinkedIn/other social URLs, and
  confirm event date, local time zone, venue, agenda, membership cost, and
  registration destination.
- No analytics or tracking is enabled by default.

## Deploy to Vercel

The Vercel project configuration is in `vercel.json`. This repository contains
an unrelated root-level `package.json`, so set the Vercel **Root Directory** to
`aws-sbg-website` when importing the repository. Vercel will then use the
site's lockfile, build command, and `dist` output directory. The Vercel
functions under `api/` expose the join, contact, newsletter, and project
endpoints; the SPA rewrite deliberately excludes `/api/*`.

1. Import the repository in Vercel and set **Root Directory** to
   `aws-sbg-website`.
2. Keep the Vite framework preset and the settings from `vercel.json`
   (`npm ci`, `npm run build`, output `dist`).
3. Set `VITE_SITE_URL` to the production HTTPS origin. Set `ALLOWED_ORIGIN` to
   the same origin when configuring the form API.
4. Deploy and test the homepage, an unknown path (404), and each `/api/*`
   endpoint. The API intentionally responds that delivery is not configured
   until `backend/submission-adapter.mjs` is connected to an approved provider.

## Deploy to AWS Amplify Hosting

The repository-root `amplify.yml` builds the Vite app in `aws-sbg-website` and
publishes its `dist` directory.

1. Push the repository to a Git provider and choose **New app → Host web app**
   in AWS Amplify.
2. Select the repository and branch. Amplify will detect the root
   `amplify.yml`; verify the app root is `aws-sbg-website`.
3. Add `VITE_SITE_URL` in the Amplify build environment variables before the
   first production build.
4. Deploy, then use **Domain management** to attach the approved custom domain
   and enable HTTPS.
5. Connect the form endpoints to a separately deployed backend and configure
   the necessary Amplify rewrites before enabling the forms for real users.

## Accessibility

The site supports keyboard navigation, visible focus, native FAQ disclosure
controls, labeled form fields, responsive layouts, and reduced-motion
preferences. Verify contrast and content with the college before launch.
