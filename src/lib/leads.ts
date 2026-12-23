import "server-only";
import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { serviceOptions } from "@/content/services";
import type { AssessmentData, ContactData } from "./validation";

/**
 * ─────────────────────────────────────────────────────────────
 * LEAD DELIVERY
 * ─────────────────────────────────────────────────────────────
 * Delivers form submissions to whichever integrations are configured:
 *   • LEAD_WEBHOOK_URL         → JSON POST (Zapier, Make, n8n, HubSpot, Slack…)
 *   • RESEND_API_KEY +
 *     LEAD_NOTIFICATION_EMAIL +
 *     LEAD_FROM_EMAIL          → email notification via Resend
 *
 * With neither set (the default), or if both fail, the submission goes through
 * FormSubmit instead. FormSubmit only accepts posts from a web page, so the API
 * returns the validated fields as `relay` and the visitor's browser sends them
 * (see formsubmit.ts). The visitor is only told it worked once FormSubmit agrees.
 *
 * In development, with nothing configured, leads are logged to the terminal and
 * no email is sent.
 */

export type LeadType = "contact" | "assessment";

type Lead = { type: "contact"; data: ContactData } | { type: "assessment"; data: AssessmentData };

type LeadPayload = {
  type: LeadType;
  submittedAt: string;
  source: string;
  data: Record<string, unknown>;
};

const LABELS: Record<LeadType, string> = {
  contact: "New enquiry",
  assessment: "New free visibility assessment request",
};

function toPlainText(payload: LeadPayload) {
  const lines = Object.entries(payload.data).map(([key, value]) => {
    const v = Array.isArray(value) ? value.join(", ") : String(value ?? "");
    return `${key}: ${v}`;
  });
  return [`${LABELS[payload.type]} — ${payload.submittedAt}`, `Source page: ${payload.source}`, "", ...lines].join("\n");
}

async function sendWebhook(url: string, payload: LeadPayload) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
}

async function sendResendEmail(payload: LeadPayload, replyTo?: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.LEAD_FROM_EMAIL,
      to: process.env.LEAD_NOTIFICATION_EMAIL!.split(",").map((s) => s.trim()),
      subject: `${LABELS[payload.type]}: ${String(payload.data.company ?? payload.data.businessName ?? "")}`.trim(),
      text: toPlainText(payload),
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}`);
}

/** Sends the lead to every configured channel. True if at least one accepted it. */
async function deliverLead(payload: LeadPayload): Promise<boolean> {
  const webhook = process.env.LEAD_WEBHOOK_URL;
  const resendReady = Boolean(
    process.env.RESEND_API_KEY && process.env.LEAD_NOTIFICATION_EMAIL && process.env.LEAD_FROM_EMAIL,
  );

  if (!webhook && !resendReady && process.env.NODE_ENV !== "production") {
    console.info(`\n[OPERZAA lead - development only - no email sent]\n${toPlainText(payload)}\n`);
    return true;
  }

  const tasks: Array<Promise<void>> = [];
  if (webhook) tasks.push(sendWebhook(webhook, payload));
  if (resendReady) {
    const replyTo = typeof payload.data.email === "string" ? payload.data.email : undefined;
    tasks.push(sendResendEmail(payload, replyTo));
  }

  const results = await Promise.allSettled(tasks);
  results.forEach((r) => {
    if (r.status === "rejected") console.error("[OPERZAA lead] Delivery channel failed:", r.reason);
  });
  return results.some((r) => r.status === "fulfilled");
}

/** The fields for the FormSubmit email. Names starting with "_" are FormSubmit settings. */
function relayFields({ type, data }: Lead, page: string): Record<string, string> {
  const settings = {
    _subject: `${LABELS[type]} (operzaa.com)`,
    _template: "table",
    _captcha: "false",
    _replyto: data.email,
  };
  if (type === "contact") {
    return {
      ...settings,
      form: "contact",
      page,
      name: data.fullName,
      email: data.email,
      company: data.company,
      website: data.website || "-",
      industry: data.industry,
      services: data.services.map((s) => serviceOptions.find((o) => o.value === s)?.label ?? s).join(", "),
      budget: data.budget,
      package: data.package || "-",
      discovery_call: data.wantsCall ? "Yes, requested" : "Not requested",
      message: data.message,
    };
  }
  return {
    ...settings,
    form: "assessment",
    page,
    website: data.website,
    company: data.businessName,
    industry: data.industry,
    country: data.country,
    email: data.email,
    objective: data.objective,
    notes: data.notes || "-",
  };
}

function pathOf(url: string) {
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
}

/** Delivers a validated lead and builds the API response for the form. */
export async function respondToLead(lead: Lead, source: string, extra: Record<string, unknown> = {}) {
  const delivered = await deliverLead({
    type: lead.type,
    submittedAt: new Date().toISOString(),
    source,
    data: { ...lead.data, ...extra },
  });
  if (delivered) return NextResponse.json({ ok: true });
  if (siteConfig.contact.email) return NextResponse.json({ ok: true, relay: relayFields(lead, pathOf(source)) });

  console.error("[OPERZAA lead] Not delivered: set LEAD_WEBHOOK_URL, the Resend variables, or contact.email in config/site.ts.");
  return NextResponse.json(
    { ok: false, message: "We couldn't send your details just now. Please try again in a few minutes." },
    { status: 503 },
  );
}
