"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Sticky table of contents that highlights the section currently in view. */
export function TableOfContents({ items }: { items: { id: string; heading: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const headings = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -65% 0px", threshold: 0 },
    );
    headings.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="Table of contents">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">On this page</p>
      <ol className="mt-4 space-y-1 border-l border-sand-200">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={cn(
                "-ml-px block border-l-2 py-1.5 pl-4 text-sm leading-snug transition-colors",
                active === item.id
                  ? "border-accent-500 font-medium text-navy-950"
                  : "border-transparent text-slate-500 hover:border-sand-300 hover:text-navy-950",
              )}
            >
              {item.heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
