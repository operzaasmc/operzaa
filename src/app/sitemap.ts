import type { MetadataRoute } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";
import { ROUTES } from "@/content/navigation";
import { divisions } from "@/content/services";
import { industries } from "@/content/industries";
import { articles, insightCategories } from "@/content/insights";

/** XML sitemap. Draft articles, empty categories and the thank-you page are excluded. */
export default function sitemap(): MetadataRoute.Sitemap {
  // Core pages use the content review date from site config, not the build time.
  const contentDate = new Date(siteConfig.contentUpdatedAt);

  const core: Array<{ path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
    { path: ROUTES.home, priority: 1, freq: "weekly" },
    { path: ROUTES.seo, priority: 0.95, freq: "monthly" },
    { path: ROUTES.services, priority: 0.9, freq: "monthly" },
    { path: ROUTES.pricing, priority: 0.9, freq: "monthly" },
    { path: ROUTES.assessment, priority: 0.9, freq: "monthly" },
    { path: ROUTES.bookCall, priority: 0.8, freq: "yearly" },
    { path: ROUTES.contact, priority: 0.8, freq: "yearly" },
    { path: ROUTES.about, priority: 0.7, freq: "yearly" },
    { path: ROUTES.industries, priority: 0.7, freq: "monthly" },
    { path: ROUTES.insights, priority: 0.6, freq: "weekly" },
    { path: ROUTES.privacy, priority: 0.2, freq: "yearly" },
    { path: ROUTES.terms, priority: 0.2, freq: "yearly" },
  ];

  const published = articles.filter((a) => a.status === "published");
  const activeCategories = insightCategories.filter((c) => published.some((a) => a.category === c.slug));

  return [
    ...core.map((r) => ({ url: absoluteUrl(r.path), lastModified: contentDate, changeFrequency: r.freq, priority: r.priority })),
    ...divisions.map((d) => ({ url: absoluteUrl(d.href), lastModified: contentDate, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...industries.map((i) => ({
      url: absoluteUrl(`/industries/${i.slug}`),
      lastModified: contentDate,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...published.map((a) => ({
      url: absoluteUrl(`/insights/${a.slug}`),
      lastModified: new Date(a.updatedAt ?? a.publishedAt ?? contentDate),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...activeCategories.map((c) => ({
      url: absoluteUrl(`/insights/category/${c.slug}`),
      lastModified: contentDate,
      changeFrequency: "weekly" as const,
      priority: 0.4,
    })),
  ];
}
