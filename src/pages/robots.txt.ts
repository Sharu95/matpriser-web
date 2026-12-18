import type { APIRoute } from "astro";
import { withBase } from "@/i18n";

// Search and AI answer crawlers are named explicitly so the policy reads as a deliberate opt-in.
const CRAWLERS = [
  "Googlebot",
  "Bingbot",
  "Applebot",
  "DuckDuckBot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "MistralAI-User",
];

export const GET: APIRoute = ({ site }) => {
  const groups = [...CRAWLERS, "*"].map((agent) => `User-agent: ${agent}\nAllow: /`).join("\n\n");
  const body = `${groups}\n\nSitemap: ${new URL(withBase("/sitemap.xml"), site).href}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain" } });
};
