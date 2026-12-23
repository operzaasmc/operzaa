import Link from "next/link";
import { Aurora } from "@/components/ui/Aurora";
import {
  Ban,
  BarChart3,
  Bot,
  Building2,
  Check,
  Code2,
  FileSearch,
  KeyRound,
  MapPin,
  Minus,
  Newspaper,
  PenLine,
  Radar,
  Search,
  Sparkles,
  Telescope,
  Wrench,
} from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { FAQList } from "@/components/sections/FAQ";
import { CheckList } from "@/components/sections/Cards";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Eyebrow, SectionHeading } from "@/components/ui/Typography";
import { JsonLd } from "@/components/seo/JsonLd";
import { contactHref, PRIMARY_CTA, ROUTES, SECONDARY_CTA } from "@/content/navigation";
import { formatPrice, PACKAGE_LINE, pricingTiers } from "@/content/pricing";
import type { FAQItem } from "@/content/types";
import { buildMetadata, serviceSchema } from "@/lib/seo";
import { cn } from "@/lib/utils";

const PATH = ROUTES.seo;

export const metadata = buildMetadata({
  title: "SEO & AI Search Optimization (GEO / AEO) Services",
  description:
    "SEO and AI Search Optimization from OPERZAA: get found on Google and become easier for ChatGPT, Perplexity and Google's AI features to understand and cite.",
  path: PATH,
});

/* ─────────────────────────── Content ─────────────────────────── */

const landscape = [
  { name: "Google Search & Maps", shows: "Ranked results, local pack, rich results", layer: "SEO" },
  { name: "Google AI Overviews & AI Mode", shows: "AI-generated summaries with source links", layer: "SEO + AI" },
  { name: "ChatGPT search", shows: "Conversational answers, often with sources", layer: "AI" },
  { name: "Perplexity", shows: "Answers with cited sources", layer: "AI" },
  { name: "Microsoft Copilot & Bing", shows: "AI answers alongside search results", layer: "SEO + AI" },
];

const comparison = [
  {
    label: "Primary goal",
    seo: "Rank your pages in search results for relevant queries",
    ai: "Be understood accurately and referenced in AI-generated answers",
  },
  {
    label: "Where it shows up",
    seo: "Google, Bing, map results, rich results",
    ai: "ChatGPT, Perplexity, Copilot, Google AI Overviews and AI Mode",
  },
  {
    label: "Key levers",
    seo: "Technical health, relevant content, links and authority, local signals",
    ai: "Entity clarity, answer-ready content, consistent facts across the web, credible mentions",
  },
  {
    label: "How it's measured",
    seo: "Impressions, clicks, rankings, organic traffic, conversions",
    ai: "Presence and accuracy across a sampled set of prompts, citations, AI referral traffic",
  },
  {
    label: "Shared foundation",
    seo: "Crawlable, fast, well-structured website with genuinely useful content",
    ai: "The same, because AI search experiences rely on the web and search indexes",
  },
];

const deliverables = [
  { icon: Wrench, title: "Technical SEO audit & fixes", description: "Crawlability, indexing, site speed, Core Web Vitals, mobile usability, redirects, duplication and internal linking." },
  { icon: KeyRound, title: "Keyword & question research", description: "The searches and questions that signal buying intent, mapped to the pages that should answer them." },
  { icon: FileSearch, title: "On-page optimization", description: "Titles, headings, copy, internal links and calls to action, improved for people and search engines." },
  { icon: PenLine, title: "Content strategy & production", description: "Service pages, guides, comparisons and FAQs that answer real buyer questions clearly and accurately." },
  { icon: MapPin, title: "Local SEO", description: "Google Business Profile optimization, location pages, local citations and review-response processes." },
  { icon: Code2, title: "Structured data & entity optimization", description: "Accurate schema markup and consistent business facts so machines can interpret who you are and what you do." },
  { icon: Radar, title: "AI visibility baseline & monitoring", description: "We track how AI platforms describe you and your competitors across a defined set of buyer prompts." },
  { icon: Newspaper, title: "Digital PR & authority building", description: "Relevant mentions and links from reputable sources. No paid link schemes or private blog networks." },
  { icon: Telescope, title: "Competitor research", description: "Where competitors are visible and you aren't, and the realistic opportunities to close the gap." },
  { icon: BarChart3, title: "Reporting & strategy", description: "Monthly reporting in plain language: what we did, what changed, what it means, and what comes next." },
];

const phases = [
  {
    when: "Weeks 1–2",
    title: "Discover & audit",
    points: ["Goals, audience and competitor review", "Technical and content audit", "Search and AI visibility baseline"],
  },
  {
    when: "Weeks 2–6",
    title: "Fix the foundations",
    points: ["Priority technical fixes", "On-page optimization of key pages", "Structured data and business facts"],
  },
  {
    when: "Months 2–4",
    title: "Build relevance",
    points: ["Content plan delivered in priority order", "Answer-ready service and FAQ content", "Local SEO improvements"],
  },
  {
    when: "Months 3–6+",
    title: "Grow authority",
    points: ["Digital PR and relevant mentions", "Competitor gap content", "Expanded GEO / AEO work"],
  },
  {
    when: "Ongoing",
    title: "Measure & refine",
    points: ["Monthly reporting", "AI visibility re-sampling", "Strategy adjusted on evidence"],
  },
];

const expectations = [
  {
    when: "Month 1",
    text: "You receive audit findings and a prioritized plan. Critical technical fixes begin and we establish your search and AI visibility baseline.",
  },
  {
    when: "Months 2–3",
    text: "Foundations are in place. Early movement in impressions and longer-tail searches is common, though not guaranteed, and varies by site.",
  },
  {
    when: "Months 4–6",
    text: "Content and authority work starts to compound. Trends in organic traffic, enquiries and AI visibility become clearer.",
  },
  {
    when: "6–12 months",
    text: "In competitive markets, this is typically when the most meaningful gains become visible. SEO is a long-term investment.",
  },
];

const wontPromise = [
  "Guaranteed #1 rankings",
  "Guaranteed mentions or citations in ChatGPT or any AI platform",
  "Overnight results",
  "Fixed quotas of backlinks or articles regardless of quality",
  "Tactics that breach search engine guidelines",
];

const measurement = [
  {
    title: "Search visibility",
    icon: Search,
    items: [
      "Impressions and clicks (Google Search Console)",
      "Rankings for agreed priority searches",
      "Organic sessions and landing pages",
      "Local pack and map visibility",
      "Technical health and Core Web Vitals",
    ],
  },
  {
    title: "AI search visibility",
    icon: Sparkles,
    items: [
      "Presence across a defined set of buyer prompts",
      "Accuracy of how your business is described",
      "Citations and links to your website",
      "Referral traffic from AI platforms, where identifiable",
      "Share of mentions versus key competitors",
    ],
  },
  {
    title: "Business outcomes",
    icon: BarChart3,
    items: [
      "Enquiries and conversions from organic search",
      "Lead quality, with your sales team's feedback",
      "Revenue attribution, where your data allows",
      "Cost per acquisition compared with paid channels",
    ],
  },
];

const whyUs = [
  { title: "SEO and AI search, one strategy", text: "We plan both together so your investment builds one set of compounding assets." },
  { title: "Senior thinking, practical delivery", text: "Strategy is tied to commercial priorities, and implementation is done properly, not just recommended." },
  { title: "Honest about uncertainty", text: "AI search is evolving quickly. We tell you what is known, what is likely, and what is still speculation." },
  { title: "Built to grow with you", text: "When search creates demand, our sales, support and automation teams can help you handle it." },
];

const seoFaqs: FAQItem[] = [
  {
    question: "What's the difference between GEO, AEO and AI Search Optimization?",
    answer:
      "They describe overlapping ideas. Generative Engine Optimization (GEO) focuses on visibility in AI-generated answers; Answer Engine Optimization (AEO) focuses on providing direct, well-structured answers that search and AI systems can use. We use AI Search Optimization as the umbrella term for both.",
  },
  {
    question: "Can you get my business recommended by ChatGPT?",
    answer:
      "No one can guarantee that. AI platforms decide what to include in their answers, and responses vary by prompt and user. What we can do is improve the signals these systems rely on: accessible, clear, accurate information about your business, useful content and credible third-party mentions. Then we track whether your visibility improves.",
  },
  {
    question: "Does AI Search Optimization replace SEO?",
    answer:
      "No. AI Search Optimization is an additional layer built on top of technical SEO and quality content. Many AI search experiences retrieve information from the web and search indexes, so weak SEO foundations limit what AI optimization can achieve.",
  },
  {
    question: "Should we allow or block AI crawlers?",
    answer:
      "It depends on your goals. Several AI companies operate different crawlers for search features and for model training, and they can often be controlled separately. We'll review your current robots.txt and CDN settings and explain the trade-offs so you can make an informed decision.",
  },
  {
    question: "Does structured data guarantee rich results or AI citations?",
    answer:
      "No. Structured data helps search engines and other systems interpret your content, but platforms decide whether to display rich results or reference a source. We only add markup that accurately reflects visible content.",
  },
  {
    question: "Do you need access to our website?",
    answer:
      "To implement changes, yes, usually editor or developer access to your CMS, plus Google Search Console and analytics. If you have your own developers, we can provide clear specifications for them instead.",
  },
  {
    question: "How do you build links and authority?",
    answer:
      "Through relevant, legitimate activity: digital PR, useful resources, industry relationships, directories that matter in your sector, and partnerships. We don't buy links or use private blog networks.",
  },
];

/* ─────────────────────────── Page ─────────────────────────── */

export default function SeoAiSearchPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { name: "Services", path: ROUTES.services },
          { name: "SEO & AI Search Optimization", path: PATH },
        ]}
        eyebrow="Visibility · SEO & AI Search Optimization"
        title={
          <>
            Be found on Google.
            <br className="hidden sm:block" /> <span className="text-accent-300">Be understood by AI.</span>
          </>
        }
        lead="Your customers search on Google and, increasingly, ask AI assistants such as ChatGPT and Perplexity for recommendations. We help your business become visible, credible and easy to choose in both, without shortcuts or false promises."
        actions={
          <>
            <ButtonLink href={SECONDARY_CTA.href} size="lg" arrow>
              {SECONDARY_CTA.label}
            </ButtonLink>
            <ButtonLink href={ROUTES.pricing} size="lg" variant="secondary-dark">
              View pricing
            </ButtonLink>
          </>
        }
        aside={
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">Where buyers discover businesses</p>
            </div>
            <ul className="divide-y divide-white/[0.07]">
              {landscape.map((l) => (
                <li key={l.name} className="flex items-center justify-between gap-4 px-6 py-4">
                  <span>
                    <span className="block text-[15px] font-semibold text-white">{l.name}</span>
                    <span className="mt-0.5 block text-[13px] text-slate-400">{l.shows}</span>
                  </span>
                  <span
                    className={cn(
                      "shrink-0 rounded px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ring-1 ring-inset",
                      l.layer === "SEO" && "text-slate-300 ring-white/15",
                      l.layer === "AI" && "bg-accent-500/10 text-accent-300 ring-accent-400/30",
                      l.layer === "SEO + AI" && "bg-white/[0.06] text-accent-200 ring-white/20",
                    )}
                  >
                    {l.layer}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      {/* ── The landscape has changed ── */}
      <Section aria-labelledby="landscape-heading">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              id="landscape-heading"
              eyebrow="The changing search landscape"
              title="Search hasn't disappeared. It has multiplied."
            />
          </div>
          <div data-reveal className="space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg lg:col-span-7 lg:pt-10">
            <p>
              For two decades, being found online mostly meant ranking on Google. Today, a buyer might start with a Google search,
              read an AI Overview, ask ChatGPT to compare providers, and check reviews before ever visiting your website.
            </p>
            <p>
              Each of these tools works differently, but they share a dependency: they need to find, understand and trust
              information about your business. If that information is missing, unclear or inconsistent, you&apos;re less likely to
              be shown, and more likely to be described inaccurately when you are.
            </p>
            <p className="font-medium text-navy-950">
              That&apos;s why we treat SEO and AI Search Optimization as one discipline with two outputs: rankings in search
              results, and accurate presence in AI-generated answers.
            </p>
          </div>
        </div>
      </Section>

      {/* ── Definitions ── */}
      <Section tone="sand" aria-labelledby="definitions-heading">
        <SectionHeading
          id="definitions-heading"
          eyebrow="The two disciplines"
          title="Traditional SEO and AI Search Optimization, explained"
          align="center"
          className="mx-auto"
        />
        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <article data-reveal className="flex flex-col rounded-2xl border border-sand-200 bg-white p-8 sm:p-10">
            <span className="flex size-12 items-center justify-center rounded-lg bg-navy-950 text-white">
              <Search className="size-6" aria-hidden="true" strokeWidth={1.75} />
            </span>
            <h3 className="mt-6 text-2xl font-bold tracking-tight">What is traditional SEO?</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600 sm:text-base">
              Search Engine Optimization improves your website so search engines can crawl it, understand it and rank it for
              the searches your customers make. It is the foundation of organic visibility.
            </p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">Core pillars</p>
            <CheckList
              className="mt-4"
              items={[
                "Technical SEO: crawling, indexing, speed, mobile, structure",
                "On-page and content: relevant pages that answer real searches",
                "Authority: links and mentions from reputable sources",
                "Local SEO: maps, Business Profile and local listings",
              ]}
            />
          </article>
          <article data-reveal className="flex flex-col rounded-2xl border border-navy-900 bg-navy-950 p-8 text-slate-300 sm:p-10">
            <span className="flex size-12 items-center justify-center rounded-lg bg-accent-500 text-navy-950">
              <Sparkles className="size-6" aria-hidden="true" strokeWidth={1.75} />
            </span>
            <h3 className="mt-6 text-2xl font-bold tracking-tight text-white">What is AI Search Optimization?</h3>
            <p className="mt-3 text-[15px] leading-relaxed sm:text-base">
              AI Search Optimization, also called GEO (Generative Engine Optimization) or AEO (Answer Engine Optimization),
              improves how AI-powered search experiences find, understand and reference your business when they generate answers.
            </p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">Core pillars</p>
            <CheckList
              tone="dark"
              className="mt-4"
              items={[
                "Entity clarity: who you are, what you do, where and for whom",
                "Answer-ready content: direct, specific, well-structured answers",
                "Consistency: the same facts across your site, profiles and directories",
                "Credibility: genuine mentions, reviews and coverage from trusted sources",
              ]}
            />
          </article>
        </div>
      </Section>

      {/* ── Comparison table ── */}
      <Section aria-labelledby="compare-heading">
        <SectionHeading
          id="compare-heading"
          eyebrow="Side by side"
          title="How SEO and AI Search Optimization compare"
          lead="Different outputs, shared foundations. That's why we deliver them as one integrated strategy."
        />
        {/* Small screens: one card per aspect instead of a sideways-scrolling table. */}
        <div data-reveal className="mt-10 space-y-4 sm:hidden">
          {comparison.map((row) => (
            <div key={row.label} className="rounded-xl border border-sand-200 bg-white p-5">
              <h3 className="text-base font-semibold text-navy-950">{row.label}</h3>
              <dl className="mt-3 space-y-3 text-[15px] leading-relaxed">
                <div>
                  <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500">
                    <Search className="size-3.5" aria-hidden="true" /> Traditional SEO
                  </dt>
                  <dd className="mt-1 text-slate-600">{row.seo}</dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-700">
                    <Sparkles className="size-3.5" aria-hidden="true" /> AI Search Optimization
                  </dt>
                  <dd className="mt-1 text-slate-600">{row.ai}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
        <div data-reveal className="relative mt-12 hidden overflow-x-auto rounded-xl border border-sand-200 sm:block">
          <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
            <caption className="sr-only">Comparison of traditional SEO and AI Search Optimization</caption>
            <thead>
              <tr className="bg-sand-50">
                <th scope="col" className="w-1/5 px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500">
                  <span className="sr-only">Aspect</span>
                </th>
                <th scope="col" className="px-6 py-4 font-display text-base font-bold text-navy-950">
                  <span className="flex items-center gap-2">
                    <Search className="size-4 text-slate-500" aria-hidden="true" /> Traditional SEO
                  </span>
                </th>
                <th scope="col" className="px-6 py-4 font-display text-base font-bold text-navy-950">
                  <span className="flex items-center gap-2">
                    <Sparkles className="size-4 text-accent-600" aria-hidden="true" /> AI Search Optimization
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label} className="border-t border-sand-200 align-top">
                  <th scope="row" className="px-6 py-5 text-sm font-semibold text-navy-950">
                    {row.label}
                  </th>
                  <td className="px-6 py-5 text-slate-600">{row.seo}</td>
                  <td className="px-6 py-5 text-slate-600">{row.ai}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* ── Why both ── */}
      <Section tone="dark" className="overflow-hidden" aria-labelledby="why-both-heading">
        <Aurora />
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="why-both-heading"
              tone="dark"
              eyebrow="Why businesses need both"
              title="AI search is an additional layer, not a replacement"
              lead="It's tempting to treat AI search as a separate channel with its own shortcuts. In practice, the businesses that do well in AI answers tend to be the ones with strong search foundations."
            />
          </div>
          <div className="grid gap-5 lg:col-span-7">
            {[
              {
                icon: Bot,
                title: "AI search draws on the web",
                text: "Many AI search experiences retrieve live web content and use search indexes. Pages that are hard to crawl or understand are at a disadvantage everywhere.",
              },
              {
                icon: Search,
                title: "High-intent searches still click",
                text: "AI answers can resolve simple questions without a click. But buyers comparing providers, checking prices or looking locally still visit websites to decide.",
              },
              {
                icon: Building2,
                title: "Trust signals are shared",
                text: "Authority, accurate information and genuine reputation influence both search rankings and whether AI systems treat your business as a credible source.",
              },
            ].map((item, i) => (
              <div
                key={item.title}
                data-reveal
                style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
                className="flex gap-5 rounded-xl border border-white/10 bg-white/[0.03] p-6"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent-500/10 text-accent-300">
                  <item.icon className="size-5" aria-hidden="true" strokeWidth={1.85} />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-slate-400">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── What we do ── */}
      <Section aria-labelledby="deliverables-heading">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="deliverables-heading"
            eyebrow="What we actually do"
            title="The work behind your visibility"
            lead="A clear view of the activities involved. The mix and depth depend on your package and the priorities identified in your audit."
          />
          <div data-reveal className="shrink-0">
            <ArrowLink href={ROUTES.pricing}>Compare packages</ArrowLink>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {deliverables.map((d, i) => (
            <div key={d.title} data-reveal style={{ "--reveal-delay": `${(i % 5) * 60}ms` } as React.CSSProperties}>
              <span className="flex size-10 items-center justify-center rounded-lg bg-accent-50 text-accent-700">
                <d.icon className="size-5" aria-hidden="true" strokeWidth={1.85} />
              </span>
              <h3 className="mt-4 text-base font-bold tracking-tight">{d.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{d.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Methodology ── */}
      <Section tone="sand" aria-labelledby="method-heading">
        <SectionHeading
          id="method-heading"
          eyebrow="Delivery methodology"
          title="How an engagement unfolds"
          lead="Indicative timings. Actual sequencing depends on your website, your market and your package, and is confirmed in your roadmap."
        />
        <ol className="relative mt-14 grid grid-cols-1 gap-5 lg:grid-cols-5">
          <span aria-hidden="true" className="absolute left-0 right-0 top-[2.15rem] hidden h-px bg-sand-300 lg:block" />
          {phases.map((p, i) => (
            <li key={p.title} data-reveal style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties} className="relative">
              <span className="relative z-10 flex size-[4.3rem] items-center justify-center rounded-full border border-sand-300 bg-white font-mono text-sm font-semibold text-navy-950">
                0{i + 1}
              </span>
              <div className="mt-5 rounded-xl border border-sand-200 bg-white p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-700">{p.when}</p>
                <h3 className="mt-2 text-lg font-bold">{p.title}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-accent-600" aria-hidden="true" strokeWidth={3} />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* ── Realistic expectations ── */}
      <Section aria-labelledby="expect-heading">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              id="expect-heading"
              eyebrow="Realistic expectations"
              title="What to expect, and when"
              lead="SEO compounds over time. Here's a typical pattern. Your own timeline depends on your starting point, competition and investment."
            />
            <ol className="mt-12 space-y-0 border-l border-sand-300">
              {expectations.map((e, i) => (
                <li key={e.when} data-reveal style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties} className="relative pb-9 pl-8 last:pb-0">
                  <span aria-hidden="true" className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-accent-500 ring-4 ring-white" />
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent-700">{e.when}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-700 sm:text-base">{e.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <aside data-reveal className="lg:col-span-5">
            <div className="rounded-2xl border border-sand-200 bg-sand-50 p-8">
              <span className="flex size-10 items-center justify-center rounded-lg bg-white text-navy-950 ring-1 ring-sand-200">
                <Ban className="size-5" aria-hidden="true" strokeWidth={1.85} />
              </span>
              <h3 className="mt-5 text-xl font-bold">What we will never promise</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                If a provider promises any of these, be cautious. No one controls search engine or AI platform results.
              </p>
              <ul className="mt-6 space-y-3">
                {wontPromise.map((w) => (
                  <li key={w} className="flex items-start gap-3 text-[15px] text-slate-700">
                    <Minus className="mt-1 size-4 shrink-0 text-slate-400" aria-hidden="true" strokeWidth={2.5} />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      {/* ── Measurement ── */}
      <Section tone="sand" aria-labelledby="measure-heading">
        <SectionHeading
          id="measure-heading"
          eyebrow="How we measure performance"
          title="Reporting that connects visibility to revenue"
          lead="Every month you'll see what we did, what changed, and what it means for your business, across three layers of measurement."
        />
        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {measurement.map((m, i) => (
            <div
              key={m.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
              className={cn(
                "rounded-xl border p-7",
                i === 1 ? "border-navy-900 bg-navy-950 text-slate-300" : "border-sand-200 bg-white",
              )}
            >
              <span
                className={cn(
                  "flex size-10 items-center justify-center rounded-lg",
                  i === 1 ? "bg-accent-500/10 text-accent-300" : "bg-accent-50 text-accent-700",
                )}
              >
                <m.icon className="size-5" aria-hidden="true" strokeWidth={1.85} />
              </span>
              <h3 className={cn("mt-5 text-lg font-bold", i === 1 && "text-white")}>{m.title}</h3>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                {m.items.map((it) => (
                  <li key={it} className="flex gap-2.5">
                    <Check className={cn("mt-1 size-3.5 shrink-0", i === 1 ? "text-accent-400" : "text-accent-600")} aria-hidden="true" strokeWidth={3} />
                    <span className={i === 1 ? "text-slate-200" : "text-slate-700"}>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p data-reveal className="mt-8 max-w-3xl text-sm leading-relaxed text-slate-500">
          A note on AI visibility measurement: AI answers vary by prompt, platform, location and user. We measure by sampling an
          agreed set of buyer prompts on a regular schedule and tracking trends over time. Treat these results as directional
          indicators rather than precise rankings.
        </p>
      </Section>

      {/* ── Why OPERZAA ── */}
      <Section aria-labelledby="why-heading">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="why-heading" eyebrow="Why OPERZAA" title="A suitable partner for long-term visibility" />
            <div data-reveal className="mt-8">
              <ArrowLink href={ROUTES.about}>About our approach</ArrowLink>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {whyUs.map((w, i) => (
              <div key={w.title} data-reveal style={{ "--reveal-delay": `${(i % 2) * 70}ms` } as React.CSSProperties} className="border-t border-sand-200 pt-6">
                <h3 className="text-lg font-bold">{w.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Pricing teaser ── */}
      <Section tone="sand" aria-labelledby="packages-heading">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="packages-heading"
            eyebrow={`${PACKAGE_LINE} packages`}
            title="Clear monthly pricing"
            lead="Three packages for different stages of growth. Advertising spend, major website development and specialist third-party costs are separate."
          />
          <div data-reveal className="shrink-0">
            <ButtonLink href={ROUTES.pricing} variant="navy" arrow>
              Full pricing & comparison
            </ButtonLink>
          </div>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {pricingTiers.map((t, i) => (
            <Link
              key={t.id}
              href={`${ROUTES.pricing}#${t.id}`}
              data-reveal
              style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}
              className={cn(
                "group flex flex-col rounded-xl border p-7 transition-colors",
                t.recommended ? "border-navy-900 bg-navy-950 text-slate-300 hover:border-accent-500/60" : "border-sand-200 bg-white hover:border-navy-950/25",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <p className={cn("font-display text-lg font-bold", t.recommended ? "text-white" : "text-navy-950")}>{t.name}</p>
                {t.recommended && (
                  <span className="rounded bg-accent-500 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-navy-950">
                    Recommended
                  </span>
                )}
              </div>
              <p className="mt-4">
                <span className={cn("font-display text-4xl font-extrabold tracking-tight", t.recommended ? "text-white" : "text-navy-950")}>
                  {formatPrice(t.price)}
                </span>
                <span className={t.recommended ? "text-slate-400" : "text-slate-500"}>{t.cadence}</span>
              </p>
              <p className={cn("mt-3 text-sm", t.recommended ? "text-slate-300" : "text-slate-600")}>{t.audience}</p>
            </Link>
          ))}
        </div>
        <p data-reveal className="mt-6 text-sm text-slate-500">
          Need multiple locations, markets or a combined program?{" "}
          <Link href={contactHref({ service: "seo-ai-search", pkg: "custom" })} className="font-medium text-accent-700 hover:underline">
            Ask for a custom proposal
          </Link>
          .
        </p>
      </Section>

      {/* ── FAQ ── */}
      <Section aria-labelledby="faq-heading">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-heading" eyebrow="FAQ" title="SEO & AI search questions, answered" />
            <div data-reveal className="mt-8 rounded-xl border border-sand-200 bg-sand-50 p-6">
              <Eyebrow className="mb-3">Insights</Eyebrow>
              <p className="text-[15px] text-slate-700">Read our guide on how SEO and AI Search Optimization differ.</p>
              <ArrowLink href="/insights/seo-vs-ai-search-optimization" className="mt-4">
                SEO vs AI Search Optimization
              </ArrowLink>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FAQList items={seoFaqs} withSchema />
          </div>
        </div>
      </Section>

      <CTASection
        eyebrow="Free visibility assessment"
        title="Find out how visible your business really is"
        body="We'll review your technical SEO, search visibility, content, local presence, AI search visibility and competitor positioning, then share the opportunities we find."
        primary={SECONDARY_CTA}
        secondary={PRIMARY_CTA}
      />

      <JsonLd
        data={serviceSchema({
          name: "SEO & AI Search Optimization",
          description:
            "Search engine optimization combined with AI Search Optimization (GEO/AEO) to improve visibility in Google and AI-powered search experiences.",
          path: PATH,
          serviceType: "Search Engine Optimization; Generative Engine Optimization; Answer Engine Optimization",
          offers: pricingTiers.map((t) => ({ name: `${PACKAGE_LINE}: ${t.name}`, price: t.price, description: t.audience })),
        })}
      />
    </>
  );
}
