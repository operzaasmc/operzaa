import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import { buildMetadata, absoluteUrl, ORG_ID } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, CtaBand } from "@/components/ui";
import { ArticleCover } from "@/components/ArticleCover";
import { ArticleCard } from "@/components/ArticleCard";
import { articles, getArticle, getCategory, readingMinutes, formatDate, type Block } from "@/content/insights";
import { ctas } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return buildMetadata({
    title: a.status === "draft" ? `[Draft] ${a.title}` : a.title,
    description: a.description,
    path: `/insights/${a.slug}/`,
    type: "article",
    noindex: a.status === "draft",
    publishedTime: a.status === "published" ? a.date : undefined,
  });
}

function renderBlock(b: Block, i: number) {
  if (typeof b === "string") return <p key={i}>{b}</p>;
  if (b.type === "list")
    return (
      <ul key={i}>
        {b.items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
    );
  return (
    <p key={i} className="flex gap-3 rounded-[var(--radius-card)] border border-dashed border-[#b9bfcb] bg-paper p-4 text-[15px] text-slate-ink">
      <Info className="mt-1 size-4 shrink-0" aria-hidden /> {b.text}
    </p>
  );
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const cat = getCategory(a.category);
  const path = `/insights/${a.slug}/`;
  const related = articles.filter((x) => x.slug !== a.slug).sort((x, y) => Number(y.category === a.category) - Number(x.category === a.category)).slice(0, 3);

  return (
    <>
      {a.status === "published" && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: a.title,
            description: a.description,
            datePublished: a.date,
            mainEntityOfPage: absoluteUrl(path),
            author: { "@id": ORG_ID },
            publisher: { "@id": ORG_ID },
            image: absoluteUrl("/og-image.png"),
            articleSection: cat?.name,
          }}
        />
      )}

      <article>
        <header className="border-b border-line bg-paper">
          <div className="container-x py-12 md:py-16">
            <Breadcrumbs
              items={[
                { name: "Insights", path: "/insights/" },
                { name: cat?.name ?? "Article", path: `/insights/category/${a.category}/` },
                { name: a.title, path },
              ]}
            />
            {a.status === "draft" && (
              <p className="mt-8 inline-flex items-center gap-2 rounded-sm bg-signal px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.12em] text-ink uppercase">
                Draft · placeholder structure, not published
              </p>
            )}
            <div className="mt-8 max-w-4xl">
              <Link href={`/insights/category/${a.category}/`} className="font-mono text-[12px] tracking-[0.12em] text-signal-ink uppercase hover:underline">
                {cat?.name}
              </Link>
              <h1 className="t-1 mt-4">{a.title}</h1>
              <p className="lede mt-5">{a.description}</p>
              <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[14px]">
                <div>
                  <dt className="text-mist">Author</dt>
                  <dd className="font-semibold">{a.author}</dd>
                </div>
                <div>
                  <dt className="text-mist">{a.status === "draft" ? "Planned" : "Published"}</dt>
                  <dd className="font-semibold">
                    <time dateTime={a.date}>{formatDate(a)}</time>
                  </dd>
                </div>
                <div>
                  <dt className="text-mist">Reading time</dt>
                  <dd className="font-semibold">{readingMinutes(a)} min</dd>
                </div>
              </dl>
            </div>
          </div>
        </header>

        <div className="container-x">
          <ArticleCover article={a} className="-mt-px aspect-[21/9] rounded-b-[var(--radius-card)]" />
        </div>

        <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-12 py-14 md:py-20 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav aria-label="Table of contents" className="rounded-[var(--radius-card)] border border-line p-5">
              <p className="font-mono text-[11px] tracking-[0.14em] text-mist uppercase">Contents</p>
              <ol className="mt-4 space-y-2.5 text-[14.5px]">
                {a.sections.map((s, i) => (
                  <li key={s.id} className="flex gap-2.5">
                    <span className="font-mono text-[11px] leading-6 text-mist">{String(i + 1).padStart(2, "0")}</span>
                    <a href={`#${s.id}`} className="text-slate-ink hover:text-ink">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="prose-oz max-w-[720px]">
            {a.sections.map((s, i) => (
              <section key={s.id} aria-labelledby={s.id}>
                {i === 0 && s.heading === "Introduction" ? (
                  <h2 id={s.id} className="sr-only">
                    {s.heading}
                  </h2>
                ) : (
                  <h2 id={s.id}>{s.heading}</h2>
                )}
                {s.blocks.map(renderBlock)}
              </section>
            ))}

            {/* End-of-article CTA */}
            <aside className="not-prose mt-14 rounded-[var(--radius-card)] bg-ink p-8 text-white sm:p-10">
              <p className="font-mono text-[11px] tracking-[0.14em] text-signal uppercase">Next step</p>
              <p className="mt-3 text-[24px] leading-tight font-semibold tracking-tight">Want to know how visible your business is in Google and AI search?</p>
              <p className="mt-3 text-[16px] text-[#b5bdcc]">Request a free visibility assessment, reviewed by our team.</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href={ctas.assessment.href} className="btn btn-primary no-underline">
                  Request a free assessment <ArrowRight className="arrow" aria-hidden />
                </Link>
                <Link href={ctas.discovery.href} className="btn btn-outline-light no-underline">
                  {ctas.discovery.label}
                </Link>
              </div>
            </aside>

            <Link href="/insights/" className="mt-10 inline-flex items-center gap-2 text-[15px] font-semibold no-underline">
              <ArrowLeft className="size-4" aria-hidden /> All insights
            </Link>
          </div>
        </div>
      </article>

      <section className="section-tight border-t border-line bg-paper">
        <div className="container-x">
          <h2 className="t-3">Related insights</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <ArticleCard key={r.slug} article={r} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
