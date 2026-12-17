"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Fades `[data-reveal]` elements in as they scroll into view. Content stays visible without JS. */
export function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));
    const vh = window.innerHeight;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    for (const el of els) {
      // Don't hide anything already on screen.
      if (el.getBoundingClientRect().top < vh) continue;
      el.classList.add("reveal-armed");
      io.observe(el);
    }
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
