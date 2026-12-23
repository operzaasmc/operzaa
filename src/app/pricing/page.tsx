import { Blocks, FileSearch, Layers, LineChart, ShieldCheck, X } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { FAQList } from "@/components/sections/FAQ";
import { PricingCard, PricingComparison } from "@/components/pricing/Pricing";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Typography";
import { JsonLd } from "@/components/seo/JsonLd";
import { contactHref, PRIMARY_CTA, ROUTES, SECONDARY_CTA } from "@/content/navigation";
import { PACKAGE_LINE, pricingExclusions, pricingFaqs, pricingTiers } from "@/content/pricing";
import { divisions } from "@/content/services";
import { buildMetadata, serviceSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Pricing — SEO & AI Search Optimization Packages",
  description:
    "Transparent monthly pricing for SEO and AI Search Optimization: Foundation $499, Momentum $999 and Authority $1,999 per month. Custom proposals available.",
  path: ROUTES.pricing,
});

const included = [
  { icon: FileSearch, title: "Audit-led scope", text: "Deliverables are agreed after your audit, based on what will make the most difference." },
  { icon: Layers, title: "SEO and AI search together", text: "Every package includes AI search visibility work alongside traditional SEO." },
  { icon: LineChart, title: "Plain-language reporting", text: "Monthly reporting on what we did, what changed and what comes next." },
  { icon: ShieldCheck, title: "Guideline-compliant methods", text: "No link schemes, fake reviews or tactics that put your website at risk." },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Pricing", path: ROUTES.pricing }]}
        eyebrow="Pricing"
        title="Clear pricing for SEO & AI Search Optimization"
        lead="Three monthly packages for our search and AI visibility service, with a clear scope agreed after we understand your business. Sales, customer experience and automation engagements are scoped individually."
        className="pb-36 sm:pb-40 lg:pb-44"
      />

      {/* Cards overlap the hero */}
      <section aria-labelledby="packages-heading" className="relative -mt-24 pb-20 sm:-mt-28 lg:pb-28">
        <h2 id="packages-heading" className="sr-only">
          Packages
        </h2>
        <Container>
          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
            {pricingTiers.map((t, i) => (
              <PricingCard key={t.id} tier={t} index={i} />
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-slate-500">
            Prices in US dollars. Advertising spend, major website development and specialist third-party costs are billed separately.
          </p>
        </Container>
      </section>

      {/* Included in every package */}
      <Section tone="sand" compact aria-labelledby="included-heading">
        <h2 id="included-heading" className="text-center font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent-700">
          Included in every package
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {included.map((item, i) => (
            <div key={item.title} data-reveal style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}>
              <item.icon className="size-6 text-accent-600" aria-hidden="true" strokeWidth={1.75} />
              <h3 className="mt-4 text-base font-bold">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Comparison */}
      <Section aria-labelledby="compare-heading">
        <SectionHeading
          id="compare-heading"
          eyebrow="Compare packages"
          title="What's included in each package"
          lead="Exact quantities of content, links and other deliverables are set during scoping, because the right amount depends on your website, market and competition."
        />
        <div data-reveal className="mt-12">
          <PricingComparison />
        </div>
      </Section>

      {/* Exclusions + custom */}
      <Section tone="sand" aria-labelledby="exclusions-heading">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div data-reveal className="rounded-2xl border border-sand-200 bg-white p-8 sm:p-10">
            <h2 id="exclusions-heading" className="text-2xl font-bold tracking-tight">
              What&apos;s not included
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              To keep pricing transparent, these costs are always separate and discussed with you before anything is incurred.
            </p>
            <ul className="mt-6 space-y-4">
              {pricingExclusions.map((e) => (
                <li key={e} className="flex gap-3 text-[15px] text-slate-700">
                  <X className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden="true" strokeWidth={2.5} />
                  {e}
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal className="relative isolate overflow-hidden rounded-2xl bg-navy-950 p-8 text-slate-300 sm:p-10">
            <div aria-hidden="true" className="bg-grid-dark absolute inset-0 -z-10 opacity-60" />
            <Blocks className="size-7 text-accent-300" aria-hidden="true" strokeWidth={1.6} />
            <h2 className="mt-5 text-2xl font-bold tracking-tight text-white">Need a custom package?</h2>
            <p className="mt-3 text-[15px] leading-relaxed">
              For multiple locations, multiple markets or languages, enterprise websites, or SEO combined with sales, customer
              experience or automation services, we&apos;ll prepare a proposal around your requirements.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={contactHref({ service: "seo-ai-search", pkg: "custom" })} arrow>
                Request custom pricing
              </ButtonLink>
              <ButtonLink href={PRIMARY_CTA.href} variant="secondary-dark">
                {PRIMARY_CTA.label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* Other divisions */}
      <Section compact aria-labelledby="other-heading">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 id="other-heading" className="text-2xl font-bold tracking-tight">
              Pricing for our other divisions
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              Sales & revenue operations, customer experience and AI & automation services are scoped individually, based on
              volume, hours of coverage and complexity.
            </p>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-7">
            {divisions.slice(1).map((d) => (
              <li key={d.slug} className="rounded-xl border border-sand-200 p-5">
                <d.icon className="size-5 text-accent-600" aria-hidden="true" strokeWidth={1.85} />
                <p className="mt-3 font-semibold text-navy-950">{d.name}</p>
                <ArrowLink href={contactHref({ service: d.enquiryKey })} className="mt-3">
                  Get a quote
                </ArrowLink>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="sand" aria-labelledby="faq-heading">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-heading" eyebrow="FAQ" title="Pricing questions" />
          </div>
          <div className="lg:col-span-8">
            <FAQList items={pricingFaqs} withSchema />
          </div>
        </div>
      </Section>

      <CTASection
        eyebrow="Not sure which package?"
        title="Start with a free visibility assessment"
        body="We'll review your website and search presence, then recommend the package that fits your goals, or tell you honestly if you don't need one yet."
        primary={SECONDARY_CTA}
        secondary={PRIMARY_CTA}
      />

      <JsonLd
        data={serviceSchema({
          name: "SEO & AI Search Optimization",
          description: "Monthly SEO and AI Search Optimization packages from OPERZAA.",
          path: ROUTES.seo,
          serviceType: "Search Engine Optimization; AI Search Optimization",
          offers: pricingTiers.map((t) => ({ name: `${PACKAGE_LINE}: ${t.name}`, price: t.price, description: t.audience })),
        })}
      />
    </>
  );
}
