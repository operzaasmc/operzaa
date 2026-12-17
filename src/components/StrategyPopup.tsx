"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { LeadForm } from "./LeadForm";
import { popupFields } from "@/content/forms";

/**
 * Discovery call pop-up. Opens as soon as a page has loaded (Sardar's request,
 * PR #8/#10 on the previous site). Skipped on pages that already are a form,
 * on /thank-you/, and once a lead has been sent in this session.
 */
const SKIP = /^\/(contact|thank-you|free-visibility-assessment|privacy|terms)\//;

export function StrategyPopup() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setOpen(false);
    if (SKIP.test(pathname)) return;
    if (document.documentElement.hasAttribute("data-no-popup")) return;
    try {
      if (sessionStorage.getItem("oz_lead") || sessionStorage.getItem("oz_lead_sent")) return;
    } catch {}
    const t = setTimeout(() => {
      lastFocus.current = document.activeElement as HTMLElement;
      setOpen(true);
    }, 0);
    return () => clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const first = dialogRef.current?.querySelector<HTMLElement>('input:not([tabindex="-1"])');
    first?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([tabindex="-1"]),select,textarea');
        if (!f.length) return;
        const a = f[0];
        const z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) (e.preventDefault(), z.focus());
        else if (!e.shiftKey && document.activeElement === z) (e.preventDefault(), a.focus());
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function close() {
    setOpen(false);
    lastFocus.current?.focus?.({ preventScroll: true });
  }

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[65] flex items-end justify-center bg-ink/60 p-0 sm:items-center sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ozp-title"
        aria-describedby="ozp-sub"
        className="relative max-h-[92vh] w-full max-w-[480px] animate-rise overflow-y-auto rounded-t-[10px] bg-white p-6 shadow-2xl sm:rounded-[var(--radius-card)] sm:p-8"
      >
        <button type="button" onClick={close} aria-label="Close" className="absolute top-3 right-3 flex size-10 items-center justify-center rounded text-slate-ink hover:bg-paper hover:text-ink">
          <X className="size-5" aria-hidden />
        </button>
        <p className="eyebrow">Free discovery call</p>
        <h2 id="ozp-title" className="mt-3 text-[28px] leading-tight">
          Ready to grow? <span className="serif-accent">Let&apos;s talk.</span>
        </h2>
        <p id="ozp-sub" className="mt-3 mb-6 text-[15px] leading-relaxed text-slate-ink">
          Tell us where to reach you. We&apos;ll reply within one business day to arrange a 30-minute call about your visibility, pipeline or operations. No obligation.
        </p>
        <LeadForm kind="popup" fields={popupFields} submitLabel="Request my call" compact onSuccess={() => setOpen(false)} />
        <button type="button" onClick={close} className="mt-4 w-full text-center text-[13.5px] text-mist hover:text-ink">
          No thanks, I&apos;ll keep browsing
        </button>
      </div>
    </div>
  );
}
