import { Globe, Search, Sparkles } from "lucide-react";
import { LogoMark } from "@/components/layout/Logo";
import { cn } from "@/lib/utils";

const results = [
  { site: "directory-listing.com", you: false },
  { site: "yourbusiness.com", you: true },
  { site: "competitor-one.co.uk", you: false },
  { site: "industry-guide.com", you: false },
];

/**
 * Illustrative product-style visual for the homepage Visibility spotlight.
 * It shows the idea (visibility in search + AI answers) without any metrics,
 * so it can't be mistaken for client results.
 */
export function VisibilityConsole() {
  return (
    <figure className="relative">
      <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] backdrop-blur-sm">
        <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-navy-900">
          {/* Window bar */}
          <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
            <div className="flex items-center gap-2.5 text-white">
              <LogoMark className="size-4" />
              <span className="text-[12px] font-semibold tracking-wide text-slate-200">Visibility Console</span>
            </div>
            <span className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-400">
              Illustrative
            </span>
          </div>

          {/* Query */}
          <div className="px-4 pt-4">
            <div className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-navy-950/70 px-3 py-2.5">
              <Search className="size-4 shrink-0 text-slate-400" aria-hidden="true" />
              <span className="truncate text-[13px] text-slate-200">best accountant for small businesses in Manchester</span>
              <span className="ml-auto h-4 w-px shrink-0 animate-caret bg-accent-400" aria-hidden="true" />
            </div>
          </div>

          {/* Two result surfaces */}
          <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2">
            {/* Search results */}
            <div className="rounded-lg border border-white/[0.08] bg-navy-950/50 p-3.5">
              <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                <Globe className="size-3" aria-hidden="true" /> Search results
              </p>
              <ul className="mt-3 space-y-2.5">
                {results.map((r, i) => (
                  <li
                    key={r.site}
                    className={cn(
                      "animate-fade-up rounded-md px-2.5 py-2",
                      r.you ? "bg-accent-500/[0.12] ring-1 ring-inset ring-accent-400/40" : "bg-white/[0.02]",
                    )}
                    style={{ animationDelay: `${300 + i * 120}ms` }}
                  >
                    <span className={cn("block truncate text-[11px]", r.you ? "font-semibold text-accent-300" : "text-slate-400")}>
                      {r.site}
                    </span>
                    <span className={cn("mt-1.5 block h-1.5 rounded-full", r.you ? "w-11/12 bg-accent-300/40" : "w-10/12 bg-white/10")} />
                    <span className={cn("mt-1 block h-1.5 rounded-full", r.you ? "w-8/12 bg-accent-300/25" : "w-7/12 bg-white/[0.07]")} />
                  </li>
                ))}
              </ul>
            </div>

            {/* AI answer */}
            <div className="flex flex-col rounded-lg border border-white/[0.08] bg-navy-950/50 p-3.5">
              <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                <Sparkles className="size-3 text-accent-300" aria-hidden="true" /> AI answer
              </p>
              <div className="mt-3 animate-fade-up space-y-1.5 [animation-delay:500ms]">
                <span className="block h-1.5 w-full rounded-full bg-white/10" />
                <span className="block h-1.5 w-11/12 rounded-full bg-white/10" />
                <span className="block h-1.5 w-full rounded-full bg-white/10" />
                <span className="block h-1.5 w-9/12 rounded-full bg-white/10" />
              </div>
              <p className="mt-3 animate-fade-up text-[11.5px] leading-relaxed text-slate-300 [animation-delay:700ms]">
                &hellip;firms frequently recommended for small businesses include{" "}
                <span className="rounded bg-accent-500/15 px-1 font-semibold text-accent-300">Your Business</span>, known for&hellip;
              </p>
              <div className="mt-auto flex animate-fade-up flex-wrap gap-1.5 pt-3 [animation-delay:900ms]">
                <span className="rounded border border-accent-400/40 bg-accent-500/10 px-1.5 py-0.5 font-mono text-[9.5px] text-accent-300">
                  [1] yourbusiness.com
                </span>
                <span className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[9.5px] text-slate-400">[2] reviews</span>
                <span className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[9.5px] text-slate-400">[3] directory</span>
              </div>
            </div>
          </div>

        </div>
      </div>
      <figcaption className="sr-only">Illustrative interface showing search results and an AI-generated answer. Not client data.</figcaption>
    </figure>
  );
}
