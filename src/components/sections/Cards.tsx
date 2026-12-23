import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { Division, Industry, Step } from "@/content/types";
import { outcomeName } from "@/content/outcomes";
import { divisionHue, hueStyles } from "@/lib/hues";
import { cn } from "@/lib/utils";

/* ─────────────── Division (service division) card ─────────────── */

export function DivisionCard({ division, index = 0 }: { division: Division; index?: number }) {
  const Icon = division.icon;
  const hue = hueStyles[divisionHue(division.slug)];
  return (
    <Link
      href={division.href}
      data-reveal
      style={{ "--reveal-delay": `${index * 70}ms` } as React.CSSProperties}
      className={cn(
        "group flex h-full flex-col rounded-xl border border-sand-200 bg-white p-6 transition-[border-color,box-shadow] duration-300 hover:shadow-[0_18px_40px_-28px_rgb(6_20_41/0.4)]",
        hue.hoverBorder,
      )}
    >
      <div className="flex items-center justify-between">
        <Icon className={cn("size-6", hue.ink)} aria-hidden="true" strokeWidth={1.75} />
        <span className="font-mono text-xs tracking-[0.15em] text-slate-500">{division.number}</span>
      </div>
      <h3 className="mt-5 text-lg font-bold leading-snug tracking-tight sm:mt-8 lg:min-h-[2lh]">{division.name}</h3>
      <p className={cn("mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em]", hue.ink)}>
        <span className="sr-only">Drives: </span>
        {division.drives.map(outcomeName).join(" · ")}
      </p>
      <p className="mt-4 text-[15px] leading-relaxed text-slate-600 max-sm:hidden">{division.summary}</p>
      <span className={cn("mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-navy-950 sm:pt-6", hue.groupHoverInk)}>
        Explore
        <span className="sr-only"> {division.name}</span>
        <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}

/* ─────────────── Industry tile ─────────────── */

export function IndustryCard({ industry, index = 0 }: { industry: Industry; index?: number }) {
  const Icon = industry.icon;
  return (
    <Link
      href={`/industries/${industry.slug}`}
      data-reveal
      style={{ "--reveal-delay": `${(index % 3) * 70}ms` } as React.CSSProperties}
      className="group flex h-full flex-col rounded-xl border border-sand-200 bg-white p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-navy-950/20 hover:shadow-[0_18px_40px_-24px_rgb(6_20_41/0.35)]"
    >
      <div className="flex items-center justify-between">
        <span className="flex size-11 items-center justify-center rounded-lg bg-navy-950 text-accent-300">
          <Icon className="size-5" aria-hidden="true" strokeWidth={1.75} />
        </span>
        <ArrowUpRight
          className="size-5 text-slate-300 transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-600"
          aria-hidden="true"
        />
      </div>
      <h3 className="mt-6 text-lg font-bold tracking-tight">{industry.name}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{industry.summary}</p>
    </Link>
  );
}

/* ─────────────── Feature / point card ─────────────── */

export function FeatureCard({
  icon: Icon,
  title,
  description,
  index = 0,
  tone = "light",
  className,
}: {
  icon?: React.ComponentType<{ className?: string; strokeWidth?: number; "aria-hidden"?: boolean }>;
  title: string;
  description: string;
  index?: number;
  tone?: "light" | "dark" | "plain";
  className?: string;
}) {
  return (
    <div
      data-reveal
      style={{ "--reveal-delay": `${(index % 4) * 70}ms` } as React.CSSProperties}
      className={cn(
        "h-full rounded-xl p-6 sm:p-7",
        tone === "light" && "border border-sand-200 bg-white",
        tone === "dark" && "border border-white/10 bg-white/[0.03]",
        tone === "plain" && "p-0 sm:p-0",
        className,
      )}
    >
      {Icon && (
        <span
          className={cn(
            "mb-5 flex size-10 items-center justify-center rounded-lg",
            tone === "dark" ? "bg-accent-500/10 text-accent-300" : "bg-accent-50 text-accent-700",
          )}
        >
          <Icon className="size-5" aria-hidden={true} strokeWidth={1.85} />
        </span>
      )}
      <h3 className={cn("text-[17px] font-bold tracking-tight", tone === "dark" && "text-white")}>{title}</h3>
      <p className={cn("mt-2 text-[15px] leading-relaxed", tone === "dark" ? "text-slate-400" : "text-slate-600")}>
        {description}
      </p>
    </div>
  );
}

/* ─────────────── Numbered process steps ─────────────── */

export function ProcessSteps({ steps, tone = "light" }: { steps: Step[]; tone?: "light" | "dark" }) {
  return (
    <ol
      className={cn(
        "grid gap-px overflow-hidden rounded-xl border sm:grid-cols-2",
        steps.length >= 5 ? "lg:grid-cols-5" : "lg:grid-cols-4",
        tone === "light" ? "border-sand-200 bg-sand-200" : "border-white/10 bg-white/10",
      )}
    >
      {steps.map((step, i) => (
        <li
          key={step.title}
          data-reveal
          style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
          className={cn("relative flex flex-col p-6 sm:p-7", tone === "light" ? "bg-white" : "bg-navy-950")}
        >
          <span className={cn("font-mono text-xs font-medium tracking-[0.15em]", tone === "light" ? "text-accent-700" : "text-accent-300")}>
            STEP {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className={cn("mt-4 text-lg font-bold tracking-tight", tone === "dark" && "text-white")}>{step.title}</h3>
          <p className={cn("mt-2 text-[15px] leading-relaxed", tone === "light" ? "text-slate-600" : "text-slate-400")}>
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}

/* ─────────────── Simple check list ─────────────── */

export function CheckList({ items, tone = "light", className }: { items: string[]; tone?: "light" | "dark"; className?: string }) {
  return (
    <ul className={cn("grid gap-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span
            className={cn(
              "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
              tone === "light" ? "bg-accent-100 text-accent-700" : "bg-accent-500/15 text-accent-300",
            )}
          >
            <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
          </span>
          <span className={cn("text-[15px] leading-relaxed", tone === "light" ? "text-slate-700" : "text-slate-200")}>{item}</span>
        </li>
      ))}
    </ul>
  );
}
