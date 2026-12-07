// @ts-check
import { defineConfig } from "astro/config";

// Preview: https://sharanankulam.com/matpriser-web (project page under the user site).
// Production on www.matpriser.io: set SITE_URL=https://www.matpriser.io and BASE_PATH=/ , and add public/CNAME.
const site = process.env.SITE_URL || "https://sharanankulam.com";
const base = process.env.BASE_PATH || "/matpriser-web";

export default defineConfig({
  site,
  base,
  trailingSlash: "ignore",
  build: { format: "directory" },
});
