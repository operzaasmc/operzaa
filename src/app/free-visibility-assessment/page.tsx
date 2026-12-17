import Link from "next/link";
import { Wrench, Search, FileText, MapPin, Sparkles, Swords, UserCheck, ShieldCheck, Mail } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { LeadForm } from "@/components/LeadForm";
import { Breadcrumbs, SectionHeading, FaqList } from "@/components/ui";
import { assessmentFields } from "@/content/forms";
import { assessmentAreas } from "@/lib/assessment";

export const metadata = buildMetadata({
  title: "Free Website Visibility Assessment",
  description:
    "Request a free visibility assessment. We review your technical SEO, search visibility, content, local presence, AI search visibility and competitors.",
  path: "/free-visibility-assessment/",
});

const icons = { technical: Wrench, visibility: Search, content: FileText, local: MapPin, ai: Sparkles, competitors: Swords } as const;

const faqs = [
  { q: "Is the assessment really free?", a: "Yes. There's no cost and no obligation. It's how we show you the kind of thinking you would get from working with us." },
  { q: "Is this an automated report?", a: "No. A member of our team reviews your website and visibility. That takes a little longer than an instant tool, but the findings are specific to your business and prioritised by commercial impact." },
  { q: "What will I receive?", a: "A summary of the most important opportunities we find across the six areas above, with our view on what to prioritise. If useful, we can walk you through it on a short call." },
  { q: "Do I need to give you access to my website or analytics?", a: "No. The initial assessment uses publicly available information. If you later want a deeper audit, we may ask for read-only access to Google Search Console and Google Analytics." },
];

export default function AssessmentPage() {
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-ink text-white">
        <div className="grid-backdrop pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black_15%,transparent_65%)]" aria-hidden />
        <div className="container-x relative grid grid-cols-[minmax(0,1fr)] gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          <div className="animate-rise">
            <Breadcrumbs items={[{ name: "Free visibility assessment", path: "/free-visibility-assessment/" }]} dark />
            <p className="eyebrow mt-10">Free website visibility assessment</p>
            <h1 className="t-1 mt-4">
              How visible is your business in Google <span className="serif-accent text-signal">and AI search?</span>
            </h1>
            <p className="lede mt-6">
              Our team will review your website and online presence and show you where the biggest opportunities are, from technical issues to how AI assistants describe your business.
            </p>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                { icon: UserCheck, t: "Reviewed by a specialist", d: "Not an automated score." },
                { icon: ShieldCheck, t: "No cost, no obligation", d: "Useful whether or not you hire us." },
                { icon: Mail, t: "Findings by email", d: "Clear, prioritised and jargon-free." },
                { icon: Sparkles, t: "Includes AI visibility", d: "ChatGPT, Perplexity, Gemini and Google AI." },
              ].map((b) => (
                <li key={b.t} className="flex gap-3">
                  <b.icon className="mt-0.5 size-5 shrink-0 text-signal" aria-hidden />
                  <span>
                    <span className="block font-semibold">{b.t}</span>
                    <span className="block text-[14.5px] text-mist">{b.d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div id="request" className="scroll-mt-28 animate-rise rounded-[var(--radius-card)] bg-white p-6 text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] [animation-delay:120ms] sm:p-9">
            <h2 className="text-[24px] tracking-tight">Request your assessment</h2>
            <p className="mt-2 mb-7 text-[15px] text-slate-ink">Takes under a minute. We&apos;ll confirm by email when we receive it.</p>
            <LeadForm
              kind="assessment"
              fields={assessmentFields}
              submitLabel="Request My Free Visibility Assessment"
              footnote={
                <>
                  We&apos;ll only use your details for this assessment and related follow-up.{" "}
                  <Link href="/privacy/" className="underline">
                    Privacy
                  </Link>
                </>
              }
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we review"
            title="Six areas that shape how buyers find you."
            lede="The assessment looks for potential opportunities in each of these areas. We highlight what matters most for your goals rather than listing every minor issue."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {assessmentAreas.map((a, i) => {
              const Icon = icons[a.key];
              return (
                <div key={a.key} className="card p-7" data-reveal>
                  <div className="flex items-center justify-between">
                    <Icon className="size-6 text-signal-ink" aria-hidden />
                    <span className="font-mono text-[12px] text-mist">0{i + 1}</span>
                  </div>
                  <h3 className="t-3 mt-6">{a.title}</h3>
                  <p className="mt-3 text-[15.5px] text-slate-ink">{a.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section bg-paper">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.7fr]">
          <SectionHeading eyebrow="FAQ" title="About the assessment." />
          <FaqList faqs={faqs} />
        </div>
      </section>

      <section className="section-tight">
        <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="t-3 max-w-xl">Ready when you are. It takes less than a minute to request.</h2>
          <a href="#request" className="btn btn-primary">
            Request My Free Visibility Assessment
          </a>
        </div>
      </section>
    </>
  );
}
