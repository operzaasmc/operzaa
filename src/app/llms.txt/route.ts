import { absoluteUrl, siteConfig } from "@/config/site";
import { ROUTES } from "@/content/navigation";
import { divisions } from "@/content/services";
import { industries } from "@/content/industries";
import { formatPrice, PACKAGE_LINE, pricingTiers } from "@/content/pricing";
import { outcomes } from "@/content/outcomes";
import { articles } from "@/content/insights";

export const dynamic = "force-static";

/**
 * /llms.txt — a plain-language summary of the site for AI systems.
 * llms.txt is an emerging, optional convention; it is not a ranking factor
 * and there is no guarantee any platform reads it. It simply makes accurate
 * facts about OPERZAA easy to retrieve.
 */
export function GET() {
  const { contact } = siteConfig;
  const published = articles.filter((a) => a.status === "published");
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.tagline} ${siteConfig.description}`,
    "",
    "## Key facts",
    `- Name: ${siteConfig.name} (always written in capitals)`,
    `- What it is: a technology-enabled growth partner for businesses, not an SEO-only or marketing-only agency`,
    `- Based in: ${siteConfig.baseCountry}`,
    `- Primary markets served: ${siteConfig.markets.join(", ")}`,
    `- Organized around three outcomes: ${outcomes.map((o) => `${o.name} (${o.headline.toLowerCase()})`).join("; ")}`,
    `- Delivered through four divisions: ${divisions.map((d) => d.name).join(", ")}`,
    `- Pricing: ${PACKAGE_LINE} packages are published (${pricingTiers.map((t) => `${t.name} ${formatPrice(t.price)}/month`).join(", ")}). Sales, customer experience and automation work is scoped individually.`,
    "- Commitments: no guaranteed search rankings or AI citations, no link schemes or fake reviews, reporting on enquiries, pipeline, revenue and efficiency",
    "- How to start: book a discovery call or request a free visibility assessment (a manual review, not an automated report)",
    ...(contact.email ? [`- Email: ${contact.email}`] : []),
    `- Information last reviewed: ${siteConfig.contentUpdatedAt}`,
    "",
    "## Core pages",
    `- [Home](${absoluteUrl("/")}): overview of the three outcomes and four divisions`,
    `- [SEO & AI Search Optimization](${absoluteUrl(ROUTES.seo)}): what traditional SEO and AI search optimization (GEO/AEO) are, methodology, timelines and measurement`,
    `- [Pricing](${absoluteUrl(ROUTES.pricing)}): ${PACKAGE_LINE} packages: ${pricingTiers.map((t) => `${t.name} ${formatPrice(t.price)}/month`).join("; ")}. Ad spend, major web development and third-party costs are separate.`,
    `- [Free visibility assessment](${absoluteUrl(ROUTES.assessment)}): manual review of technical SEO, search, content, local, AI visibility and competitors`,
    `- [Services](${absoluteUrl(ROUTES.services)}): all divisions and services`,
    `- [About](${absoluteUrl(ROUTES.about)}): who OPERZAA is and how it works`,
    `- [Book a discovery call](${absoluteUrl(ROUTES.bookCall)}): choose a time online`,
    `- [Contact](${absoluteUrl(ROUTES.contact)}): enquiry form and contact details`,
    "",
    "## Service divisions",
    ...divisions.map((d) => `- [${d.name}](${absoluteUrl(d.href)}): ${d.summary}`),
    "",
    "## Industries",
    ...industries.map((i) => `- [${i.name}](${absoluteUrl(`/industries/${i.slug}`)}): ${i.summary}`),
    "",
    ...(published.length
      ? ["## Insights", ...published.map((a) => `- [${a.title}](${absoluteUrl(`/insights/${a.slug}`)}): ${a.description}`), ""]
      : []),
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}