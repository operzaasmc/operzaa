import { ChevronRight, Sparkles } from "lucide-react";
import { LogoMark } from "@/components/layout/Logo";
import { outcomes } from "@/content/outcomes";
import type { OutcomeKey } from "@/content/types";
import { cn } from "@/lib/utils";

const captions: Record<OutcomeKey, string> = {
  visibility: "Discovered across search, AI answers and digital channels",
  growth: "Prospects qualified, followed up and converted",
  operations: "Customers served well, repetitive work automated",
};

/**
 * Per-stage colour, matching the outcome colours used across the site
 * (Visibility teal, Growth coral, Operations iris). Written out in full so
 * Tailwind can find the classes.
 */
const stage: Record<OutcomeKey, { icon: string; line: string; dot: string; chip: string; chipIcon: string; bar: string; strong: string }> = {
  visibility: {
    icon: "text-accent-300 shadow-[0_0_20px_-6px_rgb(31_168_166/0.7)]",
    line: "from-accent-400/70 to-coral-400/50",
    dot: "bg-accent-300 shadow-[0_0_8px_rgb(94_211_206/0.8)]",
    chip: "border-accent-400/40 bg-accent-500/10 text-accent-200",
    chipIcon: "text-accent-300",
    bar: "bg-accent-400",
    strong: "text-accent-200",
  },
  growth: {
    icon: "text-coral-300 shadow-[0_0_20px_-6px_rgb(247_108_63/0.65)]",
    line: "from-coral-400/60 to-iris-400/50",
    dot: "bg-coral-300 shadow-[0_0_8px_rgb(247_108_63/0.8)]",
    chip: "border-coral-400/40 bg-coral-500/10 text-coral-200",
    chipIcon: "text-coral-300",
    bar: "bg-coral-400",
    strong: "text-coral-200",
  },
  operations: {
    icon: "text-iris-300 shadow-[0_0_20px_-6px_rgb(127_102_240/0.7)]",
    line: "from-iris-400/60 to-white/10",
    dot: "bg-iris-300 shadow-[0_0_8px_rgb(127_102_240/0.8)]",
    chip: "border-iris-400/40 bg-iris-500/10 text-iris-200",
    chipIcon: "text-iris-300",
    bar: "bg-iris-400",
    strong: "text-iris-200",
  },
};

/**
 * Homepage hero visual: an illustrative "operating view" showing how OPERZAA
 * connects Visibility → Growth → Operations. It contains no metrics or client
 * data, so it can't be mistaken for results.
 */
export function OperatingEngine() {
  return (
    <figure className="relative">
      {/* Coloured light behind the panel */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-accent-500/20 via-azure-500/10 to-iris-500/20 blur-3xl"
      />
      <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] backdrop-blur-sm">
        <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-navy-900">
          {/* Window bar */}
          <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <LogoMark className="size-4 text-white" />
              <span className="text-[12px] font-semibold tracking-wide text-slate-200">Operating view</span>
            </div>
            <span className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-400">
              Illustrative
            </span>
          </div>

          {/* Three connected stages */}
          <ol className="p-4 sm:p-5">
            {outcomes.map((o, i) => {
              const s = stage[o.key];
              return (
                <li
                  key={o.key}
                  className="relative flex animate-fade-up gap-4 [&+&]:mt-3"
                  style={{ animationDelay: `${250 + i * 160}ms` }}
                >
                  {i < outcomes.length - 1 && (
                    <span aria-hidden="true" className={cn("absolute -bottom-3 left-[21.5px] top-11 w-px bg-gradient-to-b", s.line)}>
                      <span
                        className={cn("absolute left-1/2 size-[5px] -translate-x-1/2 animate-flow-y rounded-full", s.dot)}
                        style={{ animationDelay: `${i * 1.1}s` }}
                      />
                    </span>
                  )}
                  <span
                    className={cn(
                      "relative z-10 flex size-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-navy-800",
                      s.icon,
                    )}
                  >
                    <o.icon className="size-5" aria-hidden="true" strokeWidth={1.85} />
                  </span>
                  <div className="min-w-0 flex-1 rounded-lg border border-white/[0.08] bg-navy-950/50 p-3.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-[13.5px] font-semibold text-white">{o.name}</p>
                      <span className="font-mono text-[10px] tracking-[0.14em] text-slate-400">{o.number}</span>
                    </div>
                    <p className="mt-0.5 text-[11.5px] leading-snug text-slate-400">{captions[o.key]}</p>
                    <div className="max-sm:hidden">
                      <StageDetail stage={o.key} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      <figcaption className="sr-only">Illustrative view of how OPERZAA connects visibility, growth and operations. Not client data.</figcaption>
    </figure>
  );
}

function StageDetail({ stage: key }: { stage: OutcomeKey }) {
  const s = stage[key];

  if (key === "visibility") {
    return (
      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Discovery channels">
        {["Search", "AI answers", "Maps", "Social"].map((c) => (
          <li
            key={c}
            className={cn(
              "flex items-center gap-1.5 rounded-md border px-2 py-1 text-[10.5px]",
              c === "AI answers" ? s.chip : "border-white/10 bg-white/[0.03] text-slate-300",
            )}
          >
            {c === "AI answers" ? (
              <Sparkles className={cn("size-3", s.chipIcon)} aria-hidden="true" />
            ) : (
              <span aria-hidden="true" className={cn("size-1 rounded-full opacity-80", s.bar)} />
            )}
            {c}
          </li>
        ))}
      </ul>
    );
  }

  if (key === "growth") {
    const steps = ["Lead", "Qualified", "Meeting", "Won"];
    return (
      <ol className="mt-3 grid grid-cols-[repeat(4,minmax(min-content,1fr))] gap-1.5" aria-label="Pipeline stages">
        {steps.map((step, i) => (
          <li key={step}>
            <span
              aria-hidden="true"
              className={cn("block h-1.5 origin-left animate-grow-x rounded-full", s.bar)}
              style={{ opacity: 0.3 + i * 0.22, animationDelay: `${700 + i * 120}ms` }}
            />
            <span className={cn("mt-1.5 block whitespace-nowrap text-[10px]", i === steps.length - 1 ? cn("font-semibold", s.strong) : "text-slate-400")}>
              {step}
            </span>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ol className="mt-3 flex flex-wrap items-center gap-1" aria-label="Operational workflow">
      {["Request", "Route", "Resolve", "Report"].map((step, i, all) => (
        <li key={step} className="flex items-center gap-1">
          <span
            className={cn(
              "flex items-center gap-1 rounded-md border px-2 py-1 text-[10.5px]",
              step === "Route" ? s.chip : "border-white/10 bg-white/[0.03] text-slate-300",
            )}
          >
            {step === "Route" && <Sparkles className={cn("size-3", s.chipIcon)} aria-hidden="true" />}
            {step}
          </span>
          {i < all.length - 1 && <ChevronRight className="size-3 text-slate-600" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
}
