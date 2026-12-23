import { Radar, TrendingUp, Workflow, type LucideIcon } from "lucide-react";
import { divisions, SEO_PAGE_HREF } from "./services";
import type { Division, OutcomeKey } from "./types";

/**
 * ─────────────────────────────────────────────────────────────
 * THE THREE OUTCOMES
 * ─────────────────────────────────────────────────────────────
 * OPERZAA is positioned around the outcomes clients want, not around
 * individual channels. The four service divisions deliver these outcomes;
 * each division lists the outcomes it drives in `divisions[].drives`.
 */

export type Outcome = {
  key: OutcomeKey;
  number: string;
  name: string;
  headline: string;
  description: string;
  icon: LucideIcon;
  capabilities: { label: string; href?: string }[];
  /** What success is judged on, in plain business terms. */
  measuredBy: string;
};

export const outcomes: Outcome[] = [
  {
    key: "visibility",
    number: "01",
    name: "Visibility",
    headline: "Be discovered where buyers look",
    description:
      "Help the right people find your business across search engines, AI-powered answers and the digital channels they use to research.",
    icon: Radar,
    capabilities: [
      { label: "SEO & AI Search Optimization", href: SEO_PAGE_HREF },
      { label: "Content & digital PR" },
      { label: "Local visibility" },
      { label: "Paid media & social" },
    ],
    measuredBy: "Discoverability for the searches and questions that matter to your buyers.",
  },
  {
    key: "growth",
    number: "02",
    name: "Growth",
    headline: "Turn attention into revenue",
    description:
      "Attract qualified prospects, convert more of them into customers and build a pipeline your team can rely on.",
    icon: TrendingUp,
    capabilities: [
      { label: "Conversion-focused websites" },
      { label: "Lead generation & SDR support" },
      { label: "Appointment setting" },
      { label: "CRM & revenue operations" },
    ],
    measuredBy: "Qualified enquiries, pipeline and revenue.",
  },
  {
    key: "operations",
    number: "03",
    name: "Operations",
    headline: "Run better as you scale",
    description:
      "Deliver a better customer experience and operate more efficiently through skilled people, connected systems and practical AI.",
    icon: Workflow,
    capabilities: [
      { label: "Customer support & success" },
      { label: "Onboarding & back-office operations" },
      { label: "Workflow & CRM automation" },
      { label: "AI assistants & reporting" },
    ],
    measuredBy: "Response times, customer retention and hours returned to your team.",
  },
];

export const outcomeName = (key: OutcomeKey) => outcomes.find((o) => o.key === key)?.name ?? key;

/** Divisions that contribute to an outcome, in division order. */
export const divisionsFor = (key: OutcomeKey): Division[] => divisions.filter((d) => d.drives.includes(key));
