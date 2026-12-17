import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Search engines and AI assistants are explicitly welcome to read and cite this site.
const AI_AGENTS = [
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
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_AGENTS, allow: "/" },
      { userAgent: "*", allow: "/", disallow: ["/thank-you/"] },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
