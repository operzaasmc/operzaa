import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { divisionsFor, outcomes } from "@/content/outcomes";
import { hueStyles, outcomeHue } from "@/lib/hues";
import { cn } from "@/lib/utils";

/**
 * The three outcomes (Visibility → Growth → Operations) as connected cards.
 * Each card names the capabilities involved and the divisions that deliver them,
 * so the site is organized around outcomes while the divisions stay visible.
 * Each outcome carries its own colour (teal, coral, iris) across the site.
 *
 * "compact" (homepage) drops the "Measured by" and "Delivered by" rows: the
 * homepage covers both in its own Results and Divisions sections.
 */
export function OutcomeGrid({ variant = "full" }: { variant?: "full" | "compact" }) {
  const full = variant === "full";
  return (
    <ol className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      {outcomes.map((o, i) => {
        const hue = hueStyles[outcomeHue[o.key]];
        return (
          <li
            key={o.key}
            data-reveal
            style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
            className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-sand-200 bg-white p-6 sm:p-8"
          >
            {/* This outcome's colour along the top edge */}
            <span aria-hidden="true" className={cn("absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r", hue.bar)} />

            {/* Rail: icon, step number and a connector toward the next outcome */}
            <div className="flex items-center gap-3">
              <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-lg bg-navy-950", hue.inkDark)}>
                <o.icon className="size-5" aria-hidden="true" strokeWidth={1.85} />
              </span>
              <span className={cn("font-mono text-[11px] uppercase tracking-[0.18em]", hue.ink)}>
                {o.number} · {o.name}
              </span>
              {i < outcomes.length - 1 && (
                <span aria-hidden="true" className="ml-auto hidden items-center text-sand-300 lg:flex">
                  <span className="h-px w-10 bg-gradient-to-r from-sand-300 to-slate-400" />
                  <ArrowRight className="-ml-1 size-3.5 text-slate-400" />
                </span>
              )}
            </div>

            <h3 className="mt-6 text-2xl font-bold tracking-tight sm:mt-7">{o.headline}</h3>
            <p className={`mt-3 text-[15px] leading-relaxed text-slate-600 ${full ? "" : "max-sm:hidden"}`}>{o.description}</p>

            <ul className="mt-5 space-y-2 border-t border-sand-200 pt-5 text-[15px] sm:mt-6">
              {o.capabilities.map((c) => (
                <li key={c.label} className="flex items-center gap-2.5">
                  <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full", hue.solid)} />
                  {c.href ? (
                    <Link href={c.href} className="font-medium text-navy-950 underline-offset-4 hover:underline">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-slate-700">{c.label}</span>
                  )}
                </li>
              ))}
            </ul>

            {full && (
              <p className="mt-6 text-sm leading-relaxed text-slate-500">
                <span className="font-semibold text-navy-950">Measured by: </span>
                {o.measuredBy}
              </p>
            )}

            {full && (
              <div className="mt-auto pt-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-slate-500">Delivered by</p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {divisionsFor(o.key).map((d) => (
                    <li key={d.slug}>
                      <Link
                        href={d.href}
                        className="group inline-flex items-center gap-1 rounded-md border border-sand-200 bg-sand-50 px-2.5 py-1 text-[13px] font-medium text-navy-950 transition-colors hover:border-navy-950/25 hover:bg-white"
                      >
                        {d.name}
                        <ArrowUpRight className="size-3.5 text-slate-400 group-hover:text-navy-950" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
