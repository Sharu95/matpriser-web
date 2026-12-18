// @ts-check
import { defineConfig } from "astro/config";

// Production: https://www.matpriser.io. For a preview under a sub-path, set SITE_URL and BASE_PATH
// (for example SITE_URL=https://sharanankulam.com BASE_PATH=/matpriser-web).
const site = process.env.SITE_URL || "https://www.matpriser.io";
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "ignore",
  build: { format: "directory" },
});
