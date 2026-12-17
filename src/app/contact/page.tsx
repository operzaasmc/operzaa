import Link from "next/link";
import { Mail, Clock, Globe2, ArrowRight, Phone, MapPin } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { LeadForm } from "@/components/LeadForm";
import { BookingEmbed } from "@/components/BookingEmbed";
import { Breadcrumbs } from "@/components/ui";
import { contactFields } from "@/content/forms";
import { site, ctas } from "@/content/site";

export const metadata = buildMetadata({
  title: "Contact Us | Book a Discovery Call",
  description:
    "Talk to OPERZAA about SEO, AI search, revenue operations, customer experience or automation. Send an enquiry or book a discovery call.",
  path: "/contact/",
});

const steps = [
  { title: "We review your enquiry", body: "A specialist looks at your website and goals before we reply." },
  { title: "Discovery call", body: "A focused 30-minute conversation about where you are and where you want to be." },
  { title: "Recommendations & proposal", body: "If there's a fit, you get a clear scope, timeline and price. No pressure if not." },
];

export default function ContactPage() {
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-ink text-white">
        <div className="grid-backdrop pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black_15%,transparent_65%)]" aria-hidden />
        <div className="container-x relative pt-14 pb-40 md:pt-20">
          <Breadcrumbs items={[{ name: "Contact", path: "/contact/" }]} dark />
          <div className="mt-8 max-w-3xl animate-rise">
            <p className="eyebrow">Contact</p>
            <h1 className="t-1 mt-4">
              Let&apos;s build your next stage <span className="serif-accent text-signal">of growth.</span>
            </h1>
            <p className="lede mt-6 max-w-2xl">
              Tell us about your business and what you want to achieve. We&apos;ll reply within one business day with honest next steps.
            </p>
          </div>
        </div>
      </section>

      <section className="relative pb-20 md:pb-28">
        <div className="container-x -mt-28 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div id="enquiry" className="scroll-mt-28 rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-[0_30px_60px_-35px_rgba(10,16,32,0.35)] sm:p-10">
            <h2 className="text-[26px] tracking-tight">Send us an enquiry</h2>
            <p className="mt-2 mb-8 text-[15.5px] text-slate-ink">All fields marked optional can be skipped. Everything else helps us prepare properly.</p>
            <LeadForm
              kind="contact"
              fields={contactFields}
              submitLabel="Send enquiry"
              footnote={
                <>
                  We use your details only to respond. See our{" "}
                  <Link href="/privacy/" className="underline">
                    Privacy Policy
                  </Link>
                  .
                </>
              }
            />
          </div>

          <aside className="space-y-6 lg:pt-32">
            <div className="rounded-[var(--radius-card)] border border-line p-7">
              <p className="font-mono text-[11px] tracking-[0.14em] text-mist uppercase">Contact details</p>
              <ul className="mt-5 space-y-4 text-[15.5px]">
                <li className="flex gap-3">
                  <Mail className="mt-0.5 size-5 shrink-0 text-signal-ink" aria-hidden />
                  <a href={`mailto:${site.contact.email}`} className="font-semibold underline decoration-signal decoration-2 underline-offset-4">
                    {site.contact.email}
                  </a>
                </li>
                {site.contact.phone && (
                  <li className="flex gap-3">
                    <Phone className="mt-0.5 size-5 shrink-0 text-signal-ink" aria-hidden />
                    <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`}>{site.contact.phone}</a>
                  </li>
                )}
                {site.contact.address && (
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 size-5 shrink-0 text-signal-ink" aria-hidden />
                    <span>{site.contact.address}</span>
                  </li>
                )}
                <li className="flex gap-3 text-slate-ink">
                  <Clock className="mt-0.5 size-5 shrink-0 text-signal-ink" aria-hidden />
                  {site.contact.hours}
                </li>
                <li className="flex gap-3 text-slate-ink">
                  <Globe2 className="mt-0.5 size-5 shrink-0 text-signal-ink" aria-hidden />
                  Working with businesses in the UK, US, Canada, Australia and beyond.
                </li>
              </ul>
            </div>
            <div className="rounded-[var(--radius-card)] bg-paper p-7">
              <p className="font-mono text-[11px] tracking-[0.14em] text-mist uppercase">What happens next</p>
              <ol className="mt-5 space-y-5">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-[11px] text-white">{i + 1}</span>
                    <div>
                      <p className="font-semibold">{s.title}</p>
                      <p className="mt-1 text-[14.5px] text-slate-ink">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <Link href={ctas.assessment.href} className="group block rounded-[var(--radius-card)] bg-ink p-7 text-white">
              <p className="text-[17px] font-semibold">Prefer to start with data?</p>
              <p className="mt-1 text-[14.5px] text-[#b5bdcc]">Request a free website visibility assessment instead.</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-signal">
                Request assessment <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>
          </aside>
        </div>
      </section>

      <section id="book" className="section scroll-mt-20 border-t border-line bg-paper">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div>
            <p className="eyebrow">Discovery call</p>
            <h2 className="t-2 mt-4">Book a discovery call.</h2>
            <p className="lede mt-5">A free, 30-minute video call with our team. Useful whether you are ready to start or just exploring options.</p>
            <ul className="mt-8 space-y-3 text-[16px]">
              {["Your goals and current challenges", "Where your visibility and pipeline stand today", "What we would prioritise, and why", "Pricing and next steps, if there's a fit"].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-[11px] h-[2px] w-3.5 shrink-0 bg-signal" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <BookingEmbed />
        </div>
      </section>
    </>
  );
}
