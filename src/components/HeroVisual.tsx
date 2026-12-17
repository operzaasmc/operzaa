import { Search, Sparkles, MapPin, Check } from "lucide-react";

/**
 * Dashboard-style hero illustration. It is an illustrative interface,
 * not real client data, and is labelled as such.
 */
export function HeroVisual() {
  const bars = [28, 34, 31, 42, 47, 45, 56, 61, 66, 72, 78, 86];
  return (
    <div className="relative" aria-hidden="true">
      <div className="absolute -inset-6 rounded-[14px] border border-white/5" />
      <div className="relative overflow-hidden rounded-[10px] border border-white/10 bg-navy-900/90 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
        {/* window bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </div>
          <span className="font-mono text-[10.5px] tracking-[0.12em] text-mist uppercase">Visibility console</span>
          <span className="rounded-sm border border-white/15 px-1.5 py-0.5 font-mono text-[9.5px] tracking-wider text-mist uppercase">Illustrative</span>
        </div>

        <div className="grid gap-3 p-4 sm:p-5">
          {/* query */}
          <div className="flex items-center gap-2.5 rounded-md border border-white/10 bg-white/[0.04] px-3 py-2.5">
            <Search className="size-4 text-mist" />
            <span className="truncate text-[13px] text-[#d7dce6]">best accountant for small businesses near me</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-[1.25fr_1fr]">
            {/* AI answer */}
            <div className="rounded-md border border-white/10 bg-white/[0.03] p-3.5">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-signal uppercase">
                <Sparkles className="size-3.5" /> AI answer
              </div>
              <div className="mt-3 space-y-1.5">
                <span className="block h-1.5 w-full rounded-full bg-white/15" />
                <span className="block h-1.5 w-11/12 rounded-full bg-white/15" />
                <span className="block h-1.5 w-4/5 rounded-full bg-white/15" />
              </div>
              <p className="mt-3 text-[11px] text-mist">Sources</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-sm bg-signal px-1.5 py-0.5 text-[10.5px] font-semibold text-ink">
                  <Check className="size-3" /> yourbrand.com
                </span>
                <span className="rounded-sm bg-white/10 px-1.5 py-0.5 text-[10.5px] text-[#b5bdcc]">directory.com</span>
                <span className="rounded-sm bg-white/10 px-1.5 py-0.5 text-[10.5px] text-[#b5bdcc]">reviews.com</span>
              </div>
            </div>

            {/* Search results */}
            <div className="rounded-md border border-white/10 bg-white/[0.03] p-3.5">
              <div className="font-mono text-[10px] tracking-[0.12em] text-mist uppercase">Search results</div>
              <ul className="mt-3 space-y-2.5">
                {[true, false, false].map((you, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className={`flex size-5 items-center justify-center rounded-sm font-mono text-[10px] ${you ? "bg-white text-ink" : "bg-white/10 text-mist"}`}>{i + 1}</span>
                    <span className={`h-1.5 flex-1 rounded-full ${you ? "bg-white/70" : "bg-white/15"}`} />
                  </li>
                ))}
                <li className="flex items-center gap-2 pt-0.5">
                  <MapPin className="size-3.5 text-signal" />
                  <span className="text-[11px] text-[#b5bdcc]">Map pack listing</span>
                </li>
              </ul>
            </div>
          </div>

          {/* trend */}
          <div className="rounded-md border border-white/10 bg-white/[0.03] p-3.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.12em] text-mist uppercase">Qualified enquiries</span>
              <span className="flex gap-3 font-mono text-[9.5px] text-mist">
                <span className="flex items-center gap-1"><span className="size-1.5 rounded-full bg-signal" />Organic</span>
                <span className="flex items-center gap-1"><span className="size-1.5 rounded-full bg-white/40" />AI referral</span>
              </span>
            </div>
            <div className="mt-3 flex h-20 items-end gap-1.5">
              {bars.map((h, i) => (
                <div key={i} className="flex flex-1 flex-col justify-end gap-0.5" style={{ height: "100%" }}>
                  <span className="block rounded-[2px] bg-white/25" style={{ height: `${Math.round(h * 0.25)}%` }} />
                  <span className="block rounded-[2px] bg-signal" style={{ height: `${Math.round(h * 0.75)}%`, opacity: 0.55 + i * 0.035 }} />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {["Google", "ChatGPT", "Perplexity", "Gemini"].map((p) => (
              <div key={p} className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-2 text-center">
                <span className="block text-[10.5px] text-[#b5bdcc]">{p}</span>
                <span className="mx-auto mt-1.5 block h-1 w-8 rounded-full bg-signal/70" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
