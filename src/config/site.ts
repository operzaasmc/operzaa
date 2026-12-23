/**
 * ─────────────────────────────────────────────────────────────
 * OPERZAA — global site configuration
 * ─────────────────────────────────────────────────────────────
 * Edit company details here. Anything left as an empty string is
 * treated as "not yet supplied" and is left off the page instead of
 * being invented.
 */

/** The live domain. NEXT_PUBLIC_SITE_URL can override it, e.g. for a staging site. */
const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://operzaa.com";

export const siteConfig = {
  name: "OPERZAA",
  /** Registered company name, used in the footer and Organization schema. */
  legalName: "Operzaa SMC Ltd",
  tagline: "The operating engine behind growing businesses.",
  description:
    "OPERZAA is a technology-enabled growth partner that helps businesses get discovered, win customers and operate more efficiently, across visibility, growth and operations, combining specialist people, connected systems and practical AI.",
  url: rawUrl.replace(/\/$/, ""),
  locale: "en_US",

  /** Where the company is based (country only — no address invented). */
  baseCountry: "Pakistan",
  baseCountryCode: "PK",

  /** Primary international markets served. */
  markets: ["United Kingdom", "United States", "Canada", "Australia"],

  /**
   * Booking calendar shown on /book-a-discovery-call/. Cal.com links use Cal.com's
   * own embed; other providers are framed. NEXT_PUBLIC_BOOKING_URL can replace it
   * with another full https:// URL.
   */
  bookingUrl: /^https:\/\/[^\s]+$/i.test(process.env.NEXT_PUBLIC_BOOKING_URL?.trim() ?? "")
    ? process.env.NEXT_PUBLIC_BOOKING_URL!.trim()
    : "https://cal.com/operzaa/discovery-call",

  /**
   * Google Tag Manager container. GA4 runs inside it. See components/analytics.
   * Empty = no analytics and no cookie banner.
   */
  gtmId: "GTM-ML9MT3TP",

  /**
   * `email` is shown on the site and is where FormSubmit delivers form
   * submissions (see src/lib/formsubmit.ts). Empty phone and address are hidden.
   */
  contact: {
    email: "contact@operzaa.com",
    phone: "", // e.g. +92 …
    address: "", // registered or office address, if you wish to publish one
    hours: "We reply to every enquiry within one business day (UK and US business hours).",
  } as ContactDetails,

  /** Official social profiles. Leave empty until the profiles exist. */
  social: [] as { label: string; href: string }[],


  /**
   * Date the site's page content was last reviewed (YYYY-MM-DD). Used as the
   * sitemap <lastmod> for core pages, so search engines aren't told every page
   * changed on every deploy. Update it when you change page content.
   */
  contentUpdatedAt: "2026-12-23",
};

type ContactDetails = { email: string; phone: string; address: string; hours: string };

export type SiteConfig = typeof siteConfig;

/**
 * Page paths end in a slash (`trailingSlash` in next.config.ts), matching the
 * addresses Google has already indexed. Files such as /logo.png don't.
 */
export const pagePath = (path: string) => (path.endsWith("/") || /\.[a-z0-9]+$/i.test(path) ? path : `${path}/`);

export const absoluteUrl = (path = "/") => `${siteConfig.url}${pagePath(path.startsWith("/") ? path : `/${path}`)}`;
