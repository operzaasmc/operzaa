"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ROUTES } from "@/content/navigation";
import { sendViaFormSubmit } from "@/lib/formsubmit";
import type { LeadType } from "@/lib/leads";
import { markLead } from "@/lib/thank-you";
import type { Errors } from "@/lib/validation";

export type SubmitStatus = "idle" | "submitting" | "error";

/** How long a send may take before the form tells the visitor it is still working. */
const SLOW_AFTER_MS = 6000;

/**
 * Shared submit logic for lead forms: client validation, focus management,
 * JSON POST, delivery, server-side validation errors and network failures.
 * A delivered lead moves the visitor on to /thank-you/.
 */
export function useLeadSubmit<T extends Record<string, unknown>>({
  type,
  validate,
  fieldOrder,
  statusId,
}: {
  /** Which form this is: also the API route and the thank-you message. */
  type: LeadType;
  validate: (values: T) => Errors;
  /** DOM ids in visual order, used to focus the first invalid field. */
  fieldOrder: (errors: Errors) => string[];
  /** Id of the form's status message, focused when sending fails for a reason other than a field error. */
  statusId: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const [slow, setSlow] = useState(false);
  const startedAt = useRef<number>(Date.now());

  useEffect(() => {
    if (status !== "submitting") return;
    const timer = setTimeout(() => setSlow(true), SLOW_AFTER_MS);
    return () => {
      clearTimeout(timer);
      setSlow(false);
    };
  }, [status]);

  const focusFirst = useCallback(
    (errs: Errors) => {
      const first = fieldOrder(errs)[0];
      if (first) document.getElementById(first)?.focus();
    },
    [fieldOrder],
  );

  // The submit button is disabled while sending, which drops keyboard focus; and the
  // status message sits above the fields, often off-screen. After a failed send, bring
  // it into view. Done in an effect so it runs once React has rendered the message.
  const statusFocusPending = useRef(false);
  const focusStatus = useCallback(() => {
    statusFocusPending.current = true;
  }, []);
  useEffect(() => {
    if (!statusFocusPending.current || status !== "error") return;
    statusFocusPending.current = false;
    const el = document.getElementById(statusId);
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [status, message, statusId]);

  const submit = useCallback(
    async (values: T, honeypot: string) => {
      const clientErrors = validate(values);
      setErrors(clientErrors);
      if (Object.keys(clientErrors).length > 0) {
        setStatus("idle");
        setMessage("Please correct the highlighted fields.");
        requestAnimationFrame(() => focusFirst(clientErrors));
        return;
      }

      setStatus("submitting");
      setMessage("");
      try {
        const res = await fetch(`/api/${type}/`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...values, companyFax: honeypot, startedAt: startedAt.current }),
        });
        const json = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          errors?: Errors;
          message?: string;
          relay?: Record<string, string>;
        };
        if (res.ok && json.ok) {
          // The server hands the lead back when FormSubmit should email it.
          if (!json.relay || (await sendViaFormSubmit(json.relay))) {
            markLead(type);
            router.push(`${ROUTES.thankYou}/?form=${type}`);
            return; // stay in "submitting" until the next page appears
          }
          setStatus("error");
          setMessage("We couldn't send your details just now. Please try again in a few minutes.");
          focusStatus();
          return;
        }
        setStatus("error");
        setMessage(json.message || "Something went wrong. Please try again.");
        if (json.errors && Object.keys(json.errors).length > 0) {
          setErrors(json.errors);
          requestAnimationFrame(() => focusFirst(json.errors!));
        } else {
          focusStatus();
        }
      } catch {
        setStatus("error");
        setMessage("We couldn't reach our server. Please check your connection and try again.");
        focusStatus();
      }
    },
    [type, validate, focusFirst, focusStatus, router],
  );

  /** Re-checks only fields that already show an error, so messages clear as the user fixes them. */
  const revalidate = useCallback(
    (values: T) => {
      setErrors((prev) => {
        const keys = Object.keys(prev);
        if (keys.length === 0) return prev;
        const fresh = validate(values);
        const next: Errors = {};
        for (const k of keys) if (fresh[k]) next[k] = fresh[k];
        return Object.keys(next).length === keys.length && keys.every((k) => next[k] === prev[k]) ? prev : next;
      });
    },
    [validate],
  );

  return { status, slow, errors, message, submit, revalidate };
}
