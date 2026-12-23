/**
 * Shared validation for lead forms. Used by the client (instant feedback)
 * and by the API routes (authoritative check), so rules never drift apart.
 */

import { serviceOptions } from "@/content/services";

export const industryOptions = [
  "SaaS & Technology",
  "Real Estate & Property",
  "Professional Services",
  "Healthcare & Clinics",
  "E-commerce",
  "Hospitality & Local Business",
  "Other",
] as const;

export const budgetOptions = [
  "Under $500 per month",
  "$500 – $1,000 per month",
  "$1,000 – $2,500 per month",
  "$2,500 – $5,000 per month",
  "$5,000+ per month",
  "Not sure yet",
] as const;

export const countryOptions = [
  "United Kingdom",
  "United States",
  "Canada",
  "Australia",
  "Ireland",
  "New Zealand",
  "United Arab Emirates",
  "Pakistan",
  "Other",
] as const;

export const objectiveOptions = [
  "Generate more qualified leads or enquiries",
  "Improve Google rankings and organic traffic",
  "Appear in AI search answers (ChatGPT, Perplexity, etc.)",
  "Improve local and map visibility",
  "Compete more effectively in our market",
  "Prepare for a new market or launch",
  "Other",
] as const;

export const packageOptions = ["foundation", "momentum", "authority", "custom"] as const;

const serviceValues = serviceOptions.map((s) => s.value) as string[];

export type Errors = Record<string, string>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const str = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Accepts "example.com" or "https://example.com"; returns a normalised URL or null. */
export function normaliseUrl(input: string): string | null {
  const value = input.trim();
  if (!value) return null;
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(withProtocol);
    if (!url.hostname.includes(".") || url.hostname.length < 4) return null;
    return url.toString();
  } catch {
    return null;
  }
}

/* ─────────────────────────── Contact ─────────────────────────── */

export type ContactData = {
  fullName: string;
  email: string;
  company: string;
  website: string;
  industry: string;
  services: string[];
  budget: string;
  message: string;
  wantsCall: boolean;
  package: string;
  consent: boolean;
};

export function validateContact(input: Record<string, unknown>): { data: ContactData; errors: Errors } {
  const services = Array.isArray(input.services)
    ? input.services.filter((s): s is string => typeof s === "string" && serviceValues.includes(s))
    : [];
  const pkg = str(input.package, 20);

  const data: ContactData = {
    fullName: str(input.fullName, 100),
    email: str(input.email, 200).toLowerCase(),
    company: str(input.company, 150),
    website: str(input.website, 300),
    industry: str(input.industry, 80),
    services,
    budget: str(input.budget, 80),
    message: str(input.message, 5000),
    wantsCall: input.wantsCall === true,
    package: (packageOptions as readonly string[]).includes(pkg) ? pkg : "",
    consent: input.consent === true,
  };

  const errors: Errors = {};
  if (data.fullName.length < 2) errors.fullName = "Please enter your full name.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid business email address.";
  if (data.company.length < 2) errors.company = "Please enter your company name.";
  if (data.website) {
    const url = normaliseUrl(data.website);
    if (!url) errors.website = "Please enter a valid website address, e.g. yourcompany.com.";
    else data.website = url;
  }
  if (!(industryOptions as readonly string[]).includes(data.industry)) errors.industry = "Please select your industry.";
  if (data.services.length === 0) errors.services = "Please select at least one service.";
  if (!(budgetOptions as readonly string[]).includes(data.budget)) errors.budget = "Please select a budget range.";
  if (data.message.length < 20) errors.message = "Please tell us a little more (at least 20 characters).";
  if (!data.consent) errors.consent = "Please confirm you've read the privacy policy.";

  return { data, errors };
}

/* ─────────────────────────── Assessment ─────────────────────────── */

export type AssessmentData = {
  website: string;
  businessName: string;
  industry: string;
  country: string;
  email: string;
  objective: string;
  notes: string;
  consent: boolean;
};

export function validateAssessment(input: Record<string, unknown>): { data: AssessmentData; errors: Errors } {
  const data: AssessmentData = {
    website: str(input.website, 300),
    businessName: str(input.businessName, 150),
    industry: str(input.industry, 80),
    country: str(input.country, 80),
    email: str(input.email, 200).toLowerCase(),
    objective: str(input.objective, 120),
    notes: str(input.notes, 2000),
    consent: input.consent === true,
  };

  const errors: Errors = {};
  const url = normaliseUrl(data.website);
  if (!url) errors.website = "Please enter your website address, e.g. yourcompany.com.";
  else data.website = url;
  if (data.businessName.length < 2) errors.businessName = "Please enter your business name.";
  if (!(industryOptions as readonly string[]).includes(data.industry)) errors.industry = "Please select your industry.";
  if (!(countryOptions as readonly string[]).includes(data.country)) errors.country = "Please select your country.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid business email address.";
  if (!(objectiveOptions as readonly string[]).includes(data.objective)) errors.objective = "Please select your main growth objective.";
  if (!data.consent) errors.consent = "Please confirm you've read the privacy policy.";

  return { data, errors };
}

/** Basic bot checks: hidden honeypot field filled, or form submitted implausibly fast. */
export function looksLikeSpam(input: Record<string, unknown>) {
  const honeypot = typeof input.companyFax === "string" && input.companyFax.trim().length > 0;
  const startedAt = typeof input.startedAt === "number" ? input.startedAt : 0;
  const tooFast = startedAt > 0 && Date.now() - startedAt < 2500;
  return honeypot || tooFast;
}
