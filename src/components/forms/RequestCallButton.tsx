"use client";

import { Button } from "@/components/ui/Button";

export const REQUEST_CALL_EVENT = "operzaa:request-call";

/** Scrolls to the enquiry form and ticks "I'd like to book a discovery call". */
export function RequestCallButton() {
  return (
    <Button
      type="button"
      variant="navy"
      size="lg"
      className="w-full sm:w-auto"
      arrow
      onClick={() => {
        window.dispatchEvent(new CustomEvent(REQUEST_CALL_EVENT));
        document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });
        window.setTimeout(() => document.getElementById("fullName")?.focus({ preventScroll: true }), 500);
      }}
    >
      Request a call using the form
    </Button>
  );
}
