import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero, CtaButtons, CtaBand, SectionHeading, CheckList } from "@/components/ui";
import { industries, getIndustry } from "@/content/industries";
import { ctas } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const ind = getIndustry((await params).slug);
  if (!ind) return {};
  return buildMetadata({ title: ind.metaTitle, description: ind.metaDescription, path: `/industries/${ind.slug}/` });
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const ind = getIndustry((await params).slug);
  if (!ind) notFound();
  const path = `/industries/${ind.slug}/`;
  const others = industries.filter((i) => i.slug !== ind.slug);

  return (
    <>
      <PageHero
        eyebrow={`Industries · ${ind.name}`}
        title={ind.headline}
        lede={ind.intro}
        crumbs={[
          { name: "Industries", path: "/industries/" },
          { name: ind.name, path },
        ]}
        aside={
          <div className="flex items-center justify-center lg:justify-end">
            <div className="relative flex size-48 items-center justify-center rounded-full border border-white/10">
              <div className="absolute inset-6 rounded-full border border-signal/30" />
              <ind.icon className="size-14 text-signal" aria-hidden />
            </div>
          </div>
        }
      >
        <CtaButtons dark />
      </PageHero>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Common challenges" title={`What makes growth harder in ${ind.name.toLowerCase()}.`} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {ind.challenges.map((c, i) => (
              <div key={c.title} className="card p-7" data-reveal>
                <span className="font-mono text-[12px] text-signal-ink">0{i + 1}</span>
                <h3 className="t-3 mt-4">{c.title}</h3>
                <p className="mt-3 text-[16px] text-slate-ink">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-x">
          <SectionHeading eyebrow="How OPERZAA helps" title="A practical plan for your market." />
          <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2">
            {ind.howWeHelp.map((h) => (
              <div key={h.title} className="border-t border-ink/15 pt-6" data-reveal>
                <h3 className="t-3">{h.title}</h3>
                <p className="mt-3 text-[16px] text-slate-ink">{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeading eyebrow="Relevant services" title="Where we would usually start." />
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {ind.services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="group flex items-center justify-between gap-6 py-5" data-reveal>
                    <span>
                      <span className="block text-[18px] font-semibold group-hover:text-signal-ink">{s.label}</span>
                      <span className="mt-1 block text-[15px] text-slate-ink">{s.why}</span>
                    </span>
                    <ArrowUpRight className="size-5 shrink-0 text-mist group-hover:text-ink" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="on-dark rounded-[var(--radius-card)] bg-ink p-8 text-white sm:p-10" data-reveal>
            <p className="font-mono text-[11px] tracking-[0.14em] text-signal uppercase">Business benefits</p>
            <div className="mt-6 text-[#d7dce6]">
              <CheckList items={ind.benefits} dark />
            </div>
            <p className="mt-8 border-t border-white/10 pt-6 text-[13.5px] text-mist">
              Benefits describe what our services are designed to achieve. Results vary by business, market and starting point.
            </p>
          </div>
        </div>
      </section>

      <section className="section-tight border-t border-line bg-paper">
        <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="t-3 max-w-xl">{ind.ctaHeadline}</h2>
            <p className="mt-2 text-[16px] text-slate-ink">Request a free visibility assessment tailored to {ind.name.toLowerCase()}.</p>
          </div>
          <Link href={ctas.assessment.href} className="btn btn-dark shrink-0">
            Request a free assessment <ArrowRight className="arrow" aria-hidden />
          </Link>
        </div>
      </section>

      <section className="section-tight">
        <div className="container-x">
          <p className="eyebrow">Other industries</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/industries/${o.slug}/`} className="inline-flex items-center gap-2 rounded-sm border border-line px-3.5 py-2 text-[14.5px] transition-colors hover:border-ink">
                  <o.icon className="size-4 text-signal-ink" aria-hidden /> {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
