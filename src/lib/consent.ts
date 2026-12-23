/**
 * Analytics consent (Google Consent Mode v2).
 *
 * Everything starts as "denied" (set in components/analytics/Analytics.tsx before
 * Tag Manager loads). The visitor's choice is stored in localStorage under the
 * same key the previous site used, so returning visitors aren't asked twice.
 */

export const CONSENT_KEY = "oz_consent";
export const COOKIE_SETTINGS_EVENT = "oz:cookie-settings";

export type ConsentChoice = "granted" | "denied";

type AnalyticsWindow = Window & { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };

/** Global Privacy Control: a browser-level opt-out, always treated as a "no". */
export const hasPrivacySignal = () =>
  (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

export function readConsent(): ConsentChoice | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null; // storage blocked
  }
}

export function saveConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Storage blocked: the choice still applies to this page view.
  }
  (window as AnalyticsWindow).gtag?.("consent", "update", { analytics_storage: choice });
  pushEvent({ event: "consent_update", analytics_consent: choice });
  if (choice === "denied") removeAnalyticsCookies();
}

export function pushEvent(data: Record<string, unknown>) {
  const w = window as AnalyticsWindow;
  (w.dataLayer = w.dataLayer || []).push(data);
}

/** When consent is withdrawn, also clear the cookies GA4 has already set. */
function removeAnalyticsCookies() {
  const parts = location.hostname.split(".");
  const domains = ["", ...parts.map((_, i) => `; domain=.${parts.slice(i).join(".")}`)];
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!/^_ga(_|$)/.test(name)) continue;
    for (const domain of domains) document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT${domain}`;
  }
}
