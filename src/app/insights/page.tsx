import { buildMetadata } from "@/lib/seo";
import { PageHero, CtaBand } from "@/components/ui";
import { ArticleCard } from "@/components/ArticleCard";
import { articles } from "@/content/insights";
import { CategoryNav } from "@/components/CategoryNav";

export const metadata = buildMetadata({
  title: "Insights: SEO, AI Search and Business Growth",
  description:
    "Practical insights from OPERZAA on SEO, AI Search Optimization, digital marketing, sales and revenue operations, and AI automation for growing businesses.",
  path: "/insights/",
});

export default function InsightsPage() {
  // Published first, then drafts.
  const sorted = [...articles].sort((a, b) => (a.status === b.status ? b.date.localeCompare(a.date) : a.status === "published" ? -1 : 1));
  const [featured, ...rest] = sorted;
  return (
    <>
      <PageHero
        dark={false}
        eyebrow="Insights"
        title={<>Clear thinking on search, AI <span className="serif-accent text-signal-ink">and growth.</span></>}
        lede="Practical, jargon-free guidance for business owners and marketing leaders. Articles marked Draft are structures in preparation and are not yet published."
        crumbs={[{ name: "Insights", path: "/insights/" }]}
      />
      <CategoryNav />
      <section className="section-tight">
        <div className="container-x">
          {featured && <ArticleCard article={featured} large />}
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
