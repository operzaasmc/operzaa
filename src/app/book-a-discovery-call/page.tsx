import { ExternalLink } from "lucide-react";
import { BookingCalendar } from "@/components/forms/BookingCalendar";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Aurora } from "@/components/ui/Aurora";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow, SectionHeading } from "@/components/ui/Typography";
import { siteConfig } from "@/config/site";
import { discoveryCallAgenda } from "@/content/discovery-call";
import { ROUTES } from "@/content/navigation";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Book a Discovery Call",
  description:
    "Choose a time for a discovery call with OPERZAA. We'll talk through your goals, where growth is stalling and whether we're the right fit. No sales pressure.",
  path: ROUTES.bookCall,
});

export default function BookCallPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-950 pb-16 pt-10 sm:pb-20 lg:pb-24 lg:pt-14">
        <Aurora />
        <Container>
          <Breadcrumbs items={[{ name: "Book a discovery call", path: ROUTES.bookCall }]} className="mb-8 lg:mb-10" />
          <Eyebrow tone="dark" className="mb-5">
            Discovery call
          </Eyebrow>
          <h1 className="text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem]">
            Book a discovery call
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
            Pick a time that suits you. No sales pressure: the aim is to understand your business and decide together whether
            we can help.
          </p>
          <div className="mt-10 overflow-hidden rounded-2xl bg-white shadow-[0_40px_80px_-30px_rgb(0_0_0/0.55)]">
            <BookingCalendar />
          </div>
          <a
            href={siteConfig.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-accent-300 underline-offset-4 hover:underline"
          >
            Open the calendar in a new tab <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </Container>
      </section>

      <Section aria-labelledby="agenda-heading">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <SectionHeading id="agenda-heading" eyebrow="On the call" title="What we'll cover" />
            <ol className="mt-8 space-y-4">
              {discoveryCallAgenda.map((a, i) => (
                <li key={a} className="flex gap-4 text-base text-slate-700">
                  <span className="font-mono text-xs leading-7 text-accent-700">0{i + 1}</span>
                  {a}
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-sand-200 bg-sand-50 p-7 sm:p-9">
              <h2 className="text-xl font-bold">Can&apos;t find a time that suits you?</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                Send us an enquiry and we&apos;ll reply by email with available times in your time zone.
              </p>
              <ButtonLink href={`${ROUTES.contact}?call=1#enquiry`} variant="navy" size="lg" className="mt-6 w-full sm:w-auto" arrow>
                Request a call by email
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
