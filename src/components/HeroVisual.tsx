import { Compass, LineChart, Workflow, ArrowDown } from "lucide-react";

/**
 * "Operating view" hero illustration: how the three outcomes connect.
 * It is an illustrative diagram, not client data, and is labelled as such.
 * On small screens only the three outcome rows are shown, to keep the hero light.
 */
const lanes = [
  {
    icon: Compass,
    key: "Visibility",
    line: "Found in Google, Maps and AI answers",
    signals: ["Search", "AI answers", "Local"],
    meter: 72,
  },
  {
    icon: LineChart,
    key: "Growth",
    line: "Attention turned into qualified pipeline",
    signals: ["Conversion", "Outbound", "Follow-up"],
    meter: 58,
  },
  {
    icon: Workflow,
    key: "Operations",
    line: "Customers served, work automated",
    signals: ["Support", "CRM", "Automation"],
    meter: 64,
  },
];

export function HeroVisual() {
  return (
    <div className="relative" aria-hidden="true">
      <div className="absolute -inset-6 hidden rounded-[14px] border border-white/5 sm:block" />
      <div className="relative overflow-hidden rounded-[10px] border border-white/10 bg-navy-900/90 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <span className="font-mono text-[10.5px] tracking-[0.12em] text-mist uppercase">Operating view</span>
          <span className="rounded-sm border border-white/15 px-1.5 py-0.5 font-mono text-[9.5px] tracking-wider text-mist uppercase">Illustrative</span>
        </div>

        <ol className="p-3 sm:p-5">
          {lanes.map((l, i) => (
            <li key={l.key}>
              <div className="flex items-center gap-3.5 rounded-md border border-white/10 bg-white/[0.03] p-3 sm:items-start sm:p-4">
                <span className={`flex size-9 shrink-0 items-center justify-center rounded ${i === 0 ? "bg-signal text-ink" : "bg-white/10 text-white"}`}>
                  <l.icon className="size-[18px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-[15px] font-semibold text-white">{l.key}</p>
                    <span className="font-mono text-[10px] tracking-[0.12em] text-mist">0{i + 1}</span>
                  </div>
                  <p className="mt-0.5 truncate text-[12.5px] text-[#b5bdcc]">{l.line}</p>
                  <div className="mt-3 hidden flex-wrap gap-1.5 sm:flex">
                    {l.signals.map((s) => (
                      <span key={s} className="rounded-sm bg-white/[0.07] px-1.5 py-0.5 text-[10.5px] text-[#b5bdcc]">{s}</span>
                    ))}
                  </div>
                  <div className="mt-3 hidden h-1 overflow-hidden rounded-full bg-white/10 sm:block">
                    <span className="block h-full rounded-full bg-signal/80" style={{ width: `${l.meter}%` }} />
                  </div>
                </div>
              </div>
              {i < lanes.length - 1 && (
                <div className="flex justify-center py-1.5 text-mist">
                  <ArrowDown className="size-3.5" />
                </div>
              )}
            </li>
          ))}
        </ol>

        <div className="hidden items-center justify-between border-t border-white/10 px-5 py-3 sm:flex">
          <span className="text-[12px] text-[#b5bdcc]">One partner, one plan, one report</span>
          <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-signal uppercase">
            <span className="size-1.5 rounded-full bg-signal" /> Connected
          </span>
        </div>
      </div>
    </div>
  );
}
