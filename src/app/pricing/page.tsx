import Link from "next/link";
import { ArrowRight, Check, Minus, Info } from "lucide-react";
import { buildMetadata, serviceLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero, FaqList, SectionHeading, CtaBand } from "@/components/ui";
import { plans, comparison, pricingFaqs } from "@/content/pricing";
import { ctas } from "@/content/site";

export const metadata = buildMetadata({
  title: "SEO & AI Search Optimization Pricing",
  description:
    "Monthly SEO and AI Search Optimization packages: Foundation $499, Momentum $999 and Authority $1,999. Custom pricing for complex requirements.",
  path: "/pricing/",
});

function Cell({ v }: { v: boolean | string }) {
  if (v === true) return <Check className="mx-auto size-5 text-ink" aria-label="Included" />;
  if (v === false) return <Minus className="mx-auto size-4 text-[#c2c7d0]" aria-label="Not included" />;
  return <span className="text-[14px] font-medium text-ink">{v}</span>;
}

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={serviceLd({
          name: "SEO & AI Search Optimization",
          description: "Monthly SEO and AI Search Optimization packages.",
          path: "/pricing/",
          serviceType: ["Search Engine Optimization", "AI Search Optimization"],
          offers: plans.map((p) => ({ name: p.name, price: p.price })),
        })}
      />
      <PageHero
        dark={false}
        eyebrow="Pricing"
        title={<>Clear pricing for <span className="serif-accent text-signal-ink">SEO &amp; AI search.</span></>}
        lede="Three monthly packages for SEO and AI Search Optimization. Every engagement starts with an agreed scope, so you know exactly what is being worked on before you commit."
        crumbs={[{ name: "Pricing", path: "/pricing/" }]}
      />

      <section className="pb-20 md:pb-28">
        <div className="container-x -mt-2">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-3 lg:items-stretch">
            {plans.map((p) => (
              <article
                key={p.id}
                id={p.id}
                className={`relative flex flex-col rounded-[var(--radius-card)] border p-8 sm:p-9 ${p.featured ? "on-dark border-ink bg-ink text-white shadow-[0_30px_60px_-30px_rgba(10,16,32,0.6)] lg:-my-4 lg:py-12" : "border-line bg-white"}`}
                data-reveal
              >
                {p.featured && (
                  <span className="absolute -top-3 left-8 rounded-sm bg-signal px-2.5 py-1 font-mono text-[10.5px] font-medium tracking-[0.12em] text-ink uppercase">Recommended</span>
                )}
                <h2 className="text-[22px] tracking-tight">{p.name}</h2>
                <p className={`mt-2 text-[15px] ${p.featured ? "text-[#b5bdcc]" : "text-slate-ink"}`}>{p.forWho}</p>
                <p className="mt-8 flex items-baseline gap-1.5">
                  <span className="text-[52px] leading-none font-semibold tracking-[-0.04em]">${p.price.toLocaleString("en-US")}</span>
                  <span className={p.featured ? "text-[#b5bdcc]" : "text-slate-ink"}>/month</span>
                </p>
                <p className={`mt-2 text-[14px] ${p.featured ? "text-mist" : "text-mist"}`}>USD, excluding taxes and ad spend</p>
                <Link href={`/contact/?plan=${p.id}`} className={`btn mt-8 w-full ${p.featured ? "btn-primary" : "btn-dark"}`}>
                  Get started with {p.name.replace("OPERZAA ", "")} <ArrowRight className="arrow" aria-hidden />
                </Link>
                <div className={`mt-8 border-t pt-7 ${p.featured ? "border-white/10" : "border-line"}`}>
                  <p className="text-[14px] font-semibold">{p.inherits ?? "What's included:"}</p>
                  <ul className="mt-4 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className={`flex gap-3 text-[15px] ${p.featured ? "text-[#d7dce6]" : "text-slate-ink"}`}>
                        <Check className={`mt-0.5 size-4 shrink-0 ${p.featured ? "text-signal" : "text-ink"}`} aria-hidden /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex gap-3 rounded-[var(--radius-card)] border border-line bg-paper p-5 text-[14.5px] text-slate-ink">
            <Info className="mt-0.5 size-5 shrink-0 text-ink" aria-hidden />
            <p>
              <strong className="text-ink">What&apos;s separate:</strong> advertising spend (Google, Meta and other platforms), major website development or redesign, and specialist third-party costs such as paid tools, sponsored placements or translation. Exact monthly deliverables, such as content volume, are agreed in your scope based on your goals, market and website.
            </p>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="section border-t border-line bg-paper" id="compare">
        <div className="container-x">
          <SectionHeading eyebrow="Compare packages" title="What each package covers." />
          <div className="mt-12 overflow-x-auto rounded-[var(--radius-card)] border border-line bg-white" data-reveal>
            <table className="w-full min-w-[760px] table-fixed border-collapse text-left">
              <caption className="sr-only">Feature comparison of OPERZAA Foundation, Momentum and Authority packages</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="w-[34%] p-5 text-[14px] font-medium text-mist">Feature</th>
                  {plans.map((p) => (
                    <th key={p.id} scope="col" className={`p-5 text-center ${p.featured ? "bg-ink text-white" : ""}`}>
                      <span className="block text-[16px] font-semibold">{p.name.replace("OPERZAA ", "")}</span>
                      <span className={`block text-[13.5px] font-normal ${p.featured ? "text-[#b5bdcc]" : "text-slate-ink"}`}>${p.price.toLocaleString("en-US")}/mo</span>
                    </th>
                  ))}
                </tr>
              </thead>
              {comparison.map((g) => (
                <tbody key={g.group}>
                  <tr>
                    <th colSpan={4} scope="colgroup" className="bg-paper px-5 py-3 font-mono text-[11px] font-medium tracking-[0.12em] text-slate-ink uppercase">
                      {g.group}
                    </th>
                  </tr>
                  {g.rows.map((r) => (
                    <tr key={r.label} className="border-t border-line">
                      <th scope="row" className="p-5 text-[15px] font-medium">{r.label}</th>
                      {r.values.map((v, i) => (
                        <td key={i} className={`p-5 text-center ${plans[i].featured ? "bg-ink/[0.03]" : ""}`}>
                          <Cell v={v} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        </div>
      </section>

      {/* Custom */}
      <section className="section">
        <div className="container-x grid gap-10 rounded-[var(--radius-card)] border border-ink p-8 sm:p-12 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">Custom pricing</p>
            <h2 className="t-2 mt-4">Need something more tailored?</h2>
            <p className="mt-4 max-w-xl text-[17px] text-slate-ink">
              Multi-location or multi-country SEO, large websites, combined SEO and paid media, or support from our sales, customer experience and automation divisions. Tell us what you need and we&apos;ll scope a custom proposal.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:items-end">
            <Link href="/contact/?plan=custom" className="btn btn-dark">
              Request custom pricing <ArrowRight className="arrow" aria-hidden />
            </Link>
            <Link href={ctas.discovery.href} className="btn btn-outline">
              {ctas.discovery.label}
            </Link>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-paper">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.7fr]">
          <SectionHeading eyebrow="Pricing FAQ" title="Before you decide." />
          <FaqList faqs={pricingFaqs} />
        </div>
      </section>

      <CtaBand
        title="Not sure which package fits?"
        body="Start with a free visibility assessment. We'll show you where you stand and recommend the package, if any, that matches your goals."
        primary={ctas.assessmentLong}
        secondary={ctas.discovery}
      />
    </>
  );
}
