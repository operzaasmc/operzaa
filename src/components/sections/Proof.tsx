import { FileBarChart, Quote } from "lucide-react";
import { Placeholder } from "@/components/ui/Placeholder";
import { cn } from "@/lib/utils";

/**
 * ─────────────────────────────────────────────────────────────
 * PROOF COMPONENTS — case studies and testimonials
 * ─────────────────────────────────────────────────────────────
 * OPERZAA has not yet supplied verified client results. These components
 * accept real data, and render clearly labeled placeholders until then.
 * Only publish results and quotes with written client permission.
 */

export type CaseStudy = {
  client: string;
  industry: string;
  challenge: string;
  approach: string;
  outcome: string;
  href?: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

/** Add verified case studies here when available. */
export const caseStudies: CaseStudy[] = [];

/** Add verified, permissioned testimonials here when available. */
export const testimonials: Testimonial[] = [];

const caseStudySlots = [
  { industry: "SEO & AI Search Optimization", label: "Case study slot 01" },
  { industry: "Sales & Revenue Operations", label: "Case study slot 02" },
  { industry: "AI & Automation", label: "Case study slot 03" },
];

export function CaseStudyGrid({ items = caseStudies }: { items?: CaseStudy[] }) {
  if (items.length > 0) {
    return (
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {items.map((cs, i) => (
          <article
            key={cs.client}
            data-reveal
            style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
            className="flex h-full flex-col rounded-xl border border-sand-200 bg-white p-7"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-700">{cs.industry}</p>
            <h3 className="mt-3 text-xl font-bold">{cs.client}</h3>
            <dl className="mt-5 space-y-4 text-[15px]">
              <div>
                <dt className="font-semibold text-navy-950">Challenge</dt>
                <dd className="mt-1 text-slate-600">{cs.challenge}</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy-950">What we did</dt>
                <dd className="mt-1 text-slate-600">{cs.approach}</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy-950">Outcome</dt>
                <dd className="mt-1 text-slate-600">{cs.outcome}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      {caseStudySlots.map((slot, i) => (
        <article
          key={slot.label}
          data-reveal
          style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
          className="flex h-full flex-col rounded-xl border border-dashed border-sand-300 bg-white/60 p-7"
        >
          <div className="flex items-center justify-between">
            <span className="flex size-10 items-center justify-center rounded-lg bg-sand-100 text-slate-500">
              <FileBarChart className="size-5" aria-hidden="true" strokeWidth={1.75} />
            </span>
            <span className="rounded border border-dashed border-amber-400/70 bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-700">
              Placeholder
            </span>
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">{slot.industry}</p>
          <h3 className="mt-2 text-lg font-bold text-slate-500">{slot.label}: to be published</h3>
          <dl className="mt-5 space-y-3 text-sm">
            {["Challenge", "What we did", "Verified outcome"].map((label) => (
              <div key={label}>
                <dt className="font-semibold text-slate-500">{label}</dt>
                <dd aria-hidden="true" className="mt-2 space-y-1.5">
                  <span className="block h-2 w-full rounded-full bg-sand-200" />
                  <span className="block h-2 w-3/4 rounded-full bg-sand-200" />
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-auto pt-6 text-[13px] text-slate-500">Published only with client approval and verified data.</p>
        </article>
      ))}
    </div>
  );
}

export function Testimonials({ items = testimonials, className }: { items?: Testimonial[]; className?: string }) {
  if (items.length === 0) {
    return (
      <Placeholder label="Testimonial placeholder" className={cn("p-6", className)}>
        <span className="block max-w-3xl">
          Client testimonials will appear here once clients have given written permission to be quoted. We don&apos;t publish
          invented or paraphrased endorsements.
        </span>
      </Placeholder>
    );
  }
  return (
    <div className={cn("grid gap-5 md:grid-cols-2", className)}>
      {items.map((t) => (
        <figure key={t.name} data-reveal className="rounded-xl border border-sand-200 bg-white p-7">
          <Quote className="size-6 text-accent-500" aria-hidden="true" />
          <blockquote className="mt-4 text-lg leading-relaxed text-navy-950">&ldquo;{t.quote}&rdquo;</blockquote>
          <figcaption className="mt-5 text-sm">
            <span className="font-semibold text-navy-950">{t.name}</span>
            <span className="text-slate-500">
              {" "}
              · {t.role}, {t.company}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
