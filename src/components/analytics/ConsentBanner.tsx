"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/content/navigation";
import { COOKIE_SETTINGS_EVENT, hasPrivacySignal, readConsent, saveConsent, type ConsentChoice } from "@/lib/consent";

/** Asks once for analytics consent. Reopened by "Cookie settings" in the footer. */
export function ConsentBanner() {
  const [open, setOpen] = useState(false);
  const [optedOut, setOptedOut] = useState(false); // by the browser's Global Privacy Control signal
  const panel = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!siteConfig.gtmId) return;
    if (hasPrivacySignal()) {
      setOptedOut(true);
      if (readConsent() !== "denied") saveConsent("denied");
    } else if (!readConsent()) {
      setOpen(true);
    }

    // Opened on request: move focus to the choice, and hand it back afterwards.
    const reopen = () => {
      returnFocus.current = document.activeElement as HTMLElement | null;
      setOpen(true);
      requestAnimationFrame(() => panel.current?.focus());
    };
    window.addEventListener(COOKIE_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, reopen);
  }, []);

  if (!open) return null;

  const close = () => {
    setOpen(false);
    returnFocus.current?.focus({ preventScroll: true });
    returnFocus.current = null;
  };
  const choose = (choice: ConsentChoice) => {
    saveConsent(choice);
    close();
  };

  return (
    <div
      ref={panel}
      role="region"
      aria-label="Cookie consent"
      tabIndex={-1}
      className="fixed inset-x-3 bottom-3 z-40 rounded-xl border border-sand-200 bg-white p-5 shadow-[0_24px_60px_-20px_rgb(6_20_41/0.45)] outline-none sm:inset-x-auto sm:bottom-5 sm:right-5 sm:max-w-md"
    >
      <p className="text-sm leading-relaxed text-slate-700">
        {optedOut
          ? "Your browser sends a Global Privacy Control signal, so analytics cookies stay off. "
          : "We use analytics cookies (Google Analytics, through Google Tag Manager) to understand how this site is used. They're only set if you accept. "}
        <Link href={ROUTES.privacy} className="font-semibold text-accent-700 underline underline-offset-2">
          Privacy policy
        </Link>
      </p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {optedOut ? (
          <Button type="button" size="sm" variant="navy" onClick={close}>
            Close
          </Button>
        ) : (
          <>
            <Button type="button" size="sm" variant="navy" onClick={() => choose("granted")}>
              Accept analytics
            </Button>
            <Button type="button" size="sm" variant="secondary" onClick={() => choose("denied")}>
              Reject
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  if (!siteConfig.gtmId) return null;
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT))}>
      Cookie settings
    </button>
  );
}
