/**
 * Central company facts and editable settings.
 *
 * Anything marked PLACEHOLDER is intentionally empty or generic until the real
 * detail is supplied. Components read from here, so changing a value here
 * updates every page that shows it.
 */

type SiteConfig = {
  name: string; legalName: string; url: string; tagline: string; description: string; locale: string; basedIn: string;
  markets: string[];
  contact: { email: string; phone: string; address: string; hours: string };
  bookingUrl: string;
  social: { linkedin: string; x: string };
  gtmId: string;
};

export const site: SiteConfig = {
  name: "OPERZAA",
  legalName: "Operzaa SMC Ltd",
  url: "https://operzaa.com",
  tagline: "The operating engine behind growing businesses.",
  description:
    "OPERZAA is a technology-enabled growth partner. We help businesses get found in Google and AI search, win qualified customers, and run leaner sales, customer and back-office operations with SEO, AI Search Optimization and practical automation.",
  locale: "en_GB",
  basedIn: "Pakistan",
  markets: ["United Kingdom", "United States", "Canada", "Australia"],

  contact: {
    // Real, in use. Form submissions are delivered here.
    email: "contact@operzaa.com",
    // PLACEHOLDER: leave empty until a company number exists. Empty values are hidden.
    phone: "",
    // PLACEHOLDER: leave empty until a registered/office address can be published.
    address: "",
    // Business hours copy shown on the contact page.
    hours: "We reply to every enquiry within one business day (UK and US business hours).",
  },

  /**
   * Discovery call booking.
   * PLACEHOLDER: paste a Calendly (or Cal.com, HubSpot Meetings, etc.) scheduling
   * URL here, e.g. "https://calendly.com/operzaa/discovery-call". While it is
   * empty, the site shows a clearly marked placeholder and points people to the form.
   */
  bookingUrl: "",

  /** Social profiles. PLACEHOLDER: add URLs when the profiles are public. */
  social: {
    linkedin: "",
    x: "",
  },

  /** Analytics: Google Tag Manager container (GA4 G-49B7E8XRB0 lives inside it). */
  gtmId: "GTM-ML9MT3TP",
};

export type NavItem = { label: string; href: string; description?: string };

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: "Industries", href: "/industries/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "About", href: "/about/" },
  { label: "Insights", href: "/insights/" },
  { label: "Contact", href: "/contact/" },
];

export const ctas = {
  discovery: { label: "Book a Discovery Call", href: "/contact/#book" },
  assessment: { label: "Get a Free Website Audit", href: "/free-visibility-assessment/" },
  assessmentLong: { label: "Request My Free Visibility Assessment", href: "/free-visibility-assessment/" },
  contact: { label: "Contact our team", href: "/contact/" },
  pricing: { label: "See SEO pricing", href: "/pricing/" },
};
