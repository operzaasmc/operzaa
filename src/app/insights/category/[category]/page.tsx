import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { ArticleCard } from "@/components/insights/ArticleParts";
import { CategoryNav } from "@/components/insights/CategoryNav";
import { ArrowLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { ROUTES } from "@/content/navigation";
import { articles, getCategory, insightCategories } from "@/content/insights";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return insightCategories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const cat = getCategory(slug);
  if (!cat) return {};
  const hasPublished = articles.some((a) => a.category === cat.slug && a.status === "published");
  return buildMetadata({
    title: `${cat.name} Insights`,
    description: cat.description,
    path: `/insights/category/${cat.slug}`,
    // Avoid indexing thin category pages until they contain published articles.
    noindex: !hasPublished,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();

  const items = articles.filter((a) => a.category === cat.slug);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { name: "Insights", path: ROUTES.insights },
          { name: cat.name, path: `/insights/category/${cat.slug}` },
        ]}
        eyebrow="Insights category"
        title={cat.name}
        lead={cat.description}
      />
      <Section compact aria-label={`${cat.name} articles`}>
        <CategoryNav active={cat.slug} />
        {items.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((a, i) => (
              <ArticleCard key={a.slug} article={a} index={i} headingLevel="h2" />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-xl border border-dashed border-sand-300 p-10 text-center">
            <p className="text-lg font-semibold text-navy-950">No articles in this category yet</p>
            <p className="mx-auto mt-2 max-w-md text-[15px] text-slate-600">
              We&apos;re preparing content on {cat.name.toLowerCase()}. In the meantime, explore our other insights.
            </p>
            <div className="mt-6">
              <ArrowLink href={ROUTES.insights}>View all insights</ArrowLink>
            </div>
          </div>
        )}
      </Section>
      <CTASection
        title="Have a specific question?"
        body="If you'd rather talk it through, book a discovery call and we'll give you a straight answer."
      />
    </>
  );
}
