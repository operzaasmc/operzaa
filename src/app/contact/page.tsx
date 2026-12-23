import Link from "next/link";
import { ArrowRight, Clock, Globe2, Mail, MapPin, Phone, ScanSearch } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { RequestCallPanel } from "@/components/forms/RequestCallPanel";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ROUTES } from "@/content/navigation";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Us — Book a Discovery Call",
  description:
    "Talk to OPERZAA about search and AI visibility, marketing, sales operations, customer experience or automation. Send an enquiry or book a discovery call.",
  path: ROUTES.contact,
});

const nextSteps = [
  { title: "We review your enquiry", text: "We read your goals and look at your website before we reply." },
  { title: "We get in touch", text: "We reply by email to arrange a call or ask any clarifying questions." },
  { title: "We recommend a starting point", text: "If there's a fit, you'll get a clear, practical recommendation. No obligation." },
];

export default function ContactPage() {
  const { contact } = siteConfig;

  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Contact", path: ROUTES.contact }]}
        eyebrow="Contact"
        title="Talk to OPERZAA about your growth plans"
        lead="Tell us about your business and what you want to achieve. Send an enquiry below, or book a discovery call with our team."
        actions={
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-[15px]">
            <a href="#enquiry" className="inline-flex items-center gap-2 font-semibold text-white hover:text-accent-300">
              Send an enquiry <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href="#book-a-call" className="inline-flex items-center gap-2 font-semibold text-white hover:text-accent-300">
              Book a discovery call <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <Link href={ROUTES.assessment} className="inline-flex items-center gap-2 font-semibold text-white hover:text-accent-300">
              Free visibility assessment <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        }
      />

      <section id="enquiry" aria-labelledby="enquiry-heading" className="relative bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7 xl:col-span-8">
              <div className="rounded-2xl border border-sand-200 bg-white p-6 shadow-[0_24px_60px_-40px_rgb(6_20_41/0.35)] sm:p-10">
                <h2 id="enquiry-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Send us an enquiry
                </h2>
                <p className="mt-2 text-[15px] text-slate-600">
                  The more context you share, the more useful our first conversation will be.
                </p>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-5 xl:col-span-4">
              <div className="rounded-2xl bg-navy-950 p-7 text-slate-300">
                <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-300">What happens next</h2>
                <ol className="mt-6 space-y-6">
                  {nextSteps.map((s, i) => (
                    <li key={s.title} className="flex gap-4">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-white/15 font-mono text-xs text-white">
                        {i + 1}
                      </span>
                      <span>
                        <span className="block font-semibold text-white">{s.title}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-slate-400">{s.text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-sand-200 p-7">
                <h2 className="text-lg font-bold">Contact details</h2>
                <ul className="mt-5 space-y-4 text-[15px]">
                  <li className="flex gap-3">
                    <Mail className="mt-0.5 size-5 shrink-0 text-accent-600" aria-hidden="true" />
                    <a href={`mailto:${contact.email}`} className="font-medium text-navy-950 hover:text-accent-700">
                      {contact.email}
                    </a>
                  </li>
                  {contact.phone && (
                    <li className="flex gap-3">
                      <Phone className="mt-0.5 size-5 shrink-0 text-accent-600" aria-hidden="true" />
                      <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="font-medium text-navy-950 hover:text-accent-700">
                        {contact.phone}
                      </a>
                    </li>
                  )}
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 size-5 shrink-0 text-accent-600" aria-hidden="true" />
                    <span className="text-slate-700">{contact.address || `Based in ${siteConfig.baseCountry}`}</span>
                  </li>
                  {contact.hours && (
                    <li className="flex gap-3">
                      <Clock className="mt-0.5 size-5 shrink-0 text-accent-600" aria-hidden="true" />
                      <span className="text-slate-700">{contact.hours}</span>
                    </li>
                  )}
                  <li className="flex gap-3">
                    <Globe2 className="mt-0.5 size-5 shrink-0 text-accent-600" aria-hidden="true" />
                    <span className="text-slate-700">Serving clients in the UK, US, Canada, Australia and beyond</span>
                  </li>
                </ul>
              </div>

              <Link
                href={ROUTES.assessment}
                className="group flex items-start gap-4 rounded-2xl border border-accent-200 bg-accent-50/60 p-6 transition-colors hover:border-accent-400"
              >
                <ScanSearch className="mt-0.5 size-6 shrink-0 text-accent-700" aria-hidden="true" />
                <span>
                  <span className="block font-semibold text-navy-950">Not ready for a call?</span>
                  <span className="mt-1 block text-sm leading-relaxed text-slate-600">
                    Request a free visibility assessment instead.
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-700">
                    Get the assessment <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </aside>
          </div>
        </Container>
      </section>

      <Section id="book-a-call" tone="sand" aria-label="Book a discovery call">
        <RequestCallPanel />
      </Section>
    </>
  );
}
