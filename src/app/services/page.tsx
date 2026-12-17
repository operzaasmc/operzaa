import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero, CtaButtons, CtaBand, SectionHeading } from "@/components/ui";
import { divisions, seoService } from "@/content/services";

export const metadata = buildMetadata({
  title: "Services: SEO, AI Search, Revenue Operations, CX and Automation",
  description:
    "Four OPERZAA divisions: Growth & Marketing, Sales & Revenue Operations, Customer Experience & Operations, and AI & Automation, led by SEO and AI search.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Everything a growing business needs to <span className="serif-accent text-signal">get found and scale.</span></>}
        lede="Four specialist divisions under one partner. Most clients start with SEO and AI Search Optimization, then add sales, customer or automation support when growth demands it."
        crumbs={[{ name: "Services", path: "/services/" }]}
      >
        <CtaButtons dark />
      </PageHero>

      {/* Flagship */}
      <section className="section-tight border-b border-line">
        <div className="container-x">
          <Link href={seoService.href} className="group card card-hover grid gap-8 overflow-hidden p-8 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center" data-reveal>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-sm bg-signal-soft px-2 py-1 font-mono text-[11px] tracking-[0.12em] text-signal-ink uppercase">
                <Sparkles className="size-3.5" aria-hidden /> Flagship service
              </span>
              <h2 className="t-2 mt-5">SEO &amp; AI Search Optimization</h2>
              <p className="mt-4 max-w-xl text-[17px] text-slate-ink">
                Rank in Google, show up in local results and become a source AI assistants can understand and reference. A single programme that covers technical SEO, content, authority and GEO/AEO.
              </p>
            </div>
            <div className="flex flex-col gap-4 lg:items-end">
              <p className="text-[15px] text-slate-ink">
                Monthly packages from <span className="text-[28px] font-semibold text-ink">$499</span>
              </p>
              <span className="btn btn-dark">
                Explore the service <ArrowRight className="arrow" aria-hidden />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {divisions.map((d, i) => (
        <section key={d.slug} id={d.slug} className={`section ${i % 2 ? "bg-paper" : ""}`}>
          <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start" data-reveal>
              <div className="flex items-center gap-4">
                <span className="flex size-12 items-center justify-center rounded bg-ink text-white">
                  <d.icon className="size-6" aria-hidden />
                </span>
                <span className="font-mono text-[13px] text-mist">Division {d.number}</span>
              </div>
              <h2 className="t-2 mt-6">{d.name}</h2>
              <p className="mt-4 text-[17px] text-slate-ink">{d.summary}</p>
              <Link href={`/services/${d.slug}/`} className="btn btn-outline mt-8">
                Explore {d.shortName} <ArrowUpRight className="arrow" aria-hidden />
              </Link>
            </div>
            <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2">
              {d.services.map((s) => (
                <li key={s.name} className="bg-white p-6" data-reveal>
                  <s.icon className="size-5 text-signal-ink" aria-hidden />
                  <h3 className="mt-4 text-[17px] font-semibold">{s.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-ink">{s.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="section-tight border-t border-line">
        <div className="container-x">
          <SectionHeading
            title="Not sure which service you need?"
            lede="Most growth problems cross more than one area. Tell us what's happening and we'll recommend where to start, even if that's not with us."
          />
          <div className="mt-8" data-reveal>
            <CtaButtons primary={{ label: "Talk to our team", href: "/contact/" }} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
