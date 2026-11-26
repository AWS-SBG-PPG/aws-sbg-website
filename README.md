# AWS Student Builder Group

React and Vite frontend for the AWS Student Builder Group at PPG Institute of Technology.

## Development

```sh
npm install
npm run dev
```

Create a production build with `npm run build`, or preview it with
`npm run preview`.

The homepage reads its events, community updates, and AI news from the site API:

- `GET /api/events` returns `{ "events": [] }`
- `GET /api/updates` returns `{ "updates": [] }`
- `GET /api/ai-news?limit=9` returns `{ "items": [], "hasMore": false }`

The API service must be available at the same origin when running the site.
