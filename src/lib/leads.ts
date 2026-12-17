/**
 * Lead submission, in one place so the backend can be swapped without touching forms.
 *
 * Today: forms post to FormSubmit's AJAX endpoint, which emails each submission
 * to the company inbox (contact@operzaa.com). No server or credentials needed.
 *
 * To connect a CRM, an automation (Zapier/Make/n8n webhook) or a future
 * automated audit engine, set NEXT_PUBLIC_LEAD_ENDPOINT in Vercel to a URL that
 * accepts a JSON POST and returns a 2xx status. Each submission includes a
 * `form` field ("contact" | "assessment" | "popup") so the receiver can route it.
 */

import { site } from "@/content/site";

export type LeadKind = "contact" | "assessment" | "popup";

const SUBJECTS: Record<LeadKind, string> = {
  contact: "New enquiry from operzaa.com",
  assessment: "New free visibility assessment request (operzaa.com)",
  popup: "New discovery call request from the pop-up (operzaa.com)",
};

const CUSTOM_ENDPOINT = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${site.contact.email}`;

export type LeadResult = { ok: true } | { ok: false; error: string };

export async function submitLead(kind: LeadKind, fields: Record<string, string>): Promise<LeadResult> {
  const payload: Record<string, string> = {
    form: kind,
    page: typeof window !== "undefined" ? window.location.pathname : "",
    ...fields,
  };

  try {
    let res: Response;
    if (CUSTOM_ENDPOINT) {
      res = await fetch(CUSTOM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) return { ok: false, error: `The server responded with ${res.status}.` };
      return { ok: true };
    }

    res = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...payload,
        _subject: SUBJECTS[kind],
        _template: "table",
        _captcha: "false",
        ...(payload.email ? { _replyto: payload.email } : {}),
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
    if (res.ok && (data.success === true || data.success === "true")) return { ok: true };
    return { ok: false, error: data.message || `The server responded with ${res.status}.` };
  } catch {
    return { ok: false, error: "We couldn't reach our server. Please check your connection." };
  }
}

/** Mark that a real form submission happened, so /thank-you/ can count one lead. */
export function markLead(kind: LeadKind) {
  try {
    sessionStorage.setItem("oz_lead", kind);
  } catch {
    /* storage unavailable: the thank-you page simply won't fire the event */
  }
}
