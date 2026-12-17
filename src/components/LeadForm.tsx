"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, Loader2 } from "lucide-react";
import { submitLead, markLead, type LeadKind } from "@/lib/leads";
import { assessmentProvider, type AssessmentRequest } from "@/lib/assessment";
import { site } from "@/content/site";

export type Field = {
  name: string;
  label: string;
  type: "text" | "email" | "url" | "tel" | "select" | "textarea" | "checkboxes";
  required?: boolean;
  options?: string[];
  autoComplete?: string;
  placeholder?: string;
  /** Takes half the row on wider screens. */
  half?: boolean;
  hint?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const URL_RE = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i;
const TEL_RE = /^[0-9 +()\-.]{7,20}$/;

function validate(field: Field, value: string): string | null {
  const v = value.trim();
  if (field.required && !v) {
    return field.type === "checkboxes" ? "Choose at least one option." : field.type === "select" ? "Please choose an option." : "This field is required.";
  }
  if (!v) return null;
  if (field.type === "email" && !EMAIL_RE.test(v)) return "Enter a valid email address, like name@company.com.";
  if (field.type === "url" && !URL_RE.test(v)) return "Enter a valid website address, like yourcompany.com.";
  if (field.type === "tel" && !TEL_RE.test(v)) return "Enter a valid phone number, including the country code.";
  if (v.length > 4000) return "Please shorten this to under 4,000 characters.";
  return null;
}

export function LeadForm({
  kind,
  fields,
  submitLabel,
  footnote,
  compact = false,
  onSuccess,
}: {
  kind: LeadKind;
  fields: Field[];
  submitLabel: string;
  footnote?: React.ReactNode;
  compact?: boolean;
  onSuccess?: () => void;
}) {
  const router = useRouter();
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [interest, setInterest] = useState("");

  // Service-specific enquiry paths: /contact/?service=<division> or ?plan=<package>
  // pre-select the matching option and record the context with the lead.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const service = q.get("service");
    const plan = q.get("plan");
    const parts: string[] = [];
    if (service) parts.push(`Service page: ${service}`);
    if (plan) parts.push(`Pricing: ${plan}`);
    setInterest(parts.join(" · "));
    const map: Record<string, string> = {
      "growth-marketing": "SEO & AI Search Optimization",
      "seo-ai-search-optimization": "SEO & AI Search Optimization",
      "sales-revenue-operations": "Sales & revenue operations",
      "customer-experience-operations": "Customer experience & operations",
      "ai-automation": "AI & automation",
    };
    const label = service ? map[service] : plan ? "SEO & AI Search Optimization" : undefined;
    if (label && formRef.current) {
      const box = formRef.current.querySelector<HTMLInputElement>(`input[type="checkbox"][value="${label}"]`);
      if (box) box.checked = true;
    }
  }, []);

  const readValues = (form: HTMLFormElement) => {
    const fd = new FormData(form);
    const values: Record<string, string> = {};
    for (const f of fields) {
      values[f.name] = f.type === "checkboxes" ? fd.getAll(f.name).join(", ") : String(fd.get(f.name) ?? "");
    }
    return { values, honey: String(fd.get("_honey") ?? "") };
  };

  const onBlur = (f: Field, value: string) => {
    if (!errors[f.name] && !value) return;
    const e = validate(f, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (e) next[f.name] = e;
      else delete next[f.name];
      return next;
    });
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const { values, honey } = readValues(form);
    if (interest) values.interest = interest;
    const nextErrors: Record<string, string> = {};
    for (const f of fields) {
      const err = validate(f, values[f.name]);
      if (err) nextErrors[f.name] = err;
    }
    setErrors(nextErrors);
    const firstBad = fields.find((f) => nextErrors[f.name]);
    if (firstBad) {
      const el = form.querySelector<HTMLElement>(`[name="${firstBad.name}"]`);
      el?.focus();
      return;
    }
    if (honey) return; // bot

    setStatus("sending");
    setServerError("");
    if (values.website && !/^https?:\/\//i.test(values.website)) values.website = `https://${values.website.trim()}`;
    const result =
      kind === "assessment" ? await assessmentProvider.request(values as AssessmentRequest) : await submitLead(kind, values);
    if (result.ok) {
      markLead(kind);
      onSuccess?.();
      router.push(`/thank-you/?form=${kind}`);
    } else {
      setStatus("error");
      setServerError(result.error);
    }
  };

  const id = (name: string) => `${uid}-${name}`;

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-5" aria-busy={status === "sending"}>
      {/* Honeypot: hidden from people, often filled by bots. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={id("_honey")}>Leave this empty</label>
        <input id={id("_honey")} name="_honey" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
        {fields.map((f) => {
          const err = errors[f.name];
          const describedBy = [f.hint ? id(f.name) + "-hint" : "", err ? id(f.name) + "-err" : ""].filter(Boolean).join(" ") || undefined;
          const full = !f.half || compact ? "sm:col-span-2" : "";
          if (f.type === "checkboxes") {
            return (
              <fieldset key={f.name} className={full} aria-describedby={describedBy}>
                <legend className="field-label">
                  {f.label} {!f.required && <span className="opt">(optional)</span>}
                </legend>
                <div className="mt-1 grid gap-2 sm:grid-cols-2">
                  {f.options?.map((o) => (
                    <label key={o} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-[var(--radius-btn)] border border-[#cfd3db] bg-white px-3.5 text-[15px] transition-colors hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-paper">
                      <input
                        type="checkbox"
                        name={f.name}
                        value={o}
                        className="size-4 accent-[#0a1020]"
                        onChange={() => errors[f.name] && setErrors(({ [f.name]: _, ...rest }) => rest)}
                      />
                      {o}
                    </label>
                  ))}
                </div>
                {err && (
                  <p id={id(f.name) + "-err"} className="field-error" role="alert">
                    {err}
                  </p>
                )}
              </fieldset>
            );
          }
          const common = {
            id: id(f.name),
            name: f.name,
            "aria-invalid": err ? (true as const) : undefined,
            "aria-describedby": describedBy,
            "aria-required": f.required || undefined,
            className: "field-input",
            onBlur: (ev: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => onBlur(f, ev.currentTarget.value),
          };
          return (
            <div key={f.name} className={full}>
              <label htmlFor={id(f.name)} className="field-label">
                {f.label} {!f.required && <span className="opt">(optional)</span>}
              </label>
              {f.type === "select" ? (
                <select {...common} defaultValue="">
                  <option value="" disabled>
                    {f.placeholder ?? "Select…"}
                  </option>
                  {f.options?.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : f.type === "textarea" ? (
                <textarea {...common} placeholder={f.placeholder} rows={5} />
              ) : (
                <input
                  {...common}
                  type={f.type === "url" ? "text" : f.type}
                  inputMode={f.type === "url" ? "url" : f.type === "tel" ? "tel" : f.type === "email" ? "email" : undefined}
                  autoComplete={f.autoComplete}
                  placeholder={f.placeholder}
                />
              )}
              {f.hint && !err && (
                <p id={id(f.name) + "-hint"} className="mt-1.5 text-[13px] text-mist">
                  {f.hint}
                </p>
              )}
              {err && (
                <p id={id(f.name) + "-err"} className="field-error" role="alert">
                  {err}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {status === "error" && (
        <div role="alert" className="flex gap-3 rounded-[var(--radius-btn)] border border-danger/30 bg-[#fdf0f0] p-4 text-[14.5px] text-[#7a1a1f]">
          <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden />
          <p>
            <strong>Your message wasn&apos;t sent.</strong> {serverError} Please try again, or email us directly at{" "}
            <a className="font-semibold underline" href={`mailto:${site.contact.email}`}>
              {site.contact.email}
            </a>
            .
          </p>
        </div>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === "sending"}>
          {status === "sending" ? (
            <>
              <Loader2 className="animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              {submitLabel} <ArrowRight className="arrow" aria-hidden />
            </>
          )}
        </button>
        {footnote && <p className="text-[13px] leading-snug text-mist sm:max-w-xs">{footnote}</p>}
      </div>
    </form>
  );
}
