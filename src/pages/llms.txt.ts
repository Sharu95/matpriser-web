import type { APIRoute } from "astro";
import { llmsSummary } from "@/seo/llms";

export const GET: APIRoute = ({ site }) =>
  new Response(llmsSummary(site!), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
