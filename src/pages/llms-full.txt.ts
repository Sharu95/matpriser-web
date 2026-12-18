import type { APIRoute } from "astro";
import { llmsFull } from "@/seo/llms";

export const GET: APIRoute = ({ site }) =>
  new Response(llmsFull(site!), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
