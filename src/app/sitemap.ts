import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { divisions, seoService } from "@/content/services";
import { industries } from "@/content/industries";
import { publishedArticles, categories } from "@/content/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${site.url}${p}`;
  const lastModified = new Date();
  const published = publishedArticles();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: u(path),
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "weekly"),
    page(seoService.href, 0.95),
    page("/services/", 0.9),
    ...divisions.map((d) => page(`/services/${d.slug}/`, 0.8)),
    page("/pricing/", 0.9),
    page("/free-visibility-assessment/", 0.9),
    page("/industries/", 0.7),
    ...industries.map((i) => page(`/industries/${i.slug}/`, 0.7)),
    page("/about/", 0.6),
    page("/contact/", 0.8),
    page("/insights/", 0.6, "weekly"),
    ...categories.filter((c) => published.some((a) => a.category === c.slug)).map((c) => page(`/insights/category/${c.slug}/`, 0.4, "weekly")),
    ...published.map((a) => ({ url: u(`/insights/${a.slug}/`), lastModified: new Date(a.date), changeFrequency: "yearly" as const, priority: 0.5 })),
    page("/privacy/", 0.2, "yearly"),
    page("/terms/", 0.2, "yearly"),
  ];
}
