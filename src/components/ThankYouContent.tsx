"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { site } from "@/content/site";

const COPY: Record<string, { title: string; body: string }> = {
  contact: { title: "Thanks. Your enquiry has been sent.", body: "A member of our team will review it and reply within one business day." },
  popup: { title: "Thanks. We'll be in touch to arrange your call.", body: "Expect an email from us within one business day with times that suit your time zone." },
  assessment: {
    title: "Thanks. Your assessment request has been received.",
    body: "A specialist will review your website and online visibility. We'll email you to confirm and let you know when to expect your findings.",
  },
};

/**
 * Shows the success state and pushes `generate_lead` to the dataLayer, but only
 * when a real form submission set sessionStorage `oz_lead` (not on reload or a direct visit).
 */
export function ThankYouContent() {
  const [kind, setKind] = useState("contact");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("form");
    if (q && COPY[q]) setKind(q);
    let lead: string | null = null;
    try {
      lead = sessionStorage.getItem("oz_lead");
      sessionStorage.removeItem("oz_lead");
      // Keeps the pop-up from reappearing for the rest of the session.
      if (lead) sessionStorage.setItem("oz_lead_sent", lead);
    } catch {}
    if (lead) {
      const w = window as unknown as { dataLayer?: unknown[] };
      (w.dataLayer = w.dataLayer || []).push({ event: "generate_lead", form_type: lead });
    }
  }, []);
  const c = COPY[kind];
  return (
    <div role="status">
      <CheckCircle2 className="size-12 text-success" aria-hidden />
      <h1 className="t-1 mt-6">{c.title}</h1>
      <p className="lede mt-5">{c.body}</p>
      <p className="mt-6 text-[15.5px] text-slate-ink">
        Need to add something? Email{" "}
        <a href={`mailto:${site.contact.email}`} className="font-semibold text-ink underline decoration-signal decoration-2 underline-offset-4">
          {site.contact.email}
        </a>
        .
      </p>
    </div>
  );
}
