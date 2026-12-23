export const ROUTES = {
  home: "/",
  services: "/services",
  seo: "/services/seo-ai-search-optimization",
  industries: "/industries",
  pricing: "/pricing",
  about: "/about",
  insights: "/insights",
  contact: "/contact",
  bookCall: "/book-a-discovery-call",
  assessment: "/free-visibility-assessment",
  privacy: "/privacy",
  terms: "/terms",
  thankYou: "/thank-you",
} as const;

export type NavItem = {
  label: string;
  href: string;
  /** Which dropdown to render, if any. */
  menu?: "services" | "industries";
};

export const mainNav: NavItem[] = [
  { label: "Services", href: ROUTES.services, menu: "services" },
  { label: "Industries", href: ROUTES.industries, menu: "industries" },
  { label: "Pricing", href: ROUTES.pricing },
  { label: "About", href: ROUTES.about },
  { label: "Insights", href: ROUTES.insights },
  { label: "Contact", href: ROUTES.contact },
];

export const PRIMARY_CTA = { label: "Book a Discovery Call", href: ROUTES.bookCall };
/** One name for the free review everywhere: "Free Visibility Assessment". */
export const SECONDARY_CTA = { label: "Get a Free Visibility Assessment", href: ROUTES.assessment };

/** Builds a contact URL that pre-selects a service and/or package in the form. */
export function contactHref(opts: { service?: string; pkg?: string; anchor?: string } = {}) {
  const params = new URLSearchParams();
  if (opts.service) params.set("service", opts.service);
  if (opts.pkg) params.set("package", opts.pkg);
  const query = params.toString();
  return `${ROUTES.contact}${query ? `?${query}` : ""}${opts.anchor ? `#${opts.anchor}` : "#enquiry"}`;
}
