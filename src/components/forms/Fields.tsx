"use client";

import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const control =
  "block w-full rounded-lg border bg-white px-3.5 text-[15px] text-navy-950 shadow-[0_1px_1px_rgb(6_20_41/0.04)] transition-[border-color,box-shadow] placeholder:text-slate-400 focus:outline-none focus:ring-4";
const controlOk = "border-sand-300 hover:border-slate-400 focus:border-accent-500 focus:ring-accent-500/15";
const controlErr = "border-red-400 focus:border-red-500 focus:ring-red-500/15";

type FieldProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
};

export function Field({ id, label, required, hint, error, children, className }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between gap-3 text-sm font-semibold text-navy-950">
        <span>
          {label}
          {required ? (
            <span className="ml-0.5 text-accent-700" aria-hidden="true">
              *
            </span>
          ) : (
            <span className="ml-1.5 text-xs font-normal text-slate-400">(optional)</span>
          )}
        </span>
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-[13px] text-slate-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[13px] font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy(id: string, error?: string, hint?: string) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

export function TextInput({
  id,
  error,
  hint,
  className,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { id: string; error?: string; hint?: string }) {
  return (
    <input
      id={id}
      name={id}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy(id, error, hint)}
      className={cn(control, "h-11", error ? controlErr : controlOk, className)}
      {...rest}
    />
  );
}

export function TextArea({
  id,
  error,
  hint,
  className,
  ...rest
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { id: string; error?: string; hint?: string }) {
  return (
    <textarea
      id={id}
      name={id}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy(id, error, hint)}
      className={cn(control, "min-h-32 resize-y py-3 leading-relaxed", error ? controlErr : controlOk, className)}
      {...rest}
    />
  );
}

export function Select({
  id,
  error,
  hint,
  options,
  placeholder = "Select…",
  className,
  ...rest
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  id: string;
  error?: string;
  hint?: string;
  options: readonly string[];
  placeholder?: string;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(control, "h-11 appearance-none pr-10", error ? controlErr : controlOk, !rest.value && "text-slate-400", className)}
        {...rest}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="text-navy-950">
            {o}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
    </div>
  );
}

/** Styled checkbox with label. */
export function Checkbox({
  id,
  checked,
  onChange,
  children,
  error,
  className,
}: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: React.ReactNode;
  error?: string;
  className?: string;
}) {
  return (
    <label htmlFor={id} className={cn("group flex cursor-pointer items-start gap-3", className)}>
      <span className="relative mt-0.5 flex size-5 shrink-0">
        <input
          id={id}
          name={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            "peer size-5 cursor-pointer appearance-none rounded-[5px] border bg-white transition-colors checked:border-accent-600 checked:bg-accent-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500",
            error ? "border-red-400" : "border-sand-300 group-hover:border-slate-400",
          )}
        />
        <Check
          aria-hidden="true"
          strokeWidth={3}
          className="pointer-events-none absolute inset-0 m-auto size-3.5 text-white opacity-0 peer-checked:opacity-100"
        />
      </span>
      <span className="text-[15px] leading-snug text-slate-700">{children}</span>
    </label>
  );
}

/** Group of option "chips" acting as checkboxes. */
export function CheckboxChips({
  name,
  legend,
  options,
  values,
  onChange,
  error,
  required,
}: {
  name: string;
  legend: string;
  options: readonly { value: string; label: string }[];
  values: string[];
  onChange: (values: string[]) => void;
  error?: string;
  required?: boolean;
}) {
  const toggle = (v: string) => onChange(values.includes(v) ? values.filter((x) => x !== v) : [...values, v]);
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="mb-2 text-sm font-semibold text-navy-950">
        {legend}
        {required && (
          <span className="ml-0.5 text-accent-700" aria-hidden="true">
            *
          </span>
        )}
      </legend>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {options.map((o) => {
          const checked = values.includes(o.value);
          const id = `${name}-${o.value}`;
          return (
            <label
              key={o.value}
              htmlFor={id}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-3 text-sm transition-colors",
                checked
                  ? "border-accent-500 bg-accent-50 text-navy-950"
                  : error
                    ? "border-red-300 bg-white text-slate-700 hover:border-red-400"
                    : "border-sand-300 bg-white text-slate-700 hover:border-slate-400",
              )}
            >
              <input
                id={id}
                type="checkbox"
                name={name}
                value={o.value}
                checked={checked}
                onChange={() => toggle(o.value)}
                className="size-4 shrink-0 accent-accent-600"
              />
              <span className="font-medium">{o.label}</span>
            </label>
          );
        })}
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-[13px] font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}

/** Announces that a form is sending, and becomes visible once that takes a while. */
export function SendingNotice({ sending, slow, label }: { sending: boolean; slow: boolean; label: string }) {
  return (
    <p
      role="status"
      className={slow ? "rounded-lg border border-accent-200 bg-accent-50 p-4 text-sm leading-relaxed text-navy-950" : "sr-only"}
    >
      {slow ? "Still sending. This can take a minute or two, so please keep this page open." : sending ? label : ""}
    </p>
  );
}

/** Invisible honeypot field for basic spam protection. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor="companyFax">Company fax (leave blank)</label>
      <input
        id="companyFax"
        name="companyFax"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
