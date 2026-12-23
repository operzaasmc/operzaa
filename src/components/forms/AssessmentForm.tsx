"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AlertCircle, Loader2 } from "lucide-react";
import { Checkbox, Field, Honeypot, Select, SendingNotice, TextArea, TextInput } from "./Fields";
import { useLeadSubmit } from "./useLeadSubmit";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/content/navigation";
import { countryOptions, industryOptions, objectiveOptions, validateAssessment, type Errors } from "@/lib/validation";

type Values = {
  website: string;
  businessName: string;
  industry: string;
  country: string;
  email: string;
  objective: string;
  notes: string;
  consent: boolean;
};

const initialValues: Values = {
  website: "",
  businessName: "",
  industry: "",
  country: "",
  email: "",
  objective: "",
  notes: "",
  consent: false,
};

const ORDER = ["website", "businessName", "industry", "country", "email", "objective", "consent"];
const validate = (v: Values) => validateAssessment(v).errors;
const fieldOrder = (errs: Errors) => ORDER.filter((k) => errs[k]);

export function AssessmentForm() {
  const [values, setValues] = useState<Values>(initialValues);
  const [honeypot, setHoneypot] = useState("");
  const { status, slow, errors, message, submit, revalidate } = useLeadSubmit<Values>({
    type: "assessment",
    validate,
    fieldOrder,
    statusId: "assessment-form-status",
  });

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
      className="relative space-y-5"
    >
      <Honeypot value={honeypot} onChange={setHoneypot} />

      {(errorCount > 0 || status === "error") && message && (
        <div
          id="assessment-form-status"
          role="alert"
          tabIndex={-1}
          className="flex scroll-mt-24 gap-3 rounded-lg outline-none border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">{message}</p>
            {status === "error" && errorCount === 0 && (
              <p className="mt-1">
                Your details are still here, so you can try again, or email us at{" "}
                <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold underline">
                  {siteConfig.contact.email}
                </a>
                .
              </p>
            )}
          </div>
        </div>
      )}

      <Field id="website" label="Website URL" required error={errors.website}>
        <TextInput
          id="website"
          inputMode="url"
          autoComplete="url"
          placeholder="yourcompany.com"
          value={values.website}
          onChange={(e) => set("website", e.target.value)}
          error={errors.website}
          required
        />
      </Field>
      <Field id="businessName" label="Business name" required error={errors.businessName}>
        <TextInput
          id="businessName"
          autoComplete="organization"
          value={values.businessName}
          onChange={(e) => set("businessName", e.target.value)}
          error={errors.businessName}
          required
        />
      </Field>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="industry" label="Industry" required error={errors.industry}>
          <Select
            id="industry"
            options={industryOptions}
            value={values.industry}
            onChange={(e) => set("industry", e.target.value)}
            error={errors.industry}
            placeholder="Select industry"
            required
          />
        </Field>
        <Field id="country" label="Country" required error={errors.country}>
          <Select
            id="country"
            options={countryOptions}
            value={values.country}
            onChange={(e) => set("country", e.target.value)}
            error={errors.country}
            placeholder="Select country"
            required
          />
        </Field>
      </div>
      <Field id="email" label="Business email" required error={errors.email}>
        <TextInput
          id="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={values.email}
          onChange={(e) => set("email", e.target.value)}
          error={errors.email}
          required
        />
      </Field>
      <Field id="objective" label="Main growth objective" required error={errors.objective}>
        <Select
          id="objective"
          options={objectiveOptions}
          value={values.objective}
          onChange={(e) => set("objective", e.target.value)}
          error={errors.objective}
          placeholder="Select your main objective"
          required
        />
      </Field>
      <Field id="notes" label="Anything else we should know?">
        <TextArea
          id="notes"
          rows={3}
          className="min-h-24"
          value={values.notes}
          onChange={(e) => set("notes", e.target.value)}
          placeholder="Key competitors, target locations, recent changes…"
        />
      </Field>

      <div>
        <Checkbox id="consent" checked={values.consent} onChange={(c) => set("consent", c)} error={errors.consent}>
          I agree to OPERZAA using these details to prepare my assessment and contact me about it, as described in the{" "}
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

      <Button type="submit" size="lg" className="w-full" disabled={status === "submitting"} arrow={status !== "submitting"}>
        {status === "submitting" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending request…
          </>
        ) : (
          "Request My Free Visibility Assessment"
        )}
      </Button>
      <SendingNotice sending={status === "submitting"} slow={slow} label="Sending your request" />
      <p className="text-center text-[13px] text-slate-500">Free, with no obligation. Reviewed by our team, not an automated report.</p>
    </form>
  );
}
