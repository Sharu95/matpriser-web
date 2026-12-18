import type { APIRoute } from "astro";
import { LANGS, route, type PageKey } from "@/i18n";
import { TOPIC_KEYS } from "@/i18n/topics";

const PAGES: PageKey[] = ["home", ...TOPIC_KEYS, "help", "privacy", "press"];

export const GET: APIRoute = ({ site }) => {
  const urls = LANGS.flatMap((lang) =>
    PAGES.map((page) => {
      const links = LANGS.map(
        (alt) => `    <xhtml:link rel="alternate" hreflang="${alt}" href="${new URL(route(alt, page), site).href}"/>`,
      ).join("\n");
      return `  <url>\n    <loc>${new URL(route(lang, page), site).href}</loc>\n${links}\n  </url>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
};
