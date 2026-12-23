import type { Metadata } from "next";
import { Aurora } from "@/components/ui/Aurora";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { FAQList } from "@/components/sections/FAQ";
import { CheckList, ProcessSteps } from "@/components/sections/Cards";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Typography";
import { JsonLd } from "@/components/seo/JsonLd";
import { contactHref, PRIMARY_CTA, ROUTES, SECONDARY_CTA } from "@/content/navigation";
import { divisions, getDivision, SEO_PAGE_HREF } from "@/content/services";
import { getIndustry } from "@/content/industries";
import { buildMetadata, serviceSchema } from "@/lib/seo";

type Props = { params: Promise<{ division: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return divisions.map((d) => ({ division: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { division: slug } = await params;
  const d = getDivision(slug);
  if (!d) return {};
  return buildMetadata({ title: d.meta.title, description: d.meta.description, path: d.href });
}

export default async function DivisionPage({ params }: Props) {
  const { division: slug } = await params;
  const d = getDivision(slug);
  if (!d) notFound();

  const relatedIndustries = d.relatedIndustries.map(getIndustry).filter((i) => i !== undefined);
  const isGrowth = d.slug === "growth-marketing";

  return (
    <>
      <PageHero
        breadcrumbs={[
          { name: "Services", path: ROUTES.services },
          { name: d.name, path: d.href },
        ]}
        eyebrow={`Division ${d.number} · ${d.name}`}
        title={d.hero.title}
        lead={d.hero.lead}
        actions={
          <>
            <ButtonLink href={contactHref({ service: d.enquiryKey })} size="lg" arrow>
              Discuss {d.name}
            </ButtonLink>
            <ButtonLink href={isGrowth ? SECONDARY_CTA.href : PRIMARY_CTA.href} size="lg" variant="secondary-dark">
              {isGrowth ? SECONDARY_CTA.label : PRIMARY_CTA.label}
            </ButtonLink>
          </>
        }
        aside={
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-300">Best suited to</p>
            <div className="mt-5">
              <CheckList items={d.idealFor} tone="dark" />
            </div>
          </div>
        }
      />

      {/* Introduction */}
      <Section aria-labelledby="intro-heading">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading id="intro-heading" eyebrow="The problem we solve" title={d.intro.heading} />
          </div>
          <div data-reveal className="space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg lg:col-span-7 lg:pt-10">
            {d.intro.body.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
        </div>
      </Section>

      {/* Services */}
      <Section tone="sand" aria-labelledby="services-heading">
        <SectionHeading
          id="services-heading"
          eyebrow="What's included"
          title={`${d.name} services`}
          lead="Use one service or combine several. Scope is agreed around your objectives, not a fixed template."
        />
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {d.services.map((s, i) => (
            <div
              key={s.name}
              data-reveal
              style={{ "--reveal-delay": `${(i % 3) * 70}ms` } as React.CSSProperties}
              className="flex h-full flex-col rounded-xl border border-sand-200 bg-white p-6 sm:p-7"
            >
              <span className="flex size-10 items-center justify-center rounded-lg bg-accent-50 text-accent-700">
                <s.icon className="size-5" aria-hidden="true" strokeWidth={1.85} />
              </span>
              <h3 className="mt-5 text-[17px] font-bold tracking-tight">{s.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.description}</p>
              {s.href && (
                <div className="mt-auto pt-5">
                  <ArrowLink href={s.href}>Learn more</ArrowLink>
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Growth & Marketing division: its packaged visibility service */}
      {isGrowth && (
        <Section compact aria-label="SEO and AI Search Optimization">
          <div
            data-reveal
            className="grid grid-cols-1 items-center gap-8 rounded-2xl bg-navy-950 p-8 text-slate-300 sm:p-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-8">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent-300">
                <Sparkles className="size-4" aria-hidden="true" /> Packaged visibility service
              </p>
              <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">SEO & AI Search Optimization packages</h2>
              <p className="mt-3 max-w-2xl">
                Three monthly packages: Foundation ($499), Momentum ($999) and Authority ($1,999). Each combines traditional SEO with
                AI search visibility work.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
              <ButtonLink href={SEO_PAGE_HREF} arrow>
                How it works
              </ButtonLink>
              <ButtonLink href={ROUTES.pricing} variant="secondary-dark">
                See pricing
              </ButtonLink>
            </div>
          </div>
        </Section>
      )}

      {/* Outcomes */}
      <Section aria-labelledby="outcomes-heading">
        <SectionHeading
          id="outcomes-heading"
          eyebrow="What you can expect"
          title="The outcomes we work towards"
          lead="These are the goals we design every engagement around. We report on progress against them, honestly, every month."
        />
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-sand-200 bg-sand-200 sm:grid-cols-2 lg:grid-cols-4">
          {d.outcomes.map((o, i) => (
            <div key={o.title} data-reveal style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties} className="bg-white p-7">
              <span className="font-mono text-xs tracking-[0.15em] text-accent-700">0{i + 1}</span>
              <h3 className="mt-4 text-lg font-bold tracking-tight">{o.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{o.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Approach */}
      <Section tone="dark" className="overflow-hidden" aria-labelledby="approach-heading">
        <Aurora />
        <SectionHeading
          id="approach-heading"
          tone="dark"
          eyebrow="How we work"
          title="A clear, repeatable approach"
          lead="You'll always know what stage we're at, what we're working on, and what comes next."
        />
        <div className="mt-14">
          <ProcessSteps steps={d.approach} tone="dark" />
        </div>
      </Section>

      {/* Related industries */}
      {relatedIndustries.length > 0 && (
        <Section aria-labelledby="industries-heading">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading id="industries-heading" eyebrow="Industries" title="Particularly relevant for" />
            <div data-reveal>
              <ArrowLink href={ROUTES.industries}>All industries</ArrowLink>
            </div>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedIndustries.map((ind) => (
              <li key={ind.slug} data-reveal>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-sand-200 p-5 transition-colors hover:border-navy-950/25"
                >
                  <span className="flex items-center gap-3">
                    <ind.icon className="size-5 text-accent-600" aria-hidden="true" strokeWidth={1.85} />
                    <span className="font-semibold text-navy-950">{ind.name}</span>
                  </span>
                  <ArrowRight className="size-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-accent-600" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* FAQ */}
      <Section tone="sand" aria-labelledby="faq-heading">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-heading" eyebrow="FAQ" title={`${d.name}: common questions`} />
          </div>
          <div className="lg:col-span-8">
            <FAQList items={d.faqs} withSchema />
          </div>
        </div>
      </Section>

      <CTASection
        title={d.cta.title}
        body={d.cta.body}
        primary={{ label: `Discuss ${d.name}`, href: contactHref({ service: d.enquiryKey }) }}
        secondary={isGrowth ? SECONDARY_CTA : PRIMARY_CTA}
      />

      <JsonLd
        data={serviceSchema({
          name: d.name,
          description: d.meta.description,
          path: d.href,
          serviceType: d.services.map((s) => s.name).join(", "),
        })}
      />
    </>
  );
}
