import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { IndustryCard } from "@/components/sections/Cards";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Typography";
import { PRIMARY_CTA, ROUTES, SECONDARY_CTA } from "@/content/navigation";
import { industries } from "@/content/industries";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Industries We Serve — SaaS, Property & More",
  description:
    "How OPERZAA helps SaaS, real estate, professional services, healthcare, e-commerce and hospitality businesses get found, win customers and run better.",
  path: ROUTES.industries,
});

const principles = [
  {
    title: "Your buyers come first",
    text: "We start by understanding how your customers research, compare and decide, because that shapes everything else.",
  },
  {
    title: "Sector rules respected",
    text: "Healthcare, legal, financial and property marketing each carry their own sensitivities. Accuracy and compliance come before volume.",
  },
  {
    title: "Your experts stay in control",
    text: "We structure and draft; your specialists review anything technical or regulated before it's published.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Industries", path: ROUTES.industries }]}
        eyebrow="Industries"
        title="Growth strategies shaped around how your customers decide"
        lead="Every sector has its own search behavior, buying cycle and operational pressures. We adapt our SEO, AI search, sales and operations support to the realities of your industry."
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

      <Section aria-labelledby="industries-heading">
        <SectionHeading
          id="industries-heading"
          eyebrow="Sectors we serve"
          title="Six industries, one disciplined approach"
          lead="Choose your sector to see the challenges we commonly see, and how OPERZAA can help."
        />
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <IndustryCard key={ind.slug} industry={ind} index={i} />
          ))}
        </div>
        <p data-reveal className="mt-8 text-[15px] text-slate-600">
          Don&apos;t see your industry? Our approach works for most businesses whose customers research online before buying.{" "}
          <Link href={ROUTES.contact} className="font-semibold text-accent-700 hover:underline">
            Tell us about yours
          </Link>
          .
        </p>
      </Section>

      <Section tone="sand" aria-labelledby="principles-heading">
        <SectionHeading id="principles-heading" eyebrow="How we approach any sector" title="Principles that travel across industries" />
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {principles.map((p, i) => (
            <div key={p.title} data-reveal style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties} className="border-t-2 border-accent-500 pt-6">
              <h3 className="text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <CTASection
        title="Let's talk about your market"
        body="Tell us about your sector, your customers and your goals. We'll share an honest view of where the opportunities are."
      />
    </>
  );
}
