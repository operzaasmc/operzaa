"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Cookie consent for Google Consent Mode v2.
 * Defaults ("denied") are set inline in <head> before GTM loads (see Analytics.tsx).
 * This records the visitor's choice in localStorage `oz_consent` and sends the update.
 */
const KEY = "oz_consent";
const OPEN_EVENT = "oz:cookie-settings";

type Gtag = (...args: unknown[]) => void;

function setChoice(v: "granted" | "denied") {
  try {
    localStorage.setItem(KEY, v);
  } catch {}
  const w = window as unknown as { gtag?: Gtag; dataLayer?: unknown[] };
  w.gtag?.("consent", "update", { analytics_storage: v });
  (w.dataLayer = w.dataLayer || []).push({ event: "consent_update", analytics_consent: v });
}

export function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let choice: string | null = null;
    try {
      choice = localStorage.getItem(KEY);
    } catch {}
    // Global Privacy Control (US opt-out signal) counts as a reject.
    if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true && choice !== "denied") {
      setChoice("denied");
      choice = "denied";
    }
    if (choice !== "granted" && choice !== "denied") setOpen(true);
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  if (!open) return null;
  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-[640px] rounded-[var(--radius-card)] border border-line bg-white p-5 shadow-[0_24px_60px_-20px_rgba(10,16,32,0.45)] sm:inset-x-5 sm:bottom-5"
    >
      <p className="text-[14.5px] leading-relaxed text-slate-ink">
        We use analytics cookies (Google Analytics, via Google Tag Manager) to understand how this site is used. They&apos;re only set if you accept. See our{" "}
        <Link href="/privacy/" className="font-medium text-ink underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <button type="button" className="btn btn-dark btn-sm" onClick={() => (setChoice("granted"), setOpen(false))}>
          Accept analytics
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => (setChoice("denied"), setOpen(false))}>
          Reject
        </button>
      </div>
    </div>
  );
}

export function CookieSettingsButton() {
  return (
    <button type="button" className="hover:text-white" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Cookie settings
    </button>
  );
}
