import { Plus } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo";
import type { FAQItem } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Accessible FAQ list built on native <details>/<summary> (works without JS).
 * Set `withSchema` only where this is the page's primary FAQ block, so the
 * FAQPage structured data always matches visible content.
 */
export function FAQList({
  items,
  withSchema = false,
  className,
  tone = "light",
}: {
  items: FAQItem[];
  withSchema?: boolean;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <>
      <div className={cn("divide-y border-y", tone === "light" ? "divide-sand-200 border-sand-200" : "divide-white/10 border-white/10", className)}>
        {items.map((item, i) => (
          <details key={item.question} className="group" open={i === 0}>
            <summary
              className={cn(
                "flex items-start justify-between gap-6 py-6 text-left font-display text-[17px] font-semibold leading-snug transition-colors sm:text-lg",
                tone === "light" ? "text-navy-950 hover:text-accent-700" : "text-white hover:text-accent-300",
              )}
            >
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className={cn(
                  "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color] duration-300 group-open:rotate-45",
                  tone === "light"
                    ? "border-sand-300 text-navy-950 group-open:border-accent-500 group-open:bg-accent-500"
                    : "border-white/20 text-white group-open:border-accent-500 group-open:bg-accent-500 group-open:text-navy-950",
                )}
              >
                <Plus className="size-4" strokeWidth={2.25} />
              </span>
            </summary>
            <div className={cn("-mt-1 max-w-3xl pb-6 pr-12 text-[15px] leading-relaxed sm:text-base", tone === "light" ? "text-slate-600" : "text-slate-300")}>
              {item.answer}
            </div>
          </details>
        ))}
      </div>
      {withSchema && <JsonLd data={faqSchema(items)} />}
    </>
  );
}
