"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { reportLead } from "@/lib/thank-you";

const messages = {
  contact: {
    title: "Thank you. Your enquiry has been sent.",
    lead: "A member of our team will review it and reply by email within one business day.",
    steps: [
      "We review your goals and the details you've shared.",
      "We reply by email to arrange a conversation or ask any questions.",
      "If there's a fit, we recommend a practical starting point. No obligation.",
    ],
  },
  assessment: {
    title: "Thank you. Your assessment request is in.",
    lead: "This isn't an instant automated report. A member of our team will review your website and search presence themselves.",
    steps: [
      "We review your website, search visibility and AI search presence.",
      "We email you to confirm, and let you know when to expect the findings.",
      "You get the opportunities we found and suggested next steps. No obligation.",
    ],
  },
};

/** The part of the thank-you page that depends on which form was sent (?form=…). */
export function ThankYouMessage() {
  const form = useSearchParams().get("form");
  useEffect(reportLead, []);
  return <ThankYouText form={form === "assessment" ? "assessment" : "contact"} />;
}

export function ThankYouText({ form }: { form: keyof typeof messages }) {
  const { title, lead, steps } = messages[form];
  return (
    <div role="status">
      <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">{title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">{lead}</p>
      <ol className="mt-10 max-w-2xl divide-y divide-white/10 border-y border-white/10">
        {steps.map((step, i) => (
          <li key={step} className="flex gap-5 py-4 text-[15px] leading-relaxed text-slate-200">
            <span className="font-mono text-xs leading-6 text-accent-300">0{i + 1}</span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}
