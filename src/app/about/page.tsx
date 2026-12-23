import { Cpu, Gauge, Handshake, Lightbulb, Settings2, Target, UserRound } from "lucide-react";
import { Aurora } from "@/components/ui/Aurora";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Typography";
import { PRIMARY_CTA, ROUTES, SECONDARY_CTA } from "@/content/navigation";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Us — Technology-Enabled Growth Partner",
  description:
    "OPERZAA combines growth strategy, specialist people, modern technology and practical AI to help businesses build visibility, revenue and efficiency.",
  path: ROUTES.about,
});

const philosophy = [
  { icon: Gauge, title: "Growth should be measurable", text: "If we can't explain how an activity contributes to your goals, we shouldn't be doing it." },
  { icon: Cpu, title: "Technology should solve real problems", text: "We use AI and automation where they make work faster, better or cheaper, not to sound modern." },
  { icon: Settings2, title: "Strong operations support sustainable growth", text: "Demand is only valuable if your business can respond to it well. Operations matter as much as marketing." },
  { icon: Target, title: "Every business deserves its own strategy", text: "Plans are built around your objectives, market and resources, not copied from a template." },
  { icon: Handshake, title: "Long-term partnerships over short-term transactions", text: "We'd rather earn the next year of your business than oversell the next month." },
];

const approach = [
  {
    title: "Human expertise",
    text: "Strategists and specialists who understand search, sales and operations, and who take responsibility for the work.",
  },
  {
    title: "Modern technology",
    text: "Professional tools for research, monitoring and reporting, so decisions are grounded in data.",
  },
  {
    title: "AI applied responsibly",
    text: "AI speeds up analysis and repetitive work, with people reviewing quality, accuracy and judgement calls.",
  },
  {
    title: "Operational discipline",
    text: "Documented processes, clear ownership and regular reporting, so you always know what is happening.",
  },
];

/**
 * Leadership team. Empty until real profiles are supplied, and the section stays
 * hidden while it is. Add people as { name, role, bio } and it appears.
 */
const leadership: { name: string; role: string; bio: string }[] = [];

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "About", path: ROUTES.about }]}
        eyebrow="About OPERZAA"
        title="OPERZAA is a technology-enabled growth partner"
        lead="OPERZAA exists to help businesses navigate an increasingly competitive digital environment, so they can build visibility, generate revenue and operate more efficiently."
        actions={
          <>
            <ButtonLink href={PRIMARY_CTA.href} size="lg" arrow>
              {PRIMARY_CTA.label}
            </ButtonLink>
            <ButtonLink href={ROUTES.services} size="lg" variant="secondary-dark">
              Explore our services
            </ButtonLink>
          </>
        }
      />

      {/* Who we are */}
      <Section aria-labelledby="who-heading">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading id="who-heading" eyebrow="Who we are" title="A growth partner built for how businesses compete today" />
          </div>
          <div data-reveal className="space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg lg:col-span-7 lg:pt-10">
            <p>
              Customers now discover businesses through search engines, maps, review platforms and AI assistants, often before
              they ever speak to anyone. At the same time, the businesses that win those customers need the operational capacity
              to respond quickly and serve them well.
            </p>
            <p>
              OPERZAA brings these two sides together. We combine digital growth strategies, human expertise, modern technology
              and AI-powered solutions to help businesses build visibility, generate revenue and operate more efficiently.
            </p>
            <p>
              We are an international B2B company based in {siteConfig.baseCountry}, working with small and medium-sized
              businesses, SaaS and technology companies, startups, real estate companies, professional services firms and
              established companies across the United Kingdom, United States, Canada, Australia and other markets.
            </p>
          </div>
        </div>
      </Section>

      {/* Mission & vision */}
      <Section tone="sand" aria-label="Mission and vision">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div data-reveal className="relative isolate overflow-hidden rounded-2xl bg-navy-950 p-8 sm:p-12">
            <div aria-hidden="true" className="bg-grid-dark absolute inset-0 -z-10 opacity-60" />
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-300">Our mission</p>
            <h2 className="mt-5 text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
              To help businesses become easier to find, easier to choose and easier to run.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-slate-300 sm:text-base">
              We do that through specialist people, connected systems and practical AI, delivered with the transparency our
              clients deserve.
            </p>
          </div>
          <div data-reveal className="rounded-2xl border border-sand-200 bg-white p-8 sm:p-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-700">Our vision</p>
            <h2 className="mt-5 text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
              To be the operating engine behind growing businesses worldwide.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-slate-600 sm:text-base">
              A partner that connects visibility, revenue and operations into one system, so ambitious businesses can grow
              without losing control of quality or cost.
            </p>
          </div>
        </div>
      </Section>

      {/* Approach */}
      <Section aria-labelledby="approach-heading">
        <SectionHeading
          id="approach-heading"
          eyebrow="Our approach"
          title="People, technology and process, working together"
          lead="Neither people nor tools are enough on their own. We combine them deliberately."
        />
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-sand-200 bg-sand-200 sm:grid-cols-2 lg:grid-cols-4">
          {approach.map((a, i) => (
            <div key={a.title} data-reveal style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties} className="bg-white p-7">
              <span className="font-mono text-xs tracking-[0.15em] text-accent-700">0{i + 1}</span>
              <h3 className="mt-4 text-lg font-bold tracking-tight">{a.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{a.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Values */}
      <Section tone="dark" className="overflow-hidden" aria-labelledby="values-heading">
        <Aurora />
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              id="values-heading"
              tone="dark"
              eyebrow="Our values"
              title="What we believe"
              lead="These principles guide how we advise clients, how we deliver, and what we decline to do."
            />
            <div data-reveal className="mt-8 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <Lightbulb className="mt-0.5 size-5 shrink-0 text-accent-300" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-slate-300">
                That&apos;s also why you won&apos;t find invented statistics, testimonials or guaranteed results anywhere on this website.
              </p>
            </div>
          </div>
          <ul className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {philosophy.map((p, i) => (
              <li key={p.title} data-reveal style={{ "--reveal-delay": `${(i % 2) * 70}ms` } as React.CSSProperties}>
                <span className="flex size-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-accent-300">
                  <p.icon className="size-5" aria-hidden="true" strokeWidth={1.85} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-400">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Where we work */}
      <Section aria-labelledby="where-heading">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading
              id="where-heading"
              eyebrow="Where we work"
              title="Based in Pakistan. Working internationally."
              lead="We work remotely with clients across several time zones. Meeting times, response windows and reporting schedules are agreed around your business hours."
            />
          </div>
          <ul data-reveal className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {siteConfig.markets.map((m) => (
              <li key={m} className="flex items-center justify-between rounded-xl border border-sand-200 p-5">
                <span className="font-semibold text-navy-950">{m}</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-700">Primary market</span>
              </li>
            ))}
            <li className="flex items-center justify-between rounded-xl border border-dashed border-sand-300 p-5 sm:col-span-2">
              <span className="font-semibold text-navy-950">Other international markets</span>
              <span className="text-sm text-slate-500">Discussed case by case</span>
            </li>
          </ul>
        </div>
      </Section>

      {/* Leadership */}
      {leadership.length > 0 && (
        <Section tone="sand" aria-labelledby="team-heading">
          <SectionHeading id="team-heading" eyebrow="Leadership" title="The people behind OPERZAA" />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((person) => (
              <article key={person.name} data-reveal className="rounded-xl border border-sand-200 bg-white p-7">
                <div className="flex size-16 items-center justify-center rounded-full bg-sand-100 text-slate-400">
                  <UserRound className="size-7" aria-hidden="true" strokeWidth={1.5} />
                </div>
                <h3 className="mt-6 text-lg font-bold text-navy-950">{person.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{person.role}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{person.bio}</p>
              </article>
            ))}
          </div>
        </Section>
      )}
      <CTASection
        title="Let's build your next stage of growth."
        body="Whether you need to be found, chosen, or ready to scale, we'll help you find the most practical next step."
        primary={PRIMARY_CTA}
        secondary={SECONDARY_CTA}
      />
    </>
  );
}
