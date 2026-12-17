/**
 * Free Website Visibility Assessment: integration point.
 *
 * Today the assessment is carried out by the OPERZAA team. Requests are sent
 * through the same lead pipeline as other forms (see lib/leads.ts), and the
 * visitor is told a person will review their site. Nothing on the site claims
 * an automated audit has run.
 *
 * When an automated audit engine exists, implement `AssessmentProvider` (for
 * example, calling a Vercel route handler or an external API that queues a
 * crawl and AI-visibility checks) and switch `assessmentProvider` below. The
 * form and the thank-you page don't need to change.
 */

import { submitLead, type LeadResult } from "./leads";

export const assessmentAreas = [
  { key: "technical", title: "Technical SEO", body: "Crawlability, indexation, site speed, mobile experience and structured data." },
  { key: "visibility", title: "Search visibility", body: "Which relevant searches you appear for today, and the gaps worth closing." },
  { key: "content", title: "Website content", body: "Whether key pages clearly answer what buyers are looking for." },
  { key: "local", title: "Local search presence", body: "Google Business Profile, map visibility, listings and reviews, where relevant." },
  { key: "ai", title: "AI search visibility", body: "How AI assistants describe your business, and whether they can access and understand your site." },
  { key: "competitors", title: "Competitor positioning", body: "How you compare with the businesses that win the searches you want." },
] as const;

export type AssessmentRequest = {
  website: string;
  company: string;
  industry: string;
  country: string;
  email: string;
  objective: string;
};

export interface AssessmentProvider {
  /** Queue an assessment. Returns ok once the request is safely received. */
  request(input: AssessmentRequest): Promise<LeadResult>;
}

/** Current provider: a human-led review, delivered via the lead pipeline. */
export const manualAssessmentProvider: AssessmentProvider = {
  request: (input) => submitLead("assessment", input),
};

export const assessmentProvider: AssessmentProvider = manualAssessmentProvider;
