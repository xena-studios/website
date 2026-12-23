// xenastudios.co: the home page and a 404, built to static files in dist/ and served by a
// Cloudflare Worker with static assets only (wrangler.jsonc). No client JavaScript.
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://xenastudios.co",
  output: "static",
  trailingSlash: "ignore",
  // Hashed build files go in /assets (cached forever by public/_headers). Styles are files,
  // never inlined, since the CSP's style-src is 'self'.
  build: { assets: "assets", inlineStylesheets: "never", format: "directory" },
  devToolbar: { enabled: false },
  vite: {
    // Fonts are files, not data: URLs, since the CSP's font-src is 'self'.
    build: { assetsInlineLimit: 0 },
  },
});
