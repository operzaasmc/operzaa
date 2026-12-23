import { Check, Minus, MoveHorizontal } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { contactHref } from "@/content/navigation";
import { comparisonRows, formatPrice, PACKAGE_LINE, pricingTiers, type PricingTier } from "@/content/pricing";
import { cn } from "@/lib/utils";

export function PricingCard({ tier, index = 0 }: { tier: PricingTier; index?: number }) {
  const rec = tier.recommended;
  return (
    <article
      id={tier.id}
      data-reveal
      style={{ "--reveal-delay": `${index * 80}ms` } as React.CSSProperties}
      className={cn(
        "relative isolate flex h-full flex-col rounded-2xl border p-8",
        rec
          ? "border-navy-900 bg-navy-950 text-slate-300 shadow-[0_40px_80px_-30px_rgb(6_20_41/0.6)] lg:-my-4 lg:py-12"
          : "border-sand-200 bg-white shadow-[0_1px_2px_rgb(6_20_41/0.04),0_8px_24px_-16px_rgb(6_20_41/0.12)]",
      )}
    >
      {rec && (
        <>
          {/* Gradient lighting, clipped to the card (the badge sits outside it) */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-2xl">
            <span className="bg-grid-dark mask-fade absolute inset-0 opacity-50" />
            <span className="absolute -right-20 -top-24 size-72 rounded-full bg-iris-500/30 blur-3xl" />
            <span className="absolute -bottom-28 -left-20 size-72 rounded-full bg-accent-500/25 blur-3xl" />
          </span>
          <span className="absolute -top-3 left-8 rounded-full bg-gradient-to-r from-accent-400 to-accent-300 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-navy-950 shadow-[0_6px_18px_-6px_rgb(31_168_166/0.7)]">
            Recommended
          </span>
        </>
      )}
      <p className={cn("font-mono text-[10.5px] uppercase tracking-[0.16em]", rec ? "text-accent-300" : "text-accent-700")}>
        {PACKAGE_LINE}
      </p>
      <h3 className={cn("mt-2 text-2xl font-bold tracking-tight", rec && "text-white")}>{tier.name}</h3>
      <p className={cn("mt-2 text-sm", rec ? "text-slate-400" : "text-slate-500")}>{tier.audience}</p>

      <p className="mt-7 flex items-baseline gap-1">
        <span className={cn("font-display text-5xl font-extrabold tracking-tight", rec ? "text-white" : "text-navy-950")}>
          {formatPrice(tier.price)}
        </span>
        <span className={rec ? "text-slate-400" : "text-slate-500"}>{tier.cadence}</span>
      </p>
      <p className={cn("mt-1 text-xs", rec ? "text-slate-500" : "text-slate-400")}>US dollars per month</p>

      <p className={cn("mt-6 text-[15px] leading-relaxed", rec ? "text-slate-300" : "text-slate-600")}>{tier.description}</p>

      <div className={cn("my-7 h-px", rec ? "bg-white/10" : "bg-sand-200")} />

      {tier.inheritsFrom && (
        <p className={cn("mb-4 text-sm font-semibold", rec ? "text-accent-300" : "text-accent-700")}>{tier.inheritsFrom}</p>
      )}
      <ul className="space-y-3 text-[15px]">
        {tier.features.map((f) => (
          <li key={f} className="flex items-start gap-3">
            <Check className={cn("mt-0.5 size-4 shrink-0", rec ? "text-accent-400" : "text-accent-600")} aria-hidden="true" strokeWidth={2.75} />
            <span className={rec ? "text-slate-200" : "text-slate-700"}>{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-9">
        <ButtonLink
          href={contactHref({ service: "seo-ai-search", pkg: tier.id })}
          variant={rec ? "primary" : "navy"}
          size="lg"
          className="w-full"
          arrow
        >
          {tier.cta}
        </ButtonLink>
      </div>
    </article>
  );
}

export function PricingComparison() {
  const groups = Array.from(new Set(comparisonRows.map((r) => r.group)));
  return (
    <>
    <p className="mb-3 flex items-center gap-2 text-sm text-slate-500 sm:hidden">
      <MoveHorizontal className="size-4 shrink-0" aria-hidden="true" />
      Swipe sideways to compare all three packages.
    </p>
    <div className="relative overflow-x-auto rounded-xl border border-sand-200 bg-white">
      <table className="w-full min-w-[540px] border-collapse text-left md:min-w-[680px]">
        <caption className="sr-only">Feature comparison of the OPERZAA Search & AI Visibility packages</caption>
        <thead>
          <tr className="border-b border-sand-200">
            <th scope="col" className={cn(stickyCol, "w-[42%] py-5 text-sm font-semibold text-slate-500 sm:w-2/5")}>
              Feature
            </th>
            {pricingTiers.map((t) => (
              <th
                key={t.id}
                scope="col"
                className={cn("px-3 py-5 text-center align-bottom sm:px-6", t.recommended && "bg-accent-50/70")}
              >
                <span className="block font-display text-base font-bold text-navy-950">{t.name}</span>
                <span className="mt-1 block text-sm font-normal text-slate-500">
                  {formatPrice(t.price)}
                  {t.cadence}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {groups.map((group) => (
            <GroupRows key={group} group={group} />
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}

/** First column stays visible while the package columns scroll on small screens. */
const stickyCol =
  "sticky left-0 z-10 bg-white px-4 max-sm:shadow-[inset_-1px_0_0_var(--color-sand-200)] sm:static sm:px-6";

function GroupRows({ group }: { group: string }) {
  const rows = comparisonRows.filter((r) => r.group === group);
  return (
    <>
      <tr className="bg-sand-50">
        <th
          scope="colgroup"
          colSpan={4}
          className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent-800 sm:px-6"
        >
          <span className="sticky left-4 sm:static">{group}</span>
        </th>
      </tr>
      {rows.map((row) => (
        <tr key={row.feature} className="border-t border-sand-200">
          <th scope="row" className={cn(stickyCol, "py-4 text-sm font-medium text-slate-700 sm:text-[15px]")}>
            {row.feature}
          </th>
          {pricingTiers.map((t) => {
            const v = row.values[t.id];
            return (
              <td key={t.id} className={cn("px-3 py-4 text-center sm:px-6", t.recommended && "bg-accent-50/70")}>
                {v === true && (
                  <>
                    <Check className="mx-auto size-5 text-accent-600" strokeWidth={2.75} aria-hidden="true" />
                    <span className="sr-only">Included</span>
                  </>
                )}
                {v === false && (
                  <>
                    <Minus className="mx-auto size-4 text-slate-300" aria-hidden="true" />
                    <span className="sr-only">Not included</span>
                  </>
                )}
                {typeof v === "string" && <span className="text-sm font-semibold text-navy-950">{v}</span>}
              </td>
            );
          })}
        </tr>
      ))}
    </>
  );
}
