import type { Metadata } from "next";
import { Aurora } from "@/components/ui/Aurora";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowRight, Info } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { FAQList } from "@/components/sections/FAQ";
import { CheckList } from "@/components/sections/Cards";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Typography";
import { PRIMARY_CTA, ROUTES, SECONDARY_CTA } from "@/content/navigation";
import { getIndustry, industries } from "@/content/industries";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ industry: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ industry: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry: slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return buildMetadata({ title: ind.meta.title, description: ind.meta.description, path: `/industries/${ind.slug}` });
}

export default async function IndustryPage({ params }: Props) {
  const { industry: slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();

  const path = `/industries/${ind.slug}`;
  const others = industries.filter((i) => i.slug !== ind.slug);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { name: "Industries", path: ROUTES.industries },
          { name: ind.name, path },
        ]}
        eyebrow={`Industries · ${ind.name}`}
        title={ind.hero.title}
        lead={ind.hero.lead}
        actions={
          <>
            <ButtonLink href={PRIMARY_CTA.href} size="lg" arrow>
              {PRIMARY_CTA.label}
            </ButtonLink>
            <ButtonLink href={SECONDARY_CTA.href} size="lg" variant="secondary-dark">
              {SECONDARY_CTA.label}
            </ButtonLink>
          </>
        }
        aside={
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm sm:p-8">
            <span className="flex size-12 items-center justify-center rounded-lg bg-accent-500 text-navy-950">
              <ind.icon className="size-6" aria-hidden="true" strokeWidth={1.75} />
            </span>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-accent-300">Business benefits</p>
            <div className="mt-4">
              <CheckList items={ind.benefits} tone="dark" />
            </div>
          </div>
        }
      />

      {/* Challenges */}
      <Section aria-labelledby="challenges-heading">
        <SectionHeading
          id="challenges-heading"
          eyebrow="Common challenges"
          title={`What often holds growth back in ${ind.name}`}
          lead="These are the patterns we commonly see in this sector. Your situation may differ, which is why every engagement starts with an assessment."
        />
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {ind.challenges.map((c, i) => (
            <div
              key={c.title}
              data-reveal
              style={{ "--reveal-delay": `${(i % 2) * 70}ms` } as React.CSSProperties}
              className="flex gap-5 rounded-xl border border-sand-200 p-6 sm:p-7"
            >
              <AlertCircle className="mt-0.5 size-5 shrink-0 text-slate-400" aria-hidden="true" strokeWidth={1.85} />
              <div>
                <h3 className="text-lg font-bold tracking-tight">{c.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{c.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* How we help */}
      <Section tone="dark" className="overflow-hidden" aria-labelledby="help-heading">
        <Aurora />
        <SectionHeading
          id="help-heading"
          tone="dark"
          eyebrow="How OPERZAA can help"
          title="Practical support, matched to your sector"
        />
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-2">
          {ind.howWeHelp.map((h, i) => (
            <div key={h.title} data-reveal style={{ "--reveal-delay": `${(i % 2) * 70}ms` } as React.CSSProperties} className="bg-navy-950 p-7 sm:p-8">
              <span className="font-mono text-xs tracking-[0.15em] text-accent-300">0{i + 1}</span>
              <h3 className="mt-4 text-xl font-bold text-white">{h.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-400">{h.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Relevant services */}
      <Section aria-labelledby="services-heading">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="services-heading" eyebrow="Relevant services" title="Where we'd typically start" />
            <div data-reveal className="mt-8 flex gap-3 rounded-xl border border-sand-200 bg-sand-50 p-5 text-sm leading-relaxed text-slate-600">
              <Info className="mt-0.5 size-4 shrink-0 text-accent-700" aria-hidden="true" />
              <p>
                We&apos;re building our published track record in this sector. We&apos;ll share relevant examples on a call where
                clients have given permission, and we never present hypothetical results as real ones.
              </p>
            </div>
          </div>
          <ul className="grid gap-3 lg:col-span-7">
            {ind.services.map((s, i) => (
              <li key={s.href + s.label} data-reveal style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}>
                <Link
                  href={s.href}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-sand-200 p-5 transition-colors hover:border-navy-950/25 hover:bg-sand-50"
                >
                  <span className="text-[17px] font-semibold text-navy-950">{s.label}</span>
                  <ArrowRight className="size-5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-accent-600" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="sand" aria-labelledby="faq-heading">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-heading" eyebrow="FAQ" title={`${ind.name}: common questions`} />
          </div>
          <div className="lg:col-span-8">
            <FAQList items={ind.faqs} withSchema />
          </div>
        </div>
      </Section>

      {/* Other industries */}
      <Section compact aria-labelledby="other-heading">
        <h2 id="other-heading" className="text-xl font-bold">
          Other industries we serve
        </h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link
                href={`/industries/${o.slug}`}
                className="inline-flex items-center gap-2 rounded-lg border border-sand-200 px-4 py-2.5 text-sm font-medium text-navy-950 transition-colors hover:border-navy-950/25 hover:bg-sand-50"
              >
                <o.icon className="size-4 text-accent-600" aria-hidden="true" />
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CTASection
        title={`Let's talk about growth in ${ind.name}`}
        body="Book a discovery call to talk through your goals, or request a free visibility assessment to see where your opportunities are."
        background="sand"
      />
    </>
  );
}
