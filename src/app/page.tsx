import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  HeartHandshake,
  LineChart,
  MessageSquare,
  Radar,
  Search,
  Sparkles,
  Timer,
  Users,
} from "lucide-react";
import { OperatingEngine } from "@/components/home/OperatingEngine";
import { VisibilityConsole } from "@/components/home/VisibilityConsole";
import { Aurora } from "@/components/ui/Aurora";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Placeholder } from "@/components/ui/Placeholder";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Typography";
import { DivisionCard, ProcessSteps } from "@/components/sections/Cards";
import { OutcomeGrid } from "@/components/sections/Outcomes";
import { caseStudies, CaseStudyGrid, testimonials, Testimonials } from "@/components/sections/Proof";
import { FAQList } from "@/components/sections/FAQ";
import { CTASection } from "@/components/sections/CTASection";
import { PRIMARY_CTA, ROUTES, SECONDARY_CTA } from "@/content/navigation";
import { divisions } from "@/content/services";
import { industries } from "@/content/industries";
import { outcomeName } from "@/content/outcomes";
import { homeFaqs } from "@/content/faqs";
import type { OutcomeKey } from "@/content/types";
import { siteConfig } from "@/config/site";
import { buildMetadata, webPageSchema } from "@/lib/seo";
import { hueStyles, outcomeHue } from "@/lib/hues";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";

const HOME_TITLE = "OPERZAA — The Operating Engine Behind Growing Businesses";
const HOME_DESCRIPTION =
  "OPERZAA is a technology-enabled growth partner. We help businesses get discovered, win customers and run efficiently with specialist people, systems and AI.";

export const metadata = buildMetadata({
  title: HOME_TITLE,
  absoluteTitle: true,
  description: HOME_DESCRIPTION,
  path: "/",
});

/**
 * Homepage, in the order the brief sets out:
 * hero → introduction (outcomes) → challenges → divisions → why OPERZAA →
 * SEO & AI search spotlight → process → industries → results → FAQ → CTA.
 * Each section makes one point; the outcome model is introduced once and
 * then referenced, not repeated.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Outcomes />
      <Challenges />
      <Divisions />
      <WhyOperzaa />
      <VisibilitySpotlight />
      <Process />
      <Industries />
      <Results />
      <HomeFAQ />
      <JsonLd data={webPageSchema({ path: "/", name: HOME_TITLE, description: HOME_DESCRIPTION, hasBreadcrumb: false })} />
      <CTASection
        eyebrow="Let's talk"
        title="Let's build your next stage of growth."
        body="Tell us where you want your business to be in twelve months. We'll show you where you stand today and the most practical way forward."
      />
    </>
  );
}

const listMarkets = (m: string[]) => (m.length > 1 ? `${m.slice(0, -1).join(", ")} and ${m[m.length - 1]}` : m[0]);
const shortMarkets = siteConfig.markets.map((m) => (m === "United Kingdom" ? "the UK" : m === "United States" ? "the US" : m));

/* ═══════════════════════════ 1. HERO ═══════════════════════════ */

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pb-20 pt-14 sm:pt-20 lg:pb-28 lg:pt-24">
      <Aurora variant="hero" />

      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="animate-fade-up lg:col-span-7">
            <h1 className="text-[2.6rem] font-extrabold leading-[1.03] tracking-[-0.04em] text-white min-[400px]:text-5xl sm:text-6xl lg:text-[4.25rem]">
              The <span className="text-gradient-brand">operating engine</span> behind growing businesses.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl sm:leading-relaxed">
              We help businesses get discovered, win more customers and run more efficiently, with specialist teams, connected
              systems and practical AI working as one.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href={PRIMARY_CTA.href} size="lg" arrow>
                {PRIMARY_CTA.label}
              </ButtonLink>
              <ButtonLink href={SECONDARY_CTA.href} size="lg" variant="secondary-dark">
                {SECONDARY_CTA.label}
              </ButtonLink>
            </div>
            <p className="mt-6 text-sm text-slate-400">
              Free, no-obligation conversation. Serving {listMarkets(shortMarkets)}.
            </p>
          </div>

          <div className="animate-fade-up [animation-delay:200ms] lg:col-span-5">
            <OperatingEngine />
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ═══════════════════════════ 2. INTRODUCTION: THREE OUTCOMES ═══════════════════════════ */

function Outcomes() {
  return (
    <Section aria-labelledby="outcomes-heading">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading
            id="outcomes-heading"
            eyebrow="What we do"
            title={
              <>
                Three outcomes. <span className="text-gradient-brand-ink">One operating partner.</span>
              </>
            }
          />
        </div>
        <p data-reveal className="text-base leading-relaxed text-slate-600 sm:text-lg lg:col-span-6 lg:pt-12">
          Growth rarely stalls in one department. OPERZAA works across all three, so your business becomes{" "}
          <strong className="font-semibold text-navy-950">easier to find, easier to choose and easier to run</strong>, with
          one partner accountable for how the pieces fit together.
        </p>
      </div>
      <div className="mt-14">
        <OutcomeGrid variant="compact" />
      </div>
    </Section>
  );
}

/* ═══════════════════════════ 3. CHALLENGES ═══════════════════════════ */

const challenges: { title: string; description: string; help: string }[] = [
  {
    title: "Buyers can't find you",
    description: "Competitors appear first in search, maps and AI-generated answers, even when your offer is stronger.",
    help: "Visibility built on clear positioning, useful content and real authority.",
  },
  {
    title: "AI gives buyers an incomplete picture",
    description: "When prospects ask an AI assistant for recommendations, you're missing or described inaccurately.",
    help: "Consistent, credible information across the sources AI systems rely on.",
  },
  {
    title: "Interest isn't turning into pipeline",
    description: "People visit your website, but too few of them enquire, book or buy.",
    help: "Sharper messaging, simpler journeys and pages built to convert.",
  },
  {
    title: "Leads go cold before anyone follows up",
    description: "Enquiries wait in inboxes, and prospecting only happens when someone has spare time.",
    help: "Fast follow-up, SDR support, appointment setting and CRM discipline.",
  },
  {
    title: "Your team is stretched by repetitive work",
    description: "Skilled people spend hours on routine questions, data entry and manual updates.",
    help: "Dedicated support capacity, and automation for work that doesn't need a person.",
  },
  {
    title: "You can't see what's working",
    description: "Data sits in separate tools, and reports describe activity rather than outcomes.",
    help: "Connected reporting on enquiries, pipeline, revenue and efficiency.",
  },
];

function Challenges() {
  return (
    <Section tone="sand" aria-labelledby="challenges-heading">
      <SectionHeading
        id="challenges-heading"
        eyebrow="Challenges we solve"
        title="Where growth usually stalls"
        lead="Most businesses we speak to recognize at least one of these. Each has a practical fix."
      />
      <ol className="mt-12 grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:grid-cols-3">
        {challenges.map((c, i) => (
          <li
            key={c.title}
            data-reveal
            style={{ "--reveal-delay": `${(i % 3) * 70}ms` } as React.CSSProperties}
            className="flex flex-col border-t border-sand-300/80 py-6 sm:py-7"
          >
            <span className="font-mono text-xs tracking-[0.15em] text-slate-500">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 text-lg font-bold tracking-tight">{c.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-slate-600 max-sm:hidden">{c.description}</p>
            <p className="mt-3 flex gap-2 text-sm font-medium leading-relaxed text-navy-950 sm:mt-4">
              <ArrowRight className="mt-[3px] size-4 shrink-0 text-accent-600" aria-hidden="true" />
              <span>
                <span className="sr-only">How we help: </span>
                {c.help}
              </span>
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ═══════════════════════════ 4. DIVISIONS ═══════════════════════════ */

function Divisions() {
  return (
    <Section aria-labelledby="divisions-heading">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          id="divisions-heading"
          eyebrow="How we deliver"
          title="Four specialist divisions, run as one team"
          lead="Start with the outcome that matters most now and add capabilities as you grow."
        />
        <div data-reveal className="shrink-0">
          <ArrowLink href={ROUTES.services}>All services</ArrowLink>
        </div>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {divisions.map((d, i) => (
          <DivisionCard key={d.slug} division={d} index={i} />
        ))}
      </div>
    </Section>
  );
}

/* ═══════════════════════════ 5. WHY OPERZAA ═══════════════════════════ */

const reasons = [
  {
    title: "Technology at the core",
    description: "Modern tools, connected data and practical AI, so improvements compound instead of depending on manual effort.",
  },
  {
    title: "Outcomes over activity",
    description: "We report on enquiries, pipeline, revenue and efficiency in plain business language, not vanity metrics.",
  },
  {
    title: "Honest expectations",
    description: "No guaranteed rankings, AI mentions or overnight results. We explain what's realistic and how we'll measure it.",
  },
  {
    title: "Built for international clients",
    description: `Based in ${siteConfig.baseCountry}, working with businesses in ${listMarkets(shortMarkets)}, with communication planned around your time zone.`,
  },
];

function WhyOperzaa() {
  return (
    <Section tone="dark" className="overflow-hidden" aria-labelledby="why-heading">
      <Aurora />
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            id="why-heading"
            tone="dark"
            eyebrow="Why OPERZAA"
            title="A growth partner with technology at its core"
            lead="Specialist people, connected systems and practical AI, held to the standard of honest, measurable results."
          />
          <div data-reveal className="mt-8">
            <ArrowLink href={ROUTES.about} tone="dark">
              About OPERZAA
            </ArrowLink>
          </div>
        </div>
        <ol className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-7">
          {reasons.map((r, i) => (
            <li
              key={r.title}
              data-reveal
              style={{ "--reveal-delay": `${(i % 2) * 80}ms` } as React.CSSProperties}
              className="border-t border-white/10 py-7"
            >
              <span className="font-mono text-xs tracking-[0.15em] text-accent-300">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-bold tracking-tight text-white">{r.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-400">{r.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/* ═══════════════════════════ 6. VISIBILITY SPOTLIGHT (SEO + AI SEARCH) ═══════════════════════════ */

function VisibilitySpotlight() {
  return (
    <Section aria-labelledby="visibility-heading">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading
            id="visibility-heading"
            eyebrow="Capability spotlight"
            title="Discoverable in search and AI-powered answers"
            lead="Buyers still search Google, and they increasingly ask AI assistants for a shortlist. Our SEO & AI Search Optimization service helps your business be found, understood accurately and chosen in both."
          />
          <div data-reveal className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-sand-200 p-5">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
                <Search className="size-3.5" aria-hidden="true" /> Search engines
              </p>
              <p className="mt-3 font-semibold text-navy-950">Found for buying searches</p>
              <p className="mt-1 text-sm text-slate-600">Google, Bing and Maps, for the searches that signal real intent.</p>
            </div>
            <div className="rounded-xl border border-accent-200 bg-gradient-to-br from-accent-50 to-azure-50/70 p-5">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent-700">
                <Sparkles className="size-3.5" aria-hidden="true" /> AI assistants
              </p>
              <p className="mt-3 font-semibold text-navy-950">Referenced in answers</p>
              <p className="mt-1 text-sm text-slate-600">ChatGPT, Perplexity, Copilot and Google&apos;s AI features.</p>
            </div>
          </div>
          <p data-reveal className="mt-6 text-sm leading-relaxed text-slate-500">
            Progress is reported in enquiries, not just traffic. We never guarantee rankings or AI mentions.
          </p>
          <div data-reveal className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
            <ButtonLink href={ROUTES.seo} variant="navy" arrow>
              Explore SEO & AI Search
            </ButtonLink>
            <ArrowLink href={SECONDARY_CTA.href}>{SECONDARY_CTA.label}</ArrowLink>
          </div>
        </div>

        <div data-reveal className="relative max-sm:hidden lg:col-span-6">
          {/* Coloured light behind the panel */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-accent-400/25 via-azure-400/15 to-iris-400/25 blur-2xl"
          />
          <div className="relative isolate overflow-hidden rounded-2xl bg-navy-950 p-4 sm:p-6">
            <Aurora />
            <VisibilityConsole />
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ═══════════════════════════ 7. PROCESS ═══════════════════════════ */

const processSteps = [
  { title: "Discovery call", description: "A focused conversation about your goals, your market and where growth is stalling." },
  { title: "Assessment", description: "We review how you're found, how you convert and how you operate, to find what matters most." },
  { title: "Strategy & roadmap", description: "A prioritized plan with a clear scope, realistic timelines and the measures we'll report on." },
  { title: "Implementation", description: "Our specialists do the work, with the right tools, automation and reporting set up from the start." },
  { title: "Measure & refine", description: "Regular reporting on the measures we agreed, and adjustments based on evidence." },
];

function Process() {
  return (
    <Section tone="sand" aria-labelledby="process-heading">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          id="process-heading"
          eyebrow="How we work"
          title="From first call to measurable progress"
          lead="No long sales cycle and no mystery. You'll know what we're doing, why, and how we'll judge success."
        />
        <div data-reveal className="shrink-0">
          <ButtonLink href={PRIMARY_CTA.href} arrow>
            {PRIMARY_CTA.label}
          </ButtonLink>
        </div>
      </div>
      <div className="mt-12">
        <ProcessSteps steps={processSteps} />
      </div>
    </Section>
  );
}

/* ═══════════════════════════ 8. INDUSTRIES ═══════════════════════════ */

function Industries() {
  return (
    <Section aria-labelledby="industries-heading">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          id="industries-heading"
          eyebrow="Industries"
          title="Built for competitive markets"
          lead="Our approach adapts to how buyers research, decide and stay loyal in your sector."
        />
        <div data-reveal className="shrink-0">
          <ArrowLink href={ROUTES.industries}>All industries</ArrowLink>
        </div>
      </div>
      <ul className="mt-12 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((ind, i) => (
          <li key={ind.slug} data-reveal style={{ "--reveal-delay": `${(i % 3) * 60}ms` } as React.CSSProperties}>
            <Link href={`/industries/${ind.slug}`} className="group flex h-full gap-4 border-t border-sand-200 py-6">
              <ind.icon className="mt-0.5 size-5 shrink-0 text-accent-600" aria-hidden="true" strokeWidth={1.85} />
              <span className="min-w-0">
                <span className="flex items-center gap-1.5 font-semibold text-navy-950 group-hover:text-accent-700">
                  {ind.name}
                  <ArrowUpRight
                    className="size-4 text-slate-300 transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-600"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1.5 block text-sm leading-relaxed text-slate-600">{ind.summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ═══════════════════════════ 9. RESULTS ═══════════════════════════ */

const measures: { icon: typeof Search; label: string; outcome: OutcomeKey }[] = [
  { icon: Radar, label: "Discoverability for priority searches and AI prompts", outcome: "visibility" },
  { icon: MessageSquare, label: "Qualified enquiries and conversion rates", outcome: "growth" },
  { icon: Users, label: "Pipeline, meetings booked and lead response times", outcome: "growth" },
  { icon: LineChart, label: "Revenue impact, wherever data allows", outcome: "growth" },
  { icon: HeartHandshake, label: "Customer response and resolution times", outcome: "operations" },
  { icon: Timer, label: "Hours returned to your team through automation", outcome: "operations" },
];

function Results() {
  const hasProof = caseStudies.length > 0 || testimonials.length > 0;
  return (
    <Section tone="sand" aria-labelledby="results-heading">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            id="results-heading"
            eyebrow="Results & case studies"
            title="Results you can verify, not claims you have to trust"
            lead="We publish case studies only with client approval and verified data. Until then, here is what every engagement is measured on."
          />
        </div>
        <ul data-reveal className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:col-span-7 lg:pt-2">
          {measures.map((m) => {
            const hue = hueStyles[outcomeHue[m.outcome]];
            return (
              <li key={m.label} className="flex items-start gap-3 border-t border-sand-300/80 py-4">
                <m.icon className={cn("mt-0.5 size-5 shrink-0", hue.ink)} aria-hidden="true" strokeWidth={1.85} />
                <span>
                  <span className="block text-[15px] font-medium leading-snug text-navy-950">{m.label}</span>
                  <span className={cn("mt-1 block font-mono text-[10px] uppercase tracking-[0.16em]", hue.ink)}>
                    {outcomeName(m.outcome)}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {hasProof ? (
        <div className="mt-14">
          {caseStudies.length > 0 && <CaseStudyGrid />}
          {testimonials.length > 0 && <Testimonials className="mt-5" />}
        </div>
      ) : (
        <Placeholder label="Case studies & testimonials" className="mt-14 p-6">
          <span className="block max-w-3xl">
            Client case studies and testimonials will be published here once clients approve them and results are verified. We
            don&apos;t publish invented results or endorsements.
          </span>
        </Placeholder>
      )}
    </Section>
  );
}

/* ═══════════════════════════ 10. FAQ ═══════════════════════════ */

function HomeFAQ() {
  return (
    <Section aria-labelledby="faq-heading">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-heading" eyebrow="FAQ" title="Questions business leaders ask us" />
          <div data-reveal className="mt-8 space-y-3 text-[15px] text-slate-600 max-lg:hidden">
            <p>Can&apos;t find your answer?</p>
            <ArrowLink href={ROUTES.contact}>Ask our team directly</ArrowLink>
          </div>
        </div>
        <div className="lg:col-span-8">
          <FAQList items={homeFaqs} withSchema />
          <p className="mt-6 text-sm text-slate-500">
            Looking for pricing?{" "}
            <Link href={ROUTES.pricing} className="font-medium text-accent-700 underline-offset-4 hover:underline">
              See how engagements are priced
            </Link>
            <span className="lg:hidden">
              {" "}
              or{" "}
              <Link href={ROUTES.contact} className="font-medium text-accent-700 underline-offset-4 hover:underline">
                ask our team directly
              </Link>
            </span>
            .
          </p>
        </div>
      </div>
    </Section>
  );
}
