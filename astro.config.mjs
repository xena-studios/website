// xenastudios.co: one static page, built to dist/ and served by a Cloudflare Worker with
// static assets only (wrangler.jsonc). No client JavaScript.
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://xenastudios.co",
  // public/_headers allows styles only from files, so none are inlined.
  build: { inlineStylesheets: "never", format: "directory" },
  devToolbar: { enabled: false },
  // The CSP allows fonts only from files: never inline one as a data: URL.
  vite: { build: { assetsInlineLimit: 0 } },
});
