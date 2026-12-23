import { Check, Code2, FileText, MapPin, Search, Sparkles, Telescope, UserCheck, X } from "lucide-react";
import { Aurora } from "@/components/ui/Aurora";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AssessmentForm } from "@/components/forms/AssessmentForm";
import { CTASection } from "@/components/sections/CTASection";
import { FAQList } from "@/components/sections/FAQ";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow, SectionHeading } from "@/components/ui/Typography";
import { PRIMARY_CTA, ROUTES } from "@/content/navigation";
import { assessmentFaqs } from "@/content/faqs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Free Visibility Assessment for SEO & AI Search",
  description:
    "Request a free visibility assessment from OPERZAA. We manually review your technical SEO, content, local presence, AI search visibility and competitors.",
  path: ROUTES.assessment,
});

const areas = [
  { icon: Code2, title: "Technical SEO", text: "Crawlability, indexing, site speed, mobile experience and structured data." },
  { icon: Search, title: "Search visibility", text: "How visible you are for the searches that matter to your business." },
  { icon: FileText, title: "Website content", text: "Whether your pages clearly answer buyer questions and explain what you offer." },
  { icon: MapPin, title: "Local search presence", text: "Google Business Profile, local listings and map visibility, where relevant." },
  { icon: Sparkles, title: "AI search visibility", text: "How AI assistants currently describe your business, if they mention it at all." },
  { icon: Telescope, title: "Competitor positioning", text: "Where competitors are more visible than you, and why." },
];

const steps = [
  { title: "Submit your details", text: "Takes about a minute. No logins or system access required." },
  { title: "We review your website", text: "A member of our team examines your site and search presence across the six areas." },
  { title: "We share what we find", text: "We email you the most important opportunities and offer to walk you through them on a call." },
];

const isList = ["A review by a real person, focused on your business", "Practical opportunities, prioritized", "Free, with no obligation"];
const isntList = ["An instant automated score", "A guarantee of rankings or AI mentions", "A disguised sales pitch"];

export default function AssessmentPage() {
  return (
    <>
      {/* Hero with form above the fold */}
      <section className="relative isolate overflow-hidden bg-navy-950 pb-20 pt-10 lg:pb-28 lg:pt-14">
        <Aurora />
        <Container>
          <Breadcrumbs items={[{ name: "Free visibility assessment", path: ROUTES.assessment }]} className="mb-10 lg:mb-14" />
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="animate-fade-up lg:col-span-6 lg:pt-4">
              <Eyebrow tone="dark" className="mb-6">
                Free visibility assessment
              </Eyebrow>
              <h1 className="text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem]">
                How visible is your business on Google and in AI search?
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
                Get a free, expert review of the opportunities to improve your visibility, from technical SEO to how AI
                assistants describe your business.
              </p>
              <ul className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {areas.map((a) => (
                  <li key={a.title} className="flex items-center gap-3 text-[15px] text-slate-200">
                    <span className="flex size-8 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-accent-300">
                      <a.icon className="size-4" aria-hidden="true" />
                    </span>
                    {a.title}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-5 text-sm leading-relaxed text-slate-300">
                <UserCheck className="mt-0.5 size-5 shrink-0 text-accent-300" aria-hidden="true" />
                <p>
                  Every assessment is reviewed by our team. We don&apos;t send generic, auto-generated reports, and we&apos;ll never
                  claim to have checked something we haven&apos;t.
                </p>
              </div>
            </div>

            <div id="request" className="animate-fade-up [animation-delay:150ms] lg:col-span-6">
              <div className="rounded-2xl bg-white p-6 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.55)] sm:p-9">
                <h2 className="text-2xl font-bold tracking-tight">Request your free assessment</h2>
                <p className="mt-2 text-[15px] text-slate-600">Tell us about your business and we&apos;ll take it from there.</p>
                <div className="mt-7">
                  <AssessmentForm />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* What we review */}
      <Section aria-labelledby="areas-heading">
        <SectionHeading
          id="areas-heading"
          eyebrow="What we review"
          title="Six areas that shape your visibility"
          lead="Together, these determine how easily customers, search engines and AI systems can find and understand your business."
        />
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a, i) => (
            <div
              key={a.title}
              data-reveal
              style={{ "--reveal-delay": `${(i % 3) * 70}ms` } as React.CSSProperties}
              className="rounded-xl border border-sand-200 p-7"
            >
              <span className="flex size-10 items-center justify-center rounded-lg bg-accent-50 text-accent-700">
                <a.icon className="size-5" aria-hidden="true" strokeWidth={1.85} />
              </span>
              <h3 className="mt-5 text-lg font-bold">{a.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{a.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section tone="sand" aria-labelledby="how-heading">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="how-heading" eyebrow="How it works" title="Simple, honest and genuinely useful" />
            <ol className="mt-10 space-y-6">
              {steps.map((s, i) => (
                <li key={s.title} data-reveal className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-navy-950 font-mono text-sm text-white">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block text-lg font-bold text-navy-950">{s.title}</span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-slate-600">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div data-reveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-2xl border border-sand-200 bg-white p-7">
              <h3 className="text-lg font-bold">What this is</h3>
              <ul className="mt-5 space-y-3">
                {isList.map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] text-slate-700">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent-600" aria-hidden="true" strokeWidth={3} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-sand-200 bg-white p-7">
              <h3 className="text-lg font-bold">What this isn&apos;t</h3>
              <ul className="mt-5 space-y-3">
                {isntList.map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] text-slate-700">
                    <X className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden="true" strokeWidth={3} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section aria-labelledby="faq-heading">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-heading" eyebrow="FAQ" title="About the assessment" />
          </div>
          <div className="lg:col-span-8">
            <FAQList items={assessmentFaqs} withSchema />
          </div>
        </div>
      </Section>

      <CTASection
        eyebrow="Prefer to talk first?"
        title="Book a discovery call instead"
        body="If you'd rather discuss your goals directly, book a call and we'll review your visibility together."
        primary={PRIMARY_CTA}
        secondary={{ label: "Back to the assessment form", href: "#request" }}
        background="sand"
      />
    </>
  );
}
