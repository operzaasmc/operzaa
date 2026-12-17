import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Sparkles, X } from "lucide-react";
import { buildMetadata, serviceLd } from "@/lib/seo";
import { PageHero, CtaButtons, CtaBand, SectionHeading, FaqList, CheckList } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { divisions, getDivision, seoService } from "@/content/services";
import { industries } from "@/content/industries";

export const dynamicParams = false;

export function generateStaticParams() {
  return divisions.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const d = getDivision((await params).slug);
  if (!d) return {};
  return buildMetadata({ title: d.metaTitle, description: d.metaDescription, path: `/services/${d.slug}/` });
}

export default async function DivisionPage({ params }: { params: Promise<{ slug: string }> }) {
  const d = getDivision((await params).slug);
  if (!d) notFound();
  const path = `/services/${d.slug}/`;
  const others = divisions.filter((x) => x.slug !== d.slug);
  const relevantIndustries = industries.filter((i) => i.services.some((s) => s.href === path));

  return (
    <>
      <JsonLd data={serviceLd({ name: d.name, description: d.metaDescription, path, serviceType: d.services.map((s) => s.name) })} />
      <PageHero
        eyebrow={`Division ${d.number} · ${d.name}`}
        title={d.headline}
        lede={d.intro}
        crumbs={[
          { name: "Services", path: "/services/" },
          { name: d.name, path },
        ]}
        aside={
          <div className="rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03] p-6">
            <p className="font-mono text-[11px] tracking-[0.14em] text-mist uppercase">Sound familiar?</p>
            <ul className="mt-4 space-y-3.5">
              {d.problems.map((p) => (
                <li key={p} className="flex gap-3 text-[15px] leading-snug text-[#d7dce6]">
                  <X className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <CtaButtons dark primary={{ label: "Book a Discovery Call", href: "/contact/#book" }} secondary={{ label: "Enquire about this service", href: `/contact/?service=${d.slug}` }} />
      </PageHero>

      {d.slug === "growth-marketing" && (
        <section className="border-b border-line bg-signal-soft/50">
          <div className="container-x flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
            <p className="flex items-center gap-2.5 text-[15.5px] font-medium">
              <Sparkles className="size-5 text-signal-ink" aria-hidden />
              Our flagship SEO &amp; AI Search Optimization service has its own detailed page and pricing.
            </p>
            <Link href={seoService.href} className="link-arrow shrink-0 text-[15px]">
              View SEO &amp; AI Search <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="What's included" title={`${d.name} services`} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {d.services.map((s) => (
              <article key={s.name} className="card card-hover p-7" data-reveal>
                <s.icon className="size-6 text-signal-ink" aria-hidden />
                <h3 className="t-3 mt-6">{s.name}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-slate-ink">{s.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Business value" title="What changes for your business." />
            <div className="mt-10 grid gap-8">
              {d.outcomes.map((o, i) => (
                <div key={o.title} className="grid grid-cols-[auto_1fr] gap-5" data-reveal>
                  <span className="font-mono text-[13px] text-signal-ink">0{i + 1}</span>
                  <div>
                    <h3 className="t-3">{o.title}</h3>
                    <p className="mt-2 text-[16px] text-slate-ink">{o.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-8 sm:p-10" data-reveal>
            <p className="eyebrow">A good fit if you are</p>
            <div className="mt-6">
              <CheckList items={d.fit} />
            </div>
            <div className="mt-10 border-t border-line pt-8">
              <p className="text-[16px] text-slate-ink">Want to know whether this is the right next step for you?</p>
              <Link href="/contact/#book" className="btn btn-primary mt-5">
                Book a Discovery Call <ArrowRight className="arrow" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="How we deliver" title="A structured approach, adapted to your business." />
          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {d.approach.map((a, i) => (
              <li key={a.title} className="border-t-2 border-ink pt-6" data-reveal>
                <span className="font-mono text-[12px] text-mist">Step {i + 1}</span>
                <h3 className="t-3 mt-3">{a.title}</h3>
                <p className="mt-3 text-[15.5px] text-slate-ink">{a.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {relevantIndustries.length > 0 && (
        <section className="section-tight border-y border-line bg-paper">
          <div className="container-x flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-[17px] font-semibold">Industries where this division is often relevant</p>
            <ul className="flex flex-wrap gap-2">
              {relevantIndustries.map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries/${i.slug}/`} className="inline-flex items-center gap-2 rounded-sm border border-line bg-white px-3.5 py-2 text-[14.5px] transition-colors hover:border-ink">
                    <i.icon className="size-4 text-signal-ink" aria-hidden /> {i.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.7fr]">
          <SectionHeading eyebrow="FAQ" title={`Common questions about ${d.shortName}.`} />
          <FaqList faqs={d.faqs} />
        </div>
      </section>

      <section className="section-tight bg-paper">
        <div className="container-x">
          <p className="eyebrow">Other divisions</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}/`} className="group card card-hover flex items-start gap-4 p-6">
                <o.icon className="mt-0.5 size-5 shrink-0 text-signal-ink" aria-hidden />
                <span className="flex-1">
                  <span className="block font-semibold">{o.name}</span>
                  <span className="mt-1 block text-[14.5px] text-slate-ink">{o.summary}</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-mist group-hover:text-ink" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`Let's talk about your ${d.shortName.toLowerCase().replace("cx", "customer experience").replace("revops", "revenue operations")} goals.`}
        secondary={{ label: "Send us an enquiry", href: `/contact/?service=${d.slug}` }}
      />
    </>
  );
}

