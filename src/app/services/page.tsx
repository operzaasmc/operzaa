import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { OutcomeGrid } from "@/components/sections/Outcomes";
import { CTASection } from "@/components/sections/CTASection";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Typography";
import { JsonLd } from "@/components/seo/JsonLd";
import { PRIMARY_CTA, ROUTES, SECONDARY_CTA } from "@/content/navigation";
import { divisions } from "@/content/services";
import { outcomeName } from "@/content/outcomes";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/config/site";

export const metadata = buildMetadata({
  title: "Services — Visibility, Growth & Operations",
  description:
    "OPERZAA's four divisions deliver visibility, growth and operations: marketing, sales and revenue operations, customer experience, and AI automation.",
  path: ROUTES.services,
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Services", path: ROUTES.services }]}
        eyebrow="Services"
        title="Visibility, growth and operations, delivered as one system"
        lead="Four specialist divisions organized around the outcomes you need. Start with the one that matters most now and add others as your business grows."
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
      />

      {/* Outcomes */}
      <Section aria-labelledby="outcomes-heading">
        <SectionHeading
          id="outcomes-heading"
          eyebrow="Organized around outcomes"
          title="Start with the outcome you need"
          lead="Every engagement is built around one or more of three outcomes, each delivered by specialist divisions working to the same commercial goals."
        />
        <div className="mt-14">
          <OutcomeGrid />
        </div>
      </Section>

      {/* Divisions */}
      <Section tone="sand" aria-labelledby="divisions-heading">
        <SectionHeading
          id="divisions-heading"
          eyebrow="Our divisions"
          title="Four divisions, one accountable partner"
          lead="Each division has its own specialists and processes, and they share one goal: measurable growth for your business."
        />
        <div className="mt-14 divide-y divide-sand-200 border-y border-sand-200">
          {divisions.map((d) => (
            <article key={d.slug} data-reveal className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-4">
                  <span className="flex size-12 items-center justify-center rounded-lg bg-navy-950 text-accent-300">
                    <d.icon className="size-6" aria-hidden="true" strokeWidth={1.75} />
                  </span>
                  <span className="font-mono text-xs tracking-[0.15em] text-slate-400">DIVISION {d.number}</span>
                  <span className="rounded bg-accent-50 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent-800 ring-1 ring-inset ring-accent-200">
                    <span className="sr-only">Drives: </span>
                    {d.drives.map(outcomeName).join(" · ")}
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl">
                  <Link href={d.href} className="hover:text-accent-700">
                    {d.name}
                  </Link>
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">{d.summary}</p>
                <Link
                  href={d.href}
                  className="group mt-4.5 inline-flex items-center gap-1.5 py-1.5 text-sm font-semibold text-accent-700 hover:text-navy-950"
                >
                  Explore {d.name}
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
              <ul className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:col-span-7">
                {d.services.map((s) => (
                  <li key={s.name} className="flex gap-3">
                    <s.icon className="mt-0.5 size-5 shrink-0 text-accent-600" aria-hidden="true" strokeWidth={1.85} />
                    <span>
                      <span className="block text-[15px] font-semibold text-navy-950">{s.name}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-slate-600">{s.description}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <CTASection
        title="Not sure where to start?"
        body="Most growth problems have more than one possible fix. On a discovery call, we'll help you identify the one most likely to make a measurable difference first."
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "OPERZAA service divisions",
          itemListElement: divisions.map((d, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: d.name,
            url: absoluteUrl(d.href),
          })),
        }}
      />
    </>
  );
}
