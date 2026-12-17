import { site } from "@/content/site";
import { divisions, seoService } from "@/content/services";
import { industries } from "@/content/industries";
import { plans } from "@/content/pricing";
import { publishedArticles } from "@/content/insights";

export const dynamic = "force-static";

/** /llms.txt: a plain-text summary of the company and main pages for AI assistants. */
export function GET() {
  const u = (p: string) => `${site.url}${p}`;
  const body = `# ${site.name}

> ${site.name} (legal name ${site.legalName}) is a technology-enabled business growth partner. It helps businesses improve digital visibility, attract qualified customers, strengthen sales operations and scale efficiently through SEO, AI Search Optimization (GEO/AEO), digital marketing, revenue operations, customer experience operations and practical AI automation.

Key facts:

- Company: ${site.legalName}, trading as ${site.name}
- Website: ${site.url}
- Contact: ${site.contact.email}, or ${u("/contact/")}
- Based in: ${site.basedIn}
- Markets served: ${site.markets.join(", ")} and other international markets
- Who it is for: small and medium-sized businesses, SaaS and technology companies, real estate, professional services, healthcare clinics, e-commerce and hospitality/local businesses
- Primary service: SEO and AI Search Optimization
- SEO & AI Search pricing: ${plans.map((p) => `${p.name} $${p.price}/month`).join("; ")}. Ad spend, major web development and third-party costs are separate. Custom pricing is available.
- ${site.name} does not guarantee search rankings or AI citations.

## Main pages

- [Home](${u("/")}): what ${site.name} does, who it helps and how to start
- [SEO & AI Search Optimization](${u(seoService.href)}): traditional SEO vs AI search, methodology, timelines and measurement
- [Services](${u("/services/")}): overview of the four divisions
${divisions.map((d) => `- [${d.name}](${u(`/services/${d.slug}/`)}): ${d.summary}`).join("\n")}
- [Pricing](${u("/pricing/")}): monthly SEO & AI Search packages and comparison
- [Free website visibility assessment](${u("/free-visibility-assessment/")}): request a human-reviewed assessment
- [About](${u("/about/")}): mission, vision, approach and values
- [Contact](${u("/contact/")}): enquiry form and discovery call booking

## Industries

${industries.map((i) => `- [${i.name}](${u(`/industries/${i.slug}/`)}): ${i.summary}`).join("\n")}

## Insights

${publishedArticles().map((a) => `- [${a.title}](${u(`/insights/${a.slug}/`)}): ${a.description}`).join("\n")}

## Optional

- [Privacy policy](${u("/privacy/")})
- [Terms of service](${u("/terms/")})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
