import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { PageHero, CtaBand } from "@/components/ui";
import { ArticleCard } from "@/components/ArticleCard";
import { CategoryNav } from "@/components/CategoryNav";
import { articles, categories, getCategory, publishedArticles } from "@/content/insights";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCategory((await params).slug);
  if (!c) return {};
  const hasPublished = publishedArticles().some((a) => a.category === c.slug);
  return buildMetadata({
    title: `${c.name} Insights`,
    description: c.description,
    path: `/insights/category/${c.slug}/`,
    // Thin until there are published articles in it.
    noindex: !hasPublished,
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCategory((await params).slug);
  if (!c) notFound();
  const list = articles.filter((a) => a.category === c.slug);
  return (
    <>
      <PageHero
        dark={false}
        eyebrow="Insights"
        title={c.name}
        lede={c.description}
        crumbs={[
          { name: "Insights", path: "/insights/" },
          { name: c.name, path: `/insights/category/${c.slug}/` },
        ]}
      />
      <CategoryNav active={c.slug} />
      <section className="section-tight">
        <div className="container-x">
          {list.length ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {list.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          ) : (
            <p className="max-w-xl text-[17px] text-slate-ink">No articles in this category yet. New insights are on the way.</p>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
