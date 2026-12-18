export type Plan = {
  id: "visibility" | "growth" | "authority";
  name: string;
  price: number;
  tagline: string;
  forWho: string;
  featured?: boolean;
  inherits?: string;
  features: string[];
};

export const plans: Plan[] = [
  {
    id: "visibility",
    name: "OPERZAA Foundation",
    price: 499,
    tagline: "Build a solid search foundation.",
    forWho: "For small businesses establishing their online presence.",
    features: [
      "Initial SEO audit",
      "Technical and on-page SEO",
      "Keyword research",
      "Local SEO fundamentals",
      "AI search visibility baseline",
      "Monthly reporting",
    ],
  },
  {
    id: "growth",
    name: "OPERZAA Momentum",
    price: 999,
    tagline: "Grow visibility in Google and AI search.",
    forWho: "For businesses ready to compete actively for search demand.",
    featured: true,
    inherits: "Everything in Foundation, plus:",
    features: [
      "Ongoing technical SEO",
      "Content optimisation and production",
      "GEO/AEO implementation",
      "AI search visibility monitoring",
      "Competitor research",
      "Authority-building activities",
      "Monthly strategy call",
    ],
  },
  {
    id: "authority",
    name: "OPERZAA Authority",
    price: 1999,
    tagline: "Lead a competitive market.",
    forWho: "For established businesses in competitive markets.",
    inherits: "Everything in Momentum, plus:",
    features: [
      "Advanced technical SEO",
      "Expanded content production",
      "Digital PR and authority building",
      "Advanced GEO strategy",
      "Conversion optimisation",
      "Competitor monitoring",
      "Dedicated strategic reporting",
    ],
  },
];

type Cell = boolean | string;
export const comparison: { group: string; rows: { label: string; values: [Cell, Cell, Cell] }[] }[] = [
  {
    group: "Foundations",
    rows: [
      { label: "Initial SEO audit", values: [true, true, true] },
      { label: "Technical and on-page SEO", values: ["Initial", "Ongoing", "Advanced"] },
      { label: "Keyword research", values: [true, true, true] },
      { label: "Local SEO fundamentals", values: [true, true, true] },
    ],
  },
  {
    group: "Content & authority",
    rows: [
      { label: "Content optimisation and production", values: [false, true, "Expanded"] },
      { label: "Authority-building activities", values: [false, true, true] },
      { label: "Digital PR", values: [false, false, true] },
      { label: "Conversion optimisation", values: [false, false, true] },
    ],
  },
  {
    group: "AI search (GEO/AEO)",
    rows: [
      { label: "AI search visibility baseline", values: [true, true, true] },
      { label: "GEO/AEO implementation", values: [false, true, "Advanced strategy"] },
      { label: "AI search visibility monitoring", values: [false, true, true] },
    ],
  },
  {
    group: "Insight & reporting",
    rows: [
      { label: "Monthly reporting", values: [true, true, "Dedicated strategic reporting"] },
      { label: "Competitor research", values: [false, true, "Ongoing monitoring"] },
      { label: "Monthly strategy call", values: [false, true, true] },
    ],
  },
];

export const pricingFaqs = [
  { q: "Are there setup fees or long contracts?", a: "Your proposal will set out any one-off setup work and the minimum term before you commit. SEO compounds over months, so we recommend planning for at least six months, but the terms are agreed with you up front, in writing." },
  { q: "What exactly is included each month?", a: "Each package defines the type of work included. The specific monthly deliverables, such as how much content is produced, depend on your goals, market and website, and are agreed in your scope before work starts." },
  { q: "Is advertising spend included?", a: "No. Advertising spend on Google, Meta or other platforms, major website development or redesign, and specialist third-party costs such as paid tools, sponsored placements or translation are separate and agreed in advance." },
  { q: "Do you guarantee rankings or AI citations?", a: "No. Search engines and AI platforms decide what they show. We guarantee the work, a transparent methodology and honest reporting, not outcomes we do not control." },
  { q: "Can I change packages later?", a: "Yes. You can move between packages as your needs change, and we will agree the timing and any scope changes with you." },
  { q: "Are prices in US dollars?", a: "Yes, prices are shown in US dollars per month, excluding any applicable taxes. If you would prefer to be invoiced in another currency, raise it on your discovery call." },
];
