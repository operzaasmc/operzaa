import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { ArticleCard } from "@/components/insights/ArticleParts";
import { CategoryNav } from "@/components/insights/CategoryNav";
import { Section } from "@/components/ui/Section";
import { ROUTES, SECONDARY_CTA } from "@/content/navigation";
import { articles } from "@/content/insights";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Insights — SEO, AI Search & Business Growth",
  description:
    "Practical guidance from OPERZAA on SEO, AI search, digital marketing, revenue operations and automation for growing businesses.",
  path: ROUTES.insights,
});

export default function InsightsPage() {
  const [featured, ...rest] = articles;

  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Insights", path: ROUTES.insights }]}
        eyebrow="Insights"
        title="Clear thinking on search, AI and business growth"
        lead="Practical, hype-free guidance for business owners and marketing leaders on SEO, AI Search Optimization, digital marketing, revenue operations and automation."
      />

      <Section compact aria-label="Articles">
        <CategoryNav />

        <div className="mt-12 space-y-6">
          {featured && <ArticleCard article={featured} featured headingLevel="h2" />}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((a, i) => (
              <ArticleCard key={a.slug} article={a} index={i} headingLevel="h2" />
            ))}
            <div className="flex flex-col justify-center rounded-xl border border-dashed border-sand-300 p-7 text-[15px] text-slate-600">
              <p className="font-semibold text-navy-950">More insights are on the way</p>
              <p className="mt-2 leading-relaxed">
                New articles will appear here as they&apos;re published. Each one is written to answer a real question our
                clients ask.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <CTASection
        eyebrow="Put it into practice"
        title="See how your business performs in search and AI answers"
        body="Request a free visibility assessment and we'll show you the opportunities specific to your website."
        primary={SECONDARY_CTA}
      />
    </>
  );
}
