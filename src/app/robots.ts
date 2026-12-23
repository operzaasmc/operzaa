import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";

/**
 * robots.txt
 * All crawlers, including AI search crawlers, are allowed by default because
 * visibility in AI-powered search is a business goal for OPERZAA.
 * To restrict a specific crawler (e.g. a model-training bot), add a rule such as:
 *   { userAgent: "ExampleTrainingBot", disallow: "/" }
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl("/"),
  };
}
