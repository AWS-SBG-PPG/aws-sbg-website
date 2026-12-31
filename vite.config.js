import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { SITE } from "./src/data/site.js";
import { EVENTS } from "./src/data/events.js";

function getSiteUrl() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const baseUrl = process.env.VITE_SITE_URL || (host && `https://${host}`) || SITE.publicBaseUrl;
  if (!baseUrl) return "";

  try {
    const parsedUrl = new URL(baseUrl);
    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      throw new Error("Unsupported site URL protocol.");
    }
    return parsedUrl.origin;
  } catch {
    throw new Error("VITE_SITE_URL must be a valid absolute HTTP(S) URL.");
  }
}

function seoFiles() {
  return {
    name: "site-seo-files",
    apply: "build",
    transformIndexHtml(html) {
      const siteUrl = getSiteUrl();
      if (!siteUrl) return html;
      return html
        .replaceAll('content="/ppgit-link-preview.jpg"', `content="${siteUrl}/ppgit-link-preview.jpg"`)
        .replace(
          "</head>",
          `  <link rel="canonical" href="${siteUrl}/" />\n  </head>`,
        );
    },
    generateBundle() {
      const siteUrl = getSiteUrl();
      if (!siteUrl) return;

      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        `  <url><loc>${siteUrl}/</loc></url>`,
        ...EVENTS
          .filter((event) => event.slug)
          .map((event) => `  <url><loc>${siteUrl}/events/${encodeURIComponent(event.slug)}</loc></url>`),
        "</urlset>",
      ].join("\n");
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap });
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), seoFiles()],
});
