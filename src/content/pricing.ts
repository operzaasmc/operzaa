import type { FAQItem } from "./types";

/**
 * Search & AI Visibility packages (the SEO & AI Search Optimization service).
 * Tier names describe the client's stage, deliberately distinct from the
 * site's three outcomes (Visibility, Growth, Operations).
 * Deliverable quantities (articles, links, hours, pages) are deliberately
 * NOT listed: they are agreed during scoping based on the audit and capacity.
 */

/** Product-line label shown with the tier names, e.g. "Search & AI Visibility · Momentum". */
export const PACKAGE_LINE = "Search & AI Visibility";

export type PricingTier = {
  id: "foundation" | "momentum" | "authority";
  name: string;
  price: number;
  cadence: string;
  audience: string;
  description: string;
  recommended?: boolean;
  inheritsFrom?: string;
  features: string[];
  cta: string;
};

export const pricingTiers: PricingTier[] = [
  {
    id: "foundation",
    name: "Foundation",
    price: 499,
    cadence: "/month",
    audience: "For small businesses establishing their online presence.",
    description:
      "The essential foundations: a clear audit, a technically sound website and the local and AI search basics most businesses are missing.",
    features: [
      "Initial SEO audit",
      "Technical and on-page SEO",
      "Keyword research",
      "Local SEO fundamentals",
      "AI search visibility baseline",
      "Monthly reporting",
    ],
    cta: "Start with Foundation",
  },
  {
    id: "momentum",
    name: "Momentum",
    price: 999,
    cadence: "/month",
    audience: "For businesses ready to grow visibility consistently.",
    description:
      "Our recommended package. Ongoing technical work, content and authority building, with AI Search Optimization built into the strategy from the start.",
    recommended: true,
    inheritsFrom: "Everything in Foundation, plus:",
    features: [
      "Ongoing technical SEO",
      "Content optimization and production",
      "GEO / AEO implementation",
      "AI search visibility monitoring",
      "Competitor research",
      "Authority-building activities",
      "Monthly strategy call",
    ],
    cta: "Choose Momentum",
  },
  {
    id: "authority",
    name: "Authority",
    price: 1999,
    cadence: "/month",
    audience: "For established businesses in competitive markets.",
    description:
      "A more intensive program for businesses competing hard for visibility, combining advanced technical work, expanded content and digital PR.",
    inheritsFrom: "Everything in Momentum, plus:",
    features: [
      "Advanced technical SEO",
      "Expanded content production",
      "Digital PR and authority building",
      "Advanced GEO strategy",
      "Conversion optimization",
      "Competitor monitoring",
      "Dedicated strategic reporting",
    ],
    cta: "Discuss Authority",
  },
];

/** Comparison table rows. `true` = included, string = qualified inclusion, false = not included. */
export type ComparisonRow = {
  feature: string;
  group: string;
  values: Record<PricingTier["id"], boolean | string>;
};

export const comparisonRows: ComparisonRow[] = [
  { group: "Foundations", feature: "Initial SEO audit", values: { foundation: true, momentum: true, authority: true } },
  { group: "Foundations", feature: "Keyword research", values: { foundation: true, momentum: true, authority: true } },
  { group: "Foundations", feature: "Local SEO fundamentals", values: { foundation: true, momentum: true, authority: true } },
  { group: "Technical SEO", feature: "Technical and on-page SEO", values: { foundation: true, momentum: true, authority: true } },
  { group: "Technical SEO", feature: "Ongoing technical SEO", values: { foundation: false, momentum: true, authority: true } },
  { group: "Technical SEO", feature: "Advanced technical SEO", values: { foundation: false, momentum: false, authority: true } },
  { group: "Content", feature: "Content optimization and production", values: { foundation: false, momentum: true, authority: "Expanded" } },
  { group: "AI search", feature: "AI search visibility baseline", values: { foundation: true, momentum: true, authority: true } },
  { group: "AI search", feature: "GEO / AEO implementation", values: { foundation: false, momentum: true, authority: "Advanced strategy" } },
  { group: "AI search", feature: "AI search visibility monitoring", values: { foundation: false, momentum: true, authority: true } },
  { group: "Authority & competition", feature: "Competitor research", values: { foundation: false, momentum: true, authority: true } },
  { group: "Authority & competition", feature: "Competitor monitoring", values: { foundation: false, momentum: false, authority: true } },
  { group: "Authority & competition", feature: "Authority-building activities", values: { foundation: false, momentum: true, authority: true } },
  { group: "Authority & competition", feature: "Digital PR and authority building", values: { foundation: false, momentum: false, authority: true } },
  { group: "Conversion", feature: "Conversion optimization", values: { foundation: false, momentum: false, authority: true } },
  { group: "Reporting & strategy", feature: "Monthly reporting", values: { foundation: true, momentum: true, authority: true } },
  { group: "Reporting & strategy", feature: "Monthly strategy call", values: { foundation: false, momentum: true, authority: true } },
  { group: "Reporting & strategy", feature: "Dedicated strategic reporting", values: { foundation: false, momentum: false, authority: true } },
];

export const pricingExclusions = [
  "Advertising spend (for example Google Ads or Meta Ads budgets), which is paid directly to the platform",
  "Major website development, redesigns or rebuilds",
  "Specialist third-party costs such as paid tools, licenses, media placements or distribution fees",
];

export const pricingFaqs: FAQItem[] = [
  {
    question: "Why don't you list exact numbers of articles or backlinks?",
    answer:
      "Because the right amount depends on your website, market and competition. Fixed quotas encourage volume over quality. We agree the scope of deliverables with you after the initial audit, and you'll always know what is planned for each month.",
  },
  {
    question: "Do you guarantee rankings or AI citations?",
    answer:
      "No. Search engines and AI platforms decide what they show, and their systems change frequently. Anyone guaranteeing specific rankings or AI recommendations is overpromising. We commit to doing high-quality work, being transparent and reporting honestly.",
  },
  {
    question: "How long before I see results?",
    answer:
      "Technical fixes can have an effect within weeks, but meaningful organic growth usually takes several months and depends on your starting point and competition. We'll share realistic expectations for your situation after the audit.",
  },
  {
    question: "What isn't included in the monthly fee?",
    answer:
      "Advertising spend, major website development and specialist third-party costs (such as paid tools, licenses or media placements) are separate. We'll always discuss any additional cost with you before it is incurred.",
  },
  {
    question: "Which package should I choose?",
    answer:
      "Foundation suits smaller businesses getting the essentials in place. Momentum is our recommended package for most businesses that want consistent progress. Authority is for established businesses in competitive markets. If you're unsure, request a free visibility assessment and we'll recommend a fit.",
  },
  {
    question: "Can you create a custom package?",
    answer:
      "Yes. If you need multiple locations, multiple markets or languages, or a combination of SEO with sales, support or automation services, we'll scope a custom proposal.",
  },
];

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
