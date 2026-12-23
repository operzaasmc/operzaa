import type { LucideIcon } from "lucide-react";

export type FAQItem = {
  question: string;
  answer: string;
};

export type LinkItem = {
  label: string;
  href: string;
};

export type ServiceItem = {
  name: string;
  description: string;
  icon: LucideIcon;
  href?: string;
};

export type Step = {
  title: string;
  description: string;
};

/** The three business outcomes OPERZAA is organized around (see content/outcomes.ts). */
export type OutcomeKey = "visibility" | "growth" | "operations";

export type Division = {
  /** Which of the three business outcomes this division contributes to. */
  drives: OutcomeKey[];
  slug: string;
  href: string;
  number: string;
  name: string;
  icon: LucideIcon;
  /** One-line value statement used on cards. */
  tagline: string;
  /** Short paragraph used on cards and overview pages. */
  summary: string;
  badge?: string;
  meta: { title: string; description: string };
  hero: { title: string; lead: string };
  intro: { heading: string; body: string[] };
  services: ServiceItem[];
  outcomes: Step[];
  approach: Step[];
  idealFor: string[];
  relatedIndustries: string[];
  faqs: FAQItem[];
  cta: { title: string; body: string };
  /** Value used to pre-select this division in the contact form. */
  enquiryKey: string;
};

export type Industry = {
  slug: string;
  name: string;
  shortName: string;
  icon: LucideIcon;
  summary: string;
  meta: { title: string; description: string };
  hero: { title: string; lead: string };
  challenges: Step[];
  howWeHelp: Step[];
  services: LinkItem[];
  benefits: string[];
  faqs: FAQItem[];
};
