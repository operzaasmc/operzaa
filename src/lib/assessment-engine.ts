/**
 * ─────────────────────────────────────────────────────────────
 * FUTURE AUTOMATED ASSESSMENT ENGINE — integration contract
 * ─────────────────────────────────────────────────────────────
 * NOT CONNECTED. Today, every assessment request is delivered to the
 * OPERZAA team (see lib/leads.ts) and reviewed manually. The website never
 * claims that an automated audit has been performed.
 *
 * To add automation later (e.g. a crawler, Lighthouse / PageSpeed Insights
 * API, Search Console data, or an AI-visibility sampling service):
 *   1. Implement `AssessmentEngine` below.
 *   2. Export it as `assessmentEngine`.
 *   3. In app/api/assessment/route.ts, enqueue `assessmentEngine.queue(request)`
 *      after successful lead delivery (keep the human review step).
 *   4. Only change the success message in AssessmentForm once results are
 *      genuinely produced and checked.
 */

import type { AssessmentData } from "./validation";

export type AssessmentArea =
  | "technical-seo"
  | "search-visibility"
  | "website-content"
  | "local-search"
  | "ai-search-visibility"
  | "competitor-positioning";

export type AssessmentFinding = {
  area: AssessmentArea;
  severity: "opportunity" | "issue" | "critical";
  title: string;
  detail: string;
  evidence?: string;
};

export type AssessmentReport = {
  requestId: string;
  website: string;
  generatedAt: string;
  /** Always true until a specialist has reviewed the automated output. */
  requiresHumanReview: boolean;
  findings: AssessmentFinding[];
};

export interface AssessmentEngine {
  name: string;
  /** Queue an assessment; return a job/request id. */
  queue(request: AssessmentData): Promise<{ requestId: string }>;
  /** Fetch a completed report, or null while still running. */
  getReport(requestId: string): Promise<AssessmentReport | null>;
}

/** No engine is connected yet. */
export const assessmentEngine: AssessmentEngine | null = null;
