import { siteConfig } from "@/config/site";

/**
 * FormSubmit (https://formsubmit.co) emails each submission to the company inbox.
 * It needs no account or key, but it only accepts posts sent from a web page, so
 * the browser sends the (already validated) fields that /api/contact and
 * /api/assessment hand back. See src/lib/leads.ts.
 *
 * The first submission from a new website address triggers an activation email
 * to the inbox. Click its link once, or later submissions won't be delivered.
 */
export async function sendViaFormSubmit(fields: Record<string, string>): Promise<boolean> {
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${siteConfig.contact.email}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(fields),
    });
    const json = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
    if (res.ok && String(json.success) === "true") return true;
    console.error("[OPERZAA lead] FormSubmit did not accept the submission:", res.status, json.message);
    return false;
  } catch (error) {
    console.error("[OPERZAA lead] Could not reach FormSubmit:", error);
    return false;
  }
}
