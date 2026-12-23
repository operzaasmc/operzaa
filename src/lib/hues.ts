import type { OutcomeKey } from "@/content/types";

/**
 * Colour-coding for the outcome families and the divisions that deliver them.
 * Visibility = teal (the brand accent), Growth = coral, Operations = iris,
 * AI & Automation = azure. Class strings are written out in full so Tailwind
 * can find them.
 */
export type Hue = "teal" | "coral" | "iris" | "azure";

export const outcomeHue: Record<OutcomeKey, Hue> = {
  visibility: "teal",
  growth: "coral",
  operations: "iris",
};

const divisionHues: Record<string, Hue> = {
  "growth-marketing": "teal",
  "sales-revenue-operations": "coral",
  "customer-experience-operations": "iris",
  "ai-automation": "azure",
};

export const divisionHue = (slug: string): Hue => divisionHues[slug] ?? "teal";

type HueStyle = {
  /** Small label text on white or sand (AA). */
  ink: string;
  /** Small label text on navy (AA). */
  inkDark: string;
  /** Icon tile on light backgrounds. */
  tile: string;
  /** Icon tile on navy. */
  tileDark: string;
  /** Solid dot or bar. */
  solid: string;
  /** Gradient bar (use with bg-gradient-to-r). */
  bar: string;
  /** Soft background glow (blurred). */
  glow: string;
  /** Hover border on light cards. */
  hoverBorder: string;
  /** Link text colour when its parent .group is hovered. */
  groupHoverInk: string;
};

export const hueStyles: Record<Hue, HueStyle> = {
  teal: {
    ink: "text-accent-700",
    inkDark: "text-accent-300",
    tile: "bg-accent-50 text-accent-700 ring-1 ring-inset ring-accent-200/80",
    tileDark: "bg-accent-500/10 text-accent-300 ring-1 ring-inset ring-accent-400/25",
    solid: "bg-accent-500",
    bar: "from-accent-400 to-accent-600",
    glow: "bg-accent-400/25",
    hoverBorder: "hover:border-accent-300",
    groupHoverInk: "group-hover:text-accent-700",
  },
  coral: {
    ink: "text-coral-700",
    inkDark: "text-coral-300",
    tile: "bg-coral-50 text-coral-700 ring-1 ring-inset ring-coral-200/80",
    tileDark: "bg-coral-500/10 text-coral-300 ring-1 ring-inset ring-coral-400/25",
    solid: "bg-coral-500",
    bar: "from-coral-400 to-coral-600",
    glow: "bg-coral-400/25",
    hoverBorder: "hover:border-coral-300",
    groupHoverInk: "group-hover:text-coral-700",
  },
  iris: {
    ink: "text-iris-700",
    inkDark: "text-iris-300",
    tile: "bg-iris-50 text-iris-700 ring-1 ring-inset ring-iris-200/80",
    tileDark: "bg-iris-500/10 text-iris-300 ring-1 ring-inset ring-iris-400/25",
    solid: "bg-iris-500",
    bar: "from-iris-400 to-iris-600",
    glow: "bg-iris-400/25",
    hoverBorder: "hover:border-iris-300",
    groupHoverInk: "group-hover:text-iris-700",
  },
  azure: {
    ink: "text-azure-700",
    inkDark: "text-azure-300",
    tile: "bg-azure-50 text-azure-700 ring-1 ring-inset ring-azure-200/80",
    tileDark: "bg-azure-500/10 text-azure-300 ring-1 ring-inset ring-azure-400/25",
    solid: "bg-azure-500",
    bar: "from-azure-400 to-azure-600",
    glow: "bg-azure-400/25",
    hoverBorder: "hover:border-azure-300",
    groupHoverInk: "group-hover:text-azure-700",
  },
};
