import { pushEvent } from "./consent";

const LEAD_KEY = "oz_lead";

/** Notes that a form was really delivered, so /thank-you/ counts exactly one lead. */
export function markLead(type: string) {
  try {
    sessionStorage.setItem(LEAD_KEY, type);
  } catch {
    // Storage blocked: the visitor still sees the thank-you page.
  }
}

/**
 * Sends the `generate_lead` event to Tag Manager once per delivered form.
 * Reloading /thank-you/ or opening it directly doesn't count as a lead.
 */
export function reportLead() {
  let type: string | null = null;
  try {
    type = sessionStorage.getItem(LEAD_KEY);
    sessionStorage.removeItem(LEAD_KEY);
  } catch {
    return;
  }
  if (type) pushEvent({ event: "generate_lead", form_type: type });
}
