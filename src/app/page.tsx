import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  LineChart,
  Workflow,
  TrendingDown,
  EyeOff,
  Clock,
  Users2,
  Puzzle,
  MousePointerClick,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { HeroVisual } from "@/components/HeroVisual";
import { SectionHeading, ArrowLink, CtaButtons, FaqList, CtaBand } from "@/components/ui";
import { divisions, seoService } from "@/content/services";
import { industries } from "@/content/industries";
import { homeFaqs } from "@/content/faqs";
import { ctas } from "@/content/site";

export const metadata = buildMetadata({
  title: "OPERZAA: The Operating Engine Behind Growing Businesses",
  absoluteTitle: true,
  description:
    "OPERZAA is a technology-enabled growth partner. We help businesses get found in Google and AI search, turn attention into revenue and run leaner operations with SEO, sales operations and automation.",
  path: "/",
});

type Outcome = "Visibility" | "Growth" | "Operations";

const outcomes: { icon: typeof Compass; key: Outcome; title: string; body: string; proof: string[] }[] = [
  {
    icon: Compass,
    key: "Visibility",
    title: "Be found where buyers look",
    body: "Show up in Google, Maps and AI answers for the searches that signal intent.",
    proof: ["SEO & AI search", "Local visibility", "Authority"],
  },
  {
    icon: LineChart,
    key: "Growth",
    title: "Turn attention into revenue",
    body: "Convert visitors, follow up faster and keep a pipeline you can trust.",
    proof: ["Conversion", "Outbound & SDRs", "RevOps"],
  },
  {
    icon: Workflow,
    key: "Operations",
    title: "Scale without the drag",
    body: "Serve customers well and automate the manual work that slows teams down.",
    proof: ["Customer support", "CRM hygiene", "Automation"],
  },
];

const challenges: { icon: typeof EyeOff; title: string; body: string; outcome: Outcome }[] = [
  { icon: EyeOff, title: "Invisible where buyers look", body: "Competitors appear in Google and AI answers. You don't.", outcome: "Visibility" },
  { icon: MousePointerClick, title: "Traffic that doesn't convert", body: "Visitors read a page and leave without getting in touch.", outcome: "Growth" },
  { icon: TrendingDown, title: "Rising acquisition costs", body: "Every qualified lead costs more than it did last year.", outcome: "Visibility" },
  { icon: Clock, title: "Slow follow-up", body: "The best enquiries go to whoever answers first.", outcome: "Growth" },
  { icon: Users2, title: "Teams stretched thin", body: "Support and admin crowd out the work that grows the business.", outcome: "Operations" },
  { icon: Puzzle, title: "Disconnected tools and data", body: "Marketing, CRM and reporting don't talk to each other.", outcome: "Operations" },
];

/** Which outcomes each division mainly drives. */
const drives: Record<string, Outcome[]> = {
  "growth-marketing": ["Visibility", "Growth"],
  "sales-revenue-operations": ["Growth"],
  "customer-experience-operations": ["Operations"],
  "ai-automation": ["Operations", "Growth"],
};

const process = [
  { n: "01", title: "Assess", body: "We review your visibility, funnel, tools and processes to find the real constraints." },
  { n: "02", title: "Plan", body: "A prioritised roadmap: what we will do, in what order, and how success is measured." },
  { n: "03", title: "Execute", body: "Our specialists do the work, from technical fixes and content to outreach and automation." },
  { n: "04", title: "Measure & scale", body: "Monthly reporting and reviews. We double down on what works and fix what doesn't." },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="on-dark relative overflow-hidden bg-ink text-white">
        <div className="grid-backdrop pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_20%,black_15%,transparent_70%)]" aria-hidden />
        <div className="pointer-events-none absolute top-[-280px] right-[-200px] hidden size-[720px] rounded-full border border-white/[0.06] sm:block" aria-hidden />
        <div className="container-x relative grid grid-cols-[minmax(0,1fr)] items-center gap-12 pt-14 pb-16 md:pt-24 md:pb-28 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          <div className="animate-rise">
            <p className="eyebrow">Visibility · Growth · Operations</p>
            <h1 className="t-display mt-6">
              The operating engine behind <span className="serif-accent text-signal">growing businesses.</span>
            </h1>
            <p className="lede mt-7 max-w-[560px]">
              OPERZAA is a technology-enabled growth partner. We make you visible where buyers search, turn that attention into revenue, and run the operations that let you scale.
            </p>
            <div className="mt-9">
              <CtaButtons dark />
            </div>
            <ul className="mt-10 hidden flex-wrap gap-x-6 gap-y-2 text-[14px] text-mist sm:flex">
              <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-signal" />One partner across the funnel</li>
              <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-signal" />Plans from $499/month</li>
              <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-signal" />UK · US · Canada · Australia</li>
            </ul>
          </div>
          <div className="animate-rise w-full max-w-[560px] [animation-delay:150ms] lg:max-w-none">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* 2. Outcomes */}
      <section className="section">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-20">
            <SectionHeading eyebrow="What we deliver" title={<>Three outcomes. <span className="serif-accent">One connected engine.</span></>} />
            <p className="lede" data-reveal>
              Most businesses don&apos;t need another channel or tool. They need the right priorities, done properly, with each part feeding the next.
            </p>
          </div>
          <ol className="mt-12 grid gap-3 md:mt-16 md:grid-cols-3 md:gap-0 md:overflow-hidden md:rounded-[var(--radius-card)] md:border md:border-line">
            {outcomes.map((o, i) => (
              <li
                key={o.key}
                data-reveal
                className={`group relative flex gap-4 rounded-[var(--radius-card)] border border-line p-5 transition-colors md:flex-col md:gap-0 md:rounded-none md:border-0 md:p-9 md:hover:bg-paper ${
                  i > 0 ? "md:border-l md:border-line" : ""
                }`}
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded bg-paper text-ink transition-colors group-hover:bg-ink group-hover:text-white md:size-12">
                  <o.icon className="size-5" aria-hidden />
                </span>
                <div className="min-w-0 md:mt-10">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-signal-ink uppercase">
                    0{i + 1} · {o.key}
                  </p>
                  <h3 className="mt-1.5 text-[19px] leading-tight font-semibold md:mt-3 md:text-[24px]">{o.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-snug text-slate-ink md:mt-3 md:text-[16px] md:leading-relaxed">{o.body}</p>
                  <ul className="mt-6 hidden flex-wrap gap-2 text-[13px] text-slate-ink md:flex">
                    {o.proof.map((p) => (
                      <li key={p} className="rounded-sm border border-line px-2.5 py-1">{p}</li>
                    ))}
                  </ul>
                </div>
                {i < outcomes.length - 1 && (
                  <ArrowRight className="absolute top-[52px] -right-[9px] z-10 hidden size-[18px] rounded-full bg-white text-mist md:block" aria-hidden />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Challenges (compact) */}
      <section className="section-tight bg-paper">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Problems we solve" title="Growth usually stalls for a handful of fixable reasons." />
            <p className="mt-5 text-[16px] text-slate-ink" data-reveal>
              Each one maps to an outcome, so there is a clear place to start.
            </p>
          </div>
          <ul className="grid border-t border-ink/15 sm:grid-cols-2 sm:gap-x-10">
            {challenges.map((c) => (
              <li key={c.title} className="flex gap-4 border-b border-ink/10 py-5" data-reveal>
                <c.icon className="mt-0.5 size-5 shrink-0 text-ink" aria-hidden />
                <div className="min-w-0">
                  <h3 className="text-[16.5px] leading-snug font-semibold">{c.title}</h3>
                  <p className="mt-1 text-[14.5px] leading-snug text-slate-ink">{c.body}</p>
                  <p className="mt-2 font-mono text-[10.5px] tracking-[0.12em] text-signal-ink uppercase">→ {c.outcome}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Divisions (compact) */}
      <section className="section" id="services">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="How we deliver it"
              title="Four specialist divisions. One partner."
              lede="Start with the capability you need most. Add others as you grow, without changing providers."
            />
            <ArrowLink href="/services/" className="shrink-0">All services</ArrowLink>
          </div>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {divisions.map((d, i) => (
              <Link
                key={d.slug}
                href={`/services/${d.slug}/`}
                className={`group card card-hover flex flex-col p-6 ${i === 0 ? "on-dark border-ink bg-ink text-white" : ""}`}
                data-reveal
              >
                <div className="flex items-center justify-between">
                  <span className={`flex size-10 items-center justify-center rounded ${i === 0 ? "bg-signal text-ink" : "bg-paper text-ink"}`}>
                    <d.icon className="size-5" aria-hidden />
                  </span>
                  <ArrowUpRight
                    className={`size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${i === 0 ? "text-signal" : "text-mist group-hover:text-ink"}`}
                    aria-hidden
                  />
                </div>
                <p className="mt-6 font-mono text-[11px] text-mist">{d.number}</p>
                <h3 className="mt-1 text-[20px] leading-tight font-semibold">{d.name}</h3>
                <p className={`mt-2.5 flex-1 text-[14.5px] leading-snug ${i === 0 ? "text-[#b5bdcc]" : "text-slate-ink"}`}>{d.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Outcomes this division drives">
                  {(drives[d.slug] ?? []).map((o) => (
                    <li
                      key={o}
                      className={`rounded-sm px-2 py-0.5 font-mono text-[10.5px] tracking-[0.1em] uppercase ${
                        i === 0 ? "bg-signal/15 text-signal" : "bg-paper text-signal-ink"
                      }`}
                    >
                      {o}
                    </li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-baseline sm:gap-6" data-reveal>
            <p className="shrink-0 font-mono text-[11px] tracking-[0.14em] text-mist uppercase">Industries we serve</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
              {industries.map((ind) => (
                <li key={ind.slug}>
                  <Link href={`/industries/${ind.slug}/`} className="text-slate-ink underline decoration-line decoration-1 underline-offset-4 transition-colors hover:text-ink hover:decoration-signal">
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Spotlight: SEO & AI Search */}
      <section className="on-dark section relative overflow-hidden bg-navy-900 text-white">
        <div className="grid-backdrop pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
        <div className="container-x relative grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow">Spotlight · Visibility</p>
            <h2 className="t-2 mt-4" data-reveal>
              SEO &amp; AI Search Optimization. <span className="serif-accent text-signal">Be the answer.</span>
            </h2>
            <p className="lede mt-6" data-reveal>
              Buyers still search Google. More and more, they also ask ChatGPT, Perplexity and Gemini to recommend a supplier. We help you show up, and stand out, in both.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row" data-reveal>
              <Link href={seoService.href} className="btn btn-primary">
                Explore SEO &amp; AI Search <ArrowRight className="arrow" aria-hidden />
              </Link>
              <Link href="/pricing/" className="btn btn-outline-light">
                Plans from $499/month
              </Link>
            </div>
          </div>
          <div data-reveal>
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {[
                { k: "Search", t: "Google & Bing", d: "Rank for buying-intent searches, organic and in the map pack." },
                { k: "AI in search", t: "Google AI features", d: "Give AI summaries clear, trustworthy content to draw from." },
                { k: "Assistants", t: "ChatGPT, Gemini, Claude", d: "Help assistants understand who you are and why you are credible." },
                { k: "Answer engines", t: "Perplexity & others", d: "Earn mentions from the sources they cite, and track them." },
              ].map((c) => (
                <li key={c.t} className="grid gap-1 py-4 sm:grid-cols-[150px_1fr] sm:gap-6 sm:py-5">
                  <p className="font-mono text-[10.5px] tracking-[0.12em] text-mist uppercase sm:pt-1">{c.k}</p>
                  <div>
                    <p className="text-[17px] font-semibold">{c.t}</p>
                    <p className="mt-1 hidden text-[14.5px] leading-relaxed text-[#b5bdcc] sm:block">{c.d}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[13px] text-mist">
              We never guarantee rankings or AI citations. We focus on the factors you can influence.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Process */}
      <section className="section" id="process">
        <div className="container-x">
          <SectionHeading eyebrow="How we work" title="From first call to measurable progress." align="center" />
          <ol className="relative mt-12 grid gap-6 sm:grid-cols-2 sm:gap-x-8 lg:mt-16 lg:grid-cols-4 lg:gap-6">
            <span className="absolute top-6 right-[12%] left-[12%] hidden h-px bg-line lg:block" aria-hidden />
            {process.map((s) => (
              <li key={s.n} className="relative flex gap-4 lg:block" data-reveal>
                <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-ink bg-white font-mono text-[12px] font-medium lg:size-12 lg:text-[13px]">{s.n}</span>
                <div>
                  <h3 className="text-[18px] font-semibold lg:mt-6 lg:text-[23px] lg:leading-tight">{s.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-snug text-slate-ink lg:mt-3 lg:text-[16px] lg:leading-relaxed">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex justify-center lg:mt-14" data-reveal>
            <Link href={ctas.assessment.href} className="btn btn-dark w-full sm:w-auto">
              Start with a free assessment <ArrowRight className="arrow" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="section border-t border-line bg-paper" id="faq">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-12">
          <div>
            <SectionHeading eyebrow="FAQ" title="Questions business owners ask us." />
            <p className="mt-6 text-[16px] text-slate-ink" data-reveal>
              Something else on your mind?{" "}
              <Link href="/contact/" className="font-semibold text-ink underline decoration-signal decoration-2 underline-offset-4">
                Ask our team
              </Link>
              .
            </p>
          </div>
          <FaqList faqs={homeFaqs} />
        </div>
      </section>

      {/* 8. Final CTA */}
      <CtaBand title={<>Let&apos;s build the engine behind <span className="serif-accent text-signal">your growth.</span></>} />
    </>
  );
}
