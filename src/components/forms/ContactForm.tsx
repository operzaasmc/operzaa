"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import Link from "next/link";
import { Checkbox, CheckboxChips, Field, Honeypot, Select, TextArea, TextInput } from "./Fields";
import { useLeadSubmit } from "./useLeadSubmit";
import { REQUEST_CALL_EVENT } from "./RequestCallButton";
import { Button } from "@/components/ui/Button";
import { serviceOptions } from "@/content/services";
import { ROUTES } from "@/content/navigation";
import { siteConfig } from "@/config/site";
import { budgetOptions, industryOptions, packageOptions, validateContact, type Errors } from "@/lib/validation";
import { formatPrice, PACKAGE_LINE, pricingTiers } from "@/content/pricing";

type Values = {
  fullName: string;
  email: string;
  company: string;
  website: string;
  industry: string;
  services: string[];
  budget: string;
  message: string;
  wantsCall: boolean;
  package: string;
  consent: boolean;
};

const initialValues: Values = {
  fullName: "",
  email: "",
  company: "",
  website: "",
  industry: "",
  services: [],
  budget: "",
  message: "",
  wantsCall: false,
  package: "",
  consent: false,
};

const packageNames: Record<string, string> = {
  ...Object.fromEntries(pricingTiers.map((t) => [t.id, `the ${PACKAGE_LINE} ${t.name} package (${formatPrice(t.price)}/month)`])),
  custom: `a custom ${PACKAGE_LINE} package`,
};

const ORDER = ["fullName", "email", "company", "website", "industry", "services", "budget", "message", "consent"];

const validate = (v: Values) => validateContact(v).errors;
const fieldOrder = (errs: Errors) =>
  ORDER.filter((k) => errs[k]).map((k) => (k === "services" ? `services-${serviceOptions[0].value}` : k));

export function ContactForm() {
  const [values, setValues] = useState<Values>(initialValues);
  const [honeypot, setHoneypot] = useState("");
  const { status, errors, message, submit, revalidate } = useLeadSubmit<Values>({
    type: "contact",
    validate,
    fieldOrder,
    statusId: "contact-form-status",
  });

  // Pre-fill from service-specific links, e.g. /contact?service=seo-ai-search&package=momentum&call=1
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const service = params.get("service");
    const pkg = params.get("package");
    const call = params.get("call") === "1";
    setValues((v) => ({
      ...v,
      services: service && serviceOptions.some((s) => s.value === service) ? [service] : v.services,
      package: pkg && (packageOptions as readonly string[]).includes(pkg) ? pkg : v.package,
      message: pkg && packageNames[pkg] && !v.message ? `I'm interested in ${packageNames[pkg]}. ` : v.message,
      wantsCall: call || v.wantsCall,
    }));

    const onRequestCall = () => setValues((v) => ({ ...v, wantsCall: true }));
    window.addEventListener(REQUEST_CALL_EVENT, onRequestCall);
    return () => window.removeEventListener(REQUEST_CALL_EVENT, onRequestCall);
  }, []);

  const set = useCallback(<K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  }, []);

  useEffect(() => {
    revalidate(values);
  }, [values, revalidate]);

  const errorCount = Object.keys(errors).length;

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit(values, honeypot);
      }}
      className="relative space-y-6"
      aria-describedby={message ? "contact-form-status" : undefined}
    >
      <Honeypot value={honeypot} onChange={setHoneypot} />

      {(errorCount > 0 || status === "error") && message && (
        <div
          id="contact-form-status"
          role="alert"
          tabIndex={-1}
          className="flex scroll-mt-24 gap-3 rounded-lg outline-none border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">{message}</p>
            {status === "error" && errorCount === 0 && (
              <p className="mt-1">
                Your details are still here, so you can try again.
                {siteConfig.contact.email && (
                  <>
                    {" "}
                    You can also email us at{" "}
                    <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold underline">
                      {siteConfig.contact.email}
                    </a>
                    .
                  </>
                )}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="fullName" label="Full name" required error={errors.fullName}>
          <TextInput
            id="fullName"
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => set("fullName", e.target.value)}
            error={errors.fullName}
            required
          />
        </Field>
        <Field id="email" label="Business email" required error={errors.email}>
          <TextInput
            id="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            error={errors.email}
            placeholder="you@company.com"
            required
          />
        </Field>
        <Field id="company" label="Company name" required error={errors.company}>
          <TextInput
            id="company"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => set("company", e.target.value)}
            error={errors.company}
            required
          />
        </Field>
        <Field id="website" label="Website URL" error={errors.website}>
          <TextInput
            id="website"
            type="text"
            inputMode="url"
            autoComplete="url"
            value={values.website}
            onChange={(e) => set("website", e.target.value)}
            error={errors.website}
            placeholder="yourcompany.com"
          />
        </Field>
        <Field id="industry" label="Industry" required error={errors.industry}>
          <Select
            id="industry"
            options={industryOptions}
            value={values.industry}
            onChange={(e) => set("industry", e.target.value)}
            error={errors.industry}
            placeholder="Select your industry"
            required
          />
        </Field>
        <Field id="budget" label="Monthly marketing budget" required error={errors.budget}>
          <Select
            id="budget"
            options={budgetOptions}
            value={values.budget}
            onChange={(e) => set("budget", e.target.value)}
            error={errors.budget}
            placeholder="Select a range"
            required
          />
        </Field>
      </div>

      <CheckboxChips
        name="services"
        legend="Services required"
        options={serviceOptions}
        values={values.services}
        onChange={(v) => set("services", v)}
        error={errors.services}
        required
      />

      <Field id="message" label="Message" required error={errors.message} hint="Your goals, current challenges and any timelines.">
        <TextArea
          id="message"
          rows={5}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          error={errors.message}
          hint="Your goals, current challenges and any timelines."
          required
        />
      </Field>

      <div className="space-y-4 rounded-xl border border-sand-200 bg-sand-50 p-5">
        <Checkbox id="wantsCall" checked={values.wantsCall} onChange={(c) => set("wantsCall", c)}>
          I&apos;d like to book a discovery call.
        </Checkbox>
        <div>
          <Checkbox id="consent" checked={values.consent} onChange={(c) => set("consent", c)} error={errors.consent}>
            I agree to OPERZAA using these details to respond to my enquiry, as described in the{" "}
            <Link href={ROUTES.privacy} className="font-semibold text-accent-700 underline underline-offset-2" target="_blank">
              privacy policy
            </Link>
            . <span className="text-accent-700" aria-hidden="true">*</span>
          </Checkbox>
          {errors.consent && (
            <p id="consent-error" className="ml-8 mt-1.5 text-[13px] font-medium text-red-600" role="alert">
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" variant="navy" disabled={status === "submitting"} arrow={status !== "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            "Send enquiry"
          )}
        </Button>
        <p className="text-[13px] text-slate-500">
          <span className="text-accent-700">*</span> Required fields
        </p>
      </div>
      <p aria-live="polite" className="sr-only">
        {status === "submitting" ? "Sending your enquiry" : ""}
      </p>
    </form>
  );
}
