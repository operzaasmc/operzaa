import Link from "next/link";
import {
  ArrowRight,
  Check,
  Wrench,
  FileText,
  MapPin,
  Network,
  Bot,
  Newspaper,
  Radar,
  MousePointerClick,
  FileBarChart,
  Search,
  Sparkles,
  MessageSquareText,
  Globe,
  Layers,
  Gauge,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { buildMetadata, serviceLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero, CtaButtons, CtaBand, SectionHeading, FaqList } from "@/components/ui";
import { plans } from "@/content/pricing";
import { ctas } from "@/content/site";

const PATH = "/services/seo-ai-search-optimization/";

export const metadata = buildMetadata({
  title: "SEO & AI Search Optimization (GEO/AEO) Services",
  description:
    "Get found in Google and referenced by ChatGPT, Perplexity and Gemini. Technical SEO, content, authority and GEO/AEO with realistic timelines and clear reporting.",
  path: PATH,
});

const toc = [
  { id: "what-is-seo", label: "What is SEO" },
  { id: "what-is-ai-search", label: "What is AI Search Optimization" },
  { id: "why-both", label: "Why you need both" },
  { id: "landscape", label: "The search landscape" },
  { id: "what-we-do", label: "What we do" },
  { id: "methodology", label: "Methodology" },
  { id: "timelines", label: "Timelines" },
  { id: "measurement", label: "Measurement" },
  { id: "why-operzaa", label: "Why OPERZAA" },
  { id: "faq", label: "FAQ" },
];

const seoPillars = [
  { icon: Wrench, title: "Technical", body: "Search engines can crawl, render and index your site quickly. Pages load fast and work well on mobile." },
  { icon: FileText, title: "Relevance", body: "Each important page clearly answers a specific search intent, with the right structure, headings and depth." },
  { icon: Newspaper, title: "Authority", body: "Credible websites link to and mention you, signalling that your business is trustworthy." },
  { icon: MapPin, title: "Local", body: "Your Google Business Profile, reviews and location pages help you appear in map and 'near me' results." },
];

const comparison = [
  { k: "Where you appear", seo: "Organic search results and local map listings", ai: "AI-generated answers, summaries and recommendations" },
  { k: "What the user sees", seo: "A list of links to choose from", ai: "A synthesised answer, often with a few cited sources or named brands" },
  { k: "Primary signals", seo: "Crawlability, relevance, links, page experience, local signals", ai: "Clear, factual content, consistent brand information, mentions on trusted sources, accessible pages" },
  { k: "How it's measured", seo: "Rankings, impressions, clicks, organic leads", ai: "Brand mentions and citations across tracked prompts, AI referral traffic" },
  { k: "Maturity", seo: "Established, well-documented discipline", ai: "Emerging and changing quickly; best practice is still forming" },
];

const platforms = [
  { icon: Search, name: "Google Search", body: "Still where most commercial research starts. Organic rankings, the local map pack and rich results drive a large share of high-intent visits." },
  { icon: Sparkles, name: "Google AI features", body: "AI Overviews and AI Mode summarise answers above or instead of traditional results, citing pages Google considers helpful and reliable." },
  { icon: MessageSquareText, name: "ChatGPT", body: "Can search the web and cite sources when answering. Buyers increasingly ask it to compare options and suggest providers." },
  { icon: Globe, name: "Perplexity", body: "An answer engine that cites its sources for every response, making the pages it references highly visible." },
  { icon: Bot, name: "Gemini, Claude & Copilot", body: "Other assistants used for research, each with its own way of retrieving and weighing information from the web." },
];

const workstreams = [
  { icon: Wrench, title: "Technical SEO", body: "Crawl and indexation audits, site architecture, Core Web Vitals, mobile experience, canonicalisation, redirects and fixes implemented or specified for your developers." },
  { icon: FileText, title: "Content strategy & optimisation", body: "Keyword and question research by intent, optimisation of existing pages, and new content that answers what buyers actually ask, written for people first." },
  { icon: MapPin, title: "Local SEO", body: "Google Business Profile optimisation, consistent business listings, location pages and a review strategy for businesses that serve specific areas." },
  { icon: Network, title: "Entity & structured data", body: "Making it unambiguous who you are, what you offer and where you operate, through consistent information and accurate schema markup." },
  { icon: Bot, title: "AI crawler access & readability", body: "Checking that AI and search crawlers can access your key pages, and that content is structured so it can be understood and quoted accurately." },
  { icon: Newspaper, title: "Authority & digital PR", body: "Earning relevant links and mentions through useful assets, expert commentary, partnerships and credible industry listings. No link schemes." },
  { icon: Radar, title: "AI visibility monitoring", body: "Tracking how your brand appears for a defined set of buyer prompts across AI platforms, alongside competitors, over time." },
  { icon: MousePointerClick, title: "Conversion optimisation", body: "Improving the pages that search traffic lands on, so more qualified visitors become enquiries." },
  { icon: FileBarChart, title: "Reporting & strategy", body: "Clear monthly reports connecting the work to visibility, traffic quality and leads, with priorities for the month ahead." },
];

const methodology = [
  { phase: "Phase 1", when: "Weeks 1–4", title: "Discover & audit", body: "Technical audit, keyword and prompt research, competitor review, analytics and tracking checks, and an AI visibility baseline." },
  { phase: "Phase 2", when: "Months 1–2", title: "Fix the foundations", body: "Priority technical fixes, on-page optimisation of key pages, Google Business Profile, structured data and tracking set-up." },
  { phase: "Phase 3", when: "Months 2–6", title: "Build relevance & authority", body: "Content production and optimisation, internal linking, authority building and GEO/AEO implementation." },
  { phase: "Phase 4", when: "Ongoing", title: "Measure, learn, compound", body: "Monthly reporting and strategy reviews. We double down on what is working and adapt as search and AI platforms change." },
];

const timeline = [
  { when: "First month", what: "Audit completed, roadmap agreed, tracking verified and the first technical and on-page fixes underway." },
  { when: "Months 2–3", what: "Early movement for less competitive and long-tail searches, improved indexation, and a stronger local presence where relevant." },
  { when: "Months 4–6", what: "Content and authority start to compound. This is typically when meaningful changes in organic traffic and enquiries become visible." },
  { when: "6–12 months+", what: "Competitive keywords and stronger AI visibility build over time, especially in crowded markets." },
];

const metrics = [
  { icon: Search, title: "Search visibility", items: ["Rankings for priority keywords", "Impressions and clicks (Google Search Console)", "Local map pack presence"] },
  { icon: Sparkles, title: "AI visibility", items: ["Brand mentions across tracked prompts", "Citations of your pages in AI answers", "Referral traffic from AI platforms"] },
  { icon: Target, title: "Business outcomes", items: ["Organic enquiries and form submissions", "Conversion rate of landing pages", "Lead quality, where CRM data is shared"] },
  { icon: Gauge, title: "Technical health", items: ["Indexation and crawl errors", "Core Web Vitals", "Structured data validity"] },
];

const why = [
  { icon: Layers, title: "SEO and AI search as one strategy", body: "We don't treat AI search as a gimmick bolted onto SEO. Both are planned together on the same technical and content foundations." },
  { icon: ShieldCheck, title: "Honest, durable methods", body: "No guaranteed rankings, no link schemes, no hidden keyword stuffing or misleading schema. Methods designed to hold up as algorithms change." },
  { icon: Target, title: "Commercial focus", body: "We prioritise searches and prompts that lead to enquiries, not vanity traffic, and report on what matters to your pipeline." },
  { icon: Users, title: "More than an SEO vendor", body: "If search success exposes gaps in follow-up, CRM or customer operations, our other divisions can help close them." },
];

const faqs = [
  { q: "What is the difference between GEO and AEO?", a: "They are closely related terms. Generative Engine Optimization (GEO) usually refers to visibility in AI-generated answers from tools like ChatGPT, Gemini and Google's AI features. Answer Engine Optimization (AEO) refers to being the source of direct answers, including featured snippets, voice assistants and answer engines like Perplexity. We treat them as one discipline: AI Search Optimization." },
  { q: "Can you guarantee that ChatGPT will recommend my business?", a: "No. Nobody can guarantee what an AI platform says. Their answers vary by prompt, user, location and over time. What we can do is improve the factors that make your business easier to find, understand and trust, and measure how your visibility changes." },
  { q: "Does AI Search Optimization replace SEO?", a: "No. AI search features draw heavily on web content that is crawlable, relevant and credible, which is what good SEO produces. AI Search Optimization is an additional layer on top of strong technical SEO and high-quality content, not a replacement." },
  { q: "How long before we see results?", a: "Technical fixes can show an effect within weeks. Meaningful growth in organic traffic and enquiries usually takes three to six months, and longer in competitive markets. We agree realistic milestones at the start." },
  { q: "Do you write the content?", a: "Yes, content optimisation and production are included from the Momentum package upward. We work with your team to ensure accuracy and that the content reflects your real expertise." },
  { q: "Will you need access to our website?", a: "Ideally, yes: editor access to your CMS, plus Google Search Console and Google Analytics. Where you have a developer, we can provide clear specifications instead of making changes directly." },
];

export default function SeoAiSearchPage() {
  return (
    <>
      <JsonLd
        data={serviceLd({
          name: "SEO & AI Search Optimization",
          description: "Search engine optimisation and AI Search Optimization (GEO/AEO) for businesses in the UK, US, Canada and Australia.",
          path: PATH,
          serviceType: ["Search Engine Optimization", "Generative Engine Optimization", "Answer Engine Optimization", "Technical SEO", "Local SEO"],
          offers: plans.map((p) => ({ name: p.name, price: p.price })),
        })}
      />
      <PageHero
        eyebrow="SEO & AI Search Optimization"
        title={<>Be found in Google. <span className="serif-accent text-signal">Be referenced by AI.</span></>}
        lede="Your buyers search Google, check Maps and increasingly ask ChatGPT, Perplexity and Gemini for recommendations. We help your business appear, and earn trust, across all of them, with methods built to last."
        crumbs={[
          { name: "Services", path: "/services/" },
          { name: "SEO & AI Search Optimization", path: PATH },
        ]}
        aside={
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/10">
            {[
              ["Packages from", "$499/mo"],
              ["Reporting", "Monthly"],
              ["Typical traction", "3–6 months"],
              ["Guaranteed rankings", "Never"],
            ].map(([k, v]) => (
              <div key={k} className="bg-ink p-5">
                <dt className="font-mono text-[10.5px] tracking-[0.12em] text-mist uppercase">{k}</dt>
                <dd className="mt-2 text-[22px] font-semibold text-white">{v}</dd>
              </div>
            ))}
          </dl>
        }
      >
        <CtaButtons dark primary={ctas.assessmentLong} secondary={ctas.discovery} />
      </PageHero>

      {/* Jump nav */}
      <nav aria-label="On this page" className="sticky top-[72px] z-30 border-b border-line bg-white/95 backdrop-blur">
        <div className="container-x">
          <ul className="-mx-2 flex gap-1 overflow-x-auto py-3 text-[14px] whitespace-nowrap [scrollbar-width:none]">
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="block rounded-sm px-2.5 py-1.5 text-slate-ink transition-colors hover:bg-paper hover:text-ink">
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* What is SEO */}
      <section id="what-is-seo" className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <SectionHeading
            eyebrow="Traditional SEO"
            title="What is search engine optimisation?"
            lede="SEO is the work of making your website the best, most accessible answer for the searches your customers make, so search engines rank it prominently and people click through."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {seoPillars.map((p) => (
              <div key={p.title} className="card p-6" data-reveal>
                <p.icon className="size-5 text-signal-ink" aria-hidden />
                <h3 className="mt-4 text-[18px] font-semibold">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-ink">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is AI Search Optimization */}
      <section id="what-is-ai-search" className="on-dark section bg-ink text-white">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <SectionHeading
            eyebrow="AI Search Optimization (GEO / AEO)"
            title="What is AI Search Optimization?"
            lede="AI Search Optimization makes your business easier for AI assistants and answer engines to find, understand, trust and mention when people ask questions about your products, services or industry."
          />
          <div className="space-y-6 text-[16.5px] leading-relaxed text-[#c7cdd8]" data-reveal>
            <p>
              You may see it called <strong className="text-white">GEO</strong> (Generative Engine Optimization) or <strong className="text-white">AEO</strong> (Answer Engine Optimization). The goal is the same: when someone asks an AI tool &ldquo;who are the best providers of X in Y?&rdquo; or &ldquo;how do I solve Z?&rdquo;, your business is part of the answer.
            </p>
            <p>AI assistants generally draw on two things: what their underlying model learned during training, and information retrieved from the web when the question is asked. Both favour businesses that are:</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                "Accessible to search and AI crawlers",
                "Clear and consistent about who they are",
                "Genuinely helpful on the topics buyers ask about",
                "Mentioned and recommended by credible sources",
              ].map((t) => (
                <li key={t} className="flex gap-3 rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03] p-4 text-[15px] text-white">
                  <Check className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden /> {t}
                </li>
              ))}
            </ul>
            <p className="text-[14.5px] text-mist">
              AI Search Optimization is an additional layer on top of technical SEO and high-quality content. It is not a shortcut, and it doesn&apos;t replace either.
            </p>
          </div>
        </div>
      </section>

      {/* Why both */}
      <section id="why-both" className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why it matters"
            title="Why businesses need both."
            lede="Your buyers don't use one channel. They might ask an AI assistant for a shortlist, Google each name, check reviews on Maps and then visit your website. If you're missing at any stage, a competitor fills the gap."
          />
          <div className="mt-12 grid gap-4 md:hidden">
            {comparison.map((r) => (
              <div key={r.k} className="card p-5">
                <p className="font-semibold">{r.k}</p>
                <p className="mt-3 font-mono text-[10.5px] tracking-[0.12em] text-mist uppercase">Traditional SEO</p>
                <p className="mt-1 text-[15px] text-slate-ink">{r.seo}</p>
                <p className="mt-3 font-mono text-[10.5px] tracking-[0.12em] text-signal-ink uppercase">AI Search Optimization</p>
                <p className="mt-1 text-[15px] text-slate-ink">{r.ai}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 hidden overflow-x-auto rounded-[var(--radius-card)] border border-line md:block" data-reveal>
            <table className="w-full min-w-[720px] border-collapse text-left text-[15px]">
              <caption className="sr-only">Comparison of traditional SEO and AI Search Optimization</caption>
              <thead>
                <tr className="bg-paper">
                  <th scope="col" className="w-[22%] p-5 font-mono text-[11px] font-medium tracking-[0.12em] text-mist uppercase"> </th>
                  <th scope="col" className="p-5 text-[16px] font-semibold">Traditional SEO</th>
                  <th scope="col" className="p-5 text-[16px] font-semibold">AI Search Optimization</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((r) => (
                  <tr key={r.k} className="border-t border-line align-top">
                    <th scope="row" className="p-5 font-semibold">{r.k}</th>
                    <td className="p-5 text-slate-ink">{r.seo}</td>
                    <td className="p-5 text-slate-ink">{r.ai}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Landscape */}
      <section id="landscape" className="section bg-paper">
        <div className="container-x">
          <SectionHeading
            eyebrow="The changing search landscape"
            title="Where Google, ChatGPT, Perplexity and others fit."
            lede="Search is no longer a single results page. Each platform surfaces information differently, but they share a dependence on accessible, credible web content."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {platforms.map((p) => (
              <div key={p.name} className="card p-7" data-reveal>
                <p.icon className="size-6 text-ink" aria-hidden />
                <h3 className="t-3 mt-5">{p.name}</h3>
                <p className="mt-3 text-[15.5px] text-slate-ink">{p.body}</p>
              </div>
            ))}
            <div className="flex flex-col justify-between rounded-[var(--radius-card)] bg-ink p-7 text-white" data-reveal>
              <p className="text-[18px] leading-snug font-semibold">The common thread: platforms reward businesses that are easy to verify and genuinely useful.</p>
              <Link href={ctas.assessment.href} className="link-arrow mt-6 text-[15px] text-white hover:text-signal">
                See where you stand <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section id="what-we-do" className="section">
        <div className="container-x">
          <SectionHeading eyebrow="What we actually do" title="The work behind better visibility." lede="Every engagement is prioritised around your goals, but these are the workstreams we draw from." />
          <div className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {workstreams.map((w) => (
              <div key={w.title} className="bg-white p-7" data-reveal>
                <w.icon className="size-5 text-signal-ink" aria-hidden />
                <h3 className="mt-5 text-[18px] font-semibold">{w.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-slate-ink">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section id="methodology" className="on-dark section bg-navy-900 text-white">
        <div className="container-x">
          <SectionHeading eyebrow="Delivery methodology" title="How an engagement runs." lede="A clear sequence, so the right things happen first and every month builds on the last." />
          <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {methodology.map((m) => (
              <li key={m.phase} className="relative rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03] p-7" data-reveal>
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.12em] uppercase">
                  <span className="text-signal">{m.phase}</span>
                  <span className="text-mist">{m.when}</span>
                </div>
                <h3 className="t-3 mt-6">{m.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#b5bdcc]">{m.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Timelines */}
      <section id="timelines" className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Realistic expectations" title="What to expect, and when." />
            <div className="mt-8 space-y-4 text-[16px] text-slate-ink" data-reveal>
              <p>SEO compounds. Timelines depend on your starting point, your competition and how much is invested in content and authority.</p>
              <p className="font-semibold text-ink">What affects speed:</p>
              <ul className="space-y-2">
                {["The technical health and age of your website", "How competitive your market and keywords are", "How quickly changes can be implemented", "The volume and quality of content and authority work"].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-[11px] h-[2px] w-3 shrink-0 bg-signal" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ol className="relative border-l border-line pl-8" data-reveal>
            {timeline.map((t) => (
              <li key={t.when} className="relative pb-10 last:pb-0">
                <span className="absolute top-1.5 -left-[37px] size-[9px] rounded-full bg-signal ring-4 ring-white" aria-hidden />
                <p className="font-mono text-[12px] tracking-[0.12em] text-signal-ink uppercase">{t.when}</p>
                <p className="mt-2 text-[17px] text-ink">{t.what}</p>
              </li>
            ))}
            <li className="mt-2 rounded-[var(--radius-card)] bg-paper p-5 text-[14.5px] text-slate-ink">
              These are typical patterns, not promises. We will never guarantee specific rankings, traffic or AI citations.
            </li>
          </ol>
        </div>
      </section>

      {/* Measurement */}
      <section id="measurement" className="section bg-paper">
        <div className="container-x">
          <SectionHeading eyebrow="How we measure performance" title="Reporting that connects work to outcomes." lede="Every month you see what we did, what changed and what we will focus on next, using data from Google Search Console, Google Analytics, your CRM where shared, and AI visibility tracking." />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.title} className="card p-7" data-reveal>
                <m.icon className="size-5 text-signal-ink" aria-hidden />
                <h3 className="mt-5 text-[18px] font-semibold">{m.title}</h3>
                <ul className="mt-4 space-y-2.5 text-[15px] text-slate-ink">
                  {m.items.map((i) => (
                    <li key={i} className="flex gap-2.5">
                      <Check className="mt-1 size-3.5 shrink-0 text-ink" aria-hidden /> {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why OPERZAA */}
      <section id="why-operzaa" className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Why OPERZAA" title="A growth partner, not just an SEO vendor." />
            <div className="mt-8" data-reveal>
              <CtaButtons secondary={null} />
            </div>
          </div>
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {why.map((w) => (
              <div key={w.title} className="border-t border-ink/15 pt-6" data-reveal>
                <w.icon className="size-5 text-signal-ink" aria-hidden />
                <h3 className="mt-4 text-[19px] font-semibold">{w.title}</h3>
                <p className="mt-2 text-[15.5px] text-slate-ink">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="section-tight bg-paper">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Pricing" title="Clear monthly packages." />
            <Link href="/pricing/" className="link-arrow shrink-0">
              Compare packages <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {plans.map((p) => (
              <Link key={p.id} href={`/pricing/#${p.id}`} className={`card card-hover p-7 ${p.featured ? "border-ink" : ""}`} data-reveal>
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{p.name}</p>
                  {p.featured && <span className="rounded-sm bg-signal px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] text-ink uppercase">Recommended</span>}
                </div>
                <p className="mt-4">
                  <span className="text-[34px] font-semibold tracking-tight">${p.price.toLocaleString("en-US")}</span>
                  <span className="text-slate-ink">/month</span>
                </p>
                <p className="mt-2 text-[14.5px] text-slate-ink">{p.forWho}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.7fr]">
          <SectionHeading eyebrow="FAQ" title="SEO & AI search questions, answered." />
          <FaqList faqs={faqs} />
        </div>
      </section>

      <CtaBand
        title={<>Find out how visible you are in Google <span className="serif-accent text-signal">and AI search.</span></>}
        body="Request a free website visibility assessment. We'll review your technical SEO, search presence, content, local visibility, AI search visibility and competitors, and send you our findings."
        primary={ctas.assessmentLong}
        secondary={ctas.discovery}
      />
    </>
  );
}
