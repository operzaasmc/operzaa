import type { Metadata } from "next";
import { Aurora } from "@/components/ui/Aurora";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronDown, Clock, PenLine, ScanSearch } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ArticleBlocks, ArticleCard, ArticleCover, articleMeta, DraftBanner } from "@/components/insights/ArticleParts";
import { TableOfContents } from "@/components/insights/TableOfContents";
import { CheckList } from "@/components/sections/Cards";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Placeholder } from "@/components/ui/Placeholder";
import { Badge } from "@/components/ui/Typography";
import { JsonLd } from "@/components/seo/JsonLd";
import { PRIMARY_CTA, ROUTES, SECONDARY_CTA } from "@/content/navigation";
import { articles, getArticle, relatedArticles } from "@/content/insights";
import { articleSchema, buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return buildMetadata({
    title: a.status === "draft" ? `[Draft] ${a.title}` : a.title,
    description: a.description,
    path: `/insights/${a.slug}`,
    type: "article",
    publishedTime: a.publishedAt,
    modifiedTime: a.updatedAt,
    // Drafts are kept out of search results until published.
    noindex: a.status === "draft",
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const path = `/insights/${article.slug}`;
  const { minutes, category, date } = articleMeta(article);
  const toc = article.sections.map((s) => ({ id: s.id, heading: s.heading }));
  const related = relatedArticles(article);

  return (
    <>
      <article>
        {/* Header */}
        <header className="relative isolate overflow-hidden bg-navy-950 pb-36 pt-10 lg:pb-44 lg:pt-14">
          <Aurora />
          <Container size="narrow">
            <Breadcrumbs
              items={[
                { name: "Insights", path: ROUTES.insights },
                ...(category ? [{ name: category.name, path: `/insights/category/${category.slug}` }] : []),
                { name: article.title, path },
              ]}
              className="mb-10"
            />
            <div className="flex flex-wrap items-center gap-2">
              {article.status === "draft" && <Badge tone="draft">Draft · Not yet published</Badge>}
              {category && (
                <Link href={`/insights/category/${category.slug}`}>
                  <Badge tone="dark">{category.name}</Badge>
                </Link>
              )}
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">{article.title}</h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300 sm:text-xl">{article.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <PenLine className="size-4" aria-hidden="true" /> {article.author.name}
              </span>
              <span>{date ? <time dateTime={article.publishedAt}>{date}</time> : "Publication date to be set"}</span>
              <span className="flex items-center gap-2">
                <Clock className="size-4" aria-hidden="true" /> {minutes} min read
              </span>
            </div>
          </Container>
        </header>

        {/* Featured image */}
        <Container size="narrow" className="-mt-24 lg:-mt-32">
          <div className="overflow-hidden rounded-2xl border border-white/10 shadow-[0_40px_80px_-40px_rgb(6_20_41/0.6)]">
            <ArticleCover article={article} priority />
          </div>
        </Container>

        {/* Body */}
        <Container className="pb-20 pt-12 lg:pb-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-28">
                <TableOfContents items={toc} />
                <div className="mt-10 rounded-xl border border-sand-200 bg-sand-50 p-5">
                  <ScanSearch className="size-5 text-accent-700" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-navy-950">How visible is your business?</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-slate-600">Get a free review of your search and AI visibility.</p>
                  <Link href={SECONDARY_CTA.href} className="mt-3 inline-block text-sm font-semibold text-accent-700 hover:underline">
                    {SECONDARY_CTA.label} →
                  </Link>
                </div>
              </div>
            </aside>

            <div className="min-w-0 lg:col-span-8 lg:col-start-5">
              {article.status === "draft" && <DraftBanner />}

              {/* Mobile table of contents */}
              <details className="group mt-6 rounded-xl border border-sand-200 p-5 lg:hidden">
                <summary className="flex items-center justify-between text-sm font-semibold text-navy-950">
                  Table of contents
                  <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <ol className="mt-4 space-y-2 text-[15px]">
                  {toc.map((t, i) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="text-slate-600 hover:text-accent-700">
                        {i + 1}. {t.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>

              <div className="article-body mt-8">
                <p className="text-[19px] leading-[1.75] text-slate-800">{article.intro}</p>

                {article.keyTakeaways && (
                  <div className="rounded-xl border border-sand-200 bg-sand-50 p-6 sm:p-7">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-700">Key takeaways</p>
                    <CheckList items={article.keyTakeaways} className="mt-4" />
                  </div>
                )}

                {article.sections.map((s) => (
                  <section key={s.id} aria-labelledby={s.id}>
                    <h2 id={s.id}>{s.heading}</h2>
                    <div className="space-y-5">
                      <ArticleBlocks blocks={s.blocks} />
                    </div>
                  </section>
                ))}
              </div>

              {/* Author */}
              <div className="mt-14 flex flex-col gap-4 border-t border-sand-200 pt-8 sm:flex-row sm:items-start">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-navy-950 font-display text-sm font-bold text-white">
                  OZ
                </span>
                <div className="flex-1">
                  <p className="text-sm text-slate-500">Written by</p>
                  <p className="font-semibold text-navy-950">{article.author.name}</p>
                  {article.status === "draft" && process.env.NODE_ENV === "development" && (
                    <Placeholder className="mt-3" label="Author placeholder">
                      Before publishing, attribute this article to a named author with relevant experience, and add a short bio.
                    </Placeholder>
                  )}
                </div>
              </div>

              {/* End CTA */}
              <div className="relative isolate mt-12 overflow-hidden rounded-2xl bg-navy-950 p-8 sm:p-10">
                <div aria-hidden="true" className="bg-grid-dark absolute inset-0 -z-10 opacity-60" />
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-300">Next step</p>
                <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">Want to know where your business stands?</h2>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate-300">
                  Our team will review your website, search presence and AI search visibility, and share the opportunities we find.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href={SECONDARY_CTA.href} arrow>
                    {SECONDARY_CTA.label}
                  </ButtonLink>
                  <ButtonLink href={PRIMARY_CTA.href} variant="secondary-dark">
                    {PRIMARY_CTA.label}
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="border-t border-sand-200 bg-sand-50 py-16 sm:py-20">
          <Container>
            <h2 id="related-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
              Related articles
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => (
                <ArticleCard key={r.slug} article={r} index={i} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {article.status === "published" && article.publishedAt && (
        <JsonLd
          data={articleSchema({
            title: article.title,
            description: article.description,
            path,
            authorName: article.author.name,
            publishedAt: article.publishedAt,
            updatedAt: article.updatedAt,
            image: article.image?.src,
          })}
        />
      )}
    </>
  );
}
