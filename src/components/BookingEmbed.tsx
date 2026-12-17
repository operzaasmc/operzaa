import Link from "next/link";
import { CalendarClock, ArrowRight } from "lucide-react";
import { site } from "@/content/site";

/**
 * Discovery call booking.
 * Set `bookingUrl` in src/content/site.ts to a Calendly, Cal.com or HubSpot
 * Meetings link and this renders the scheduler inline. Until then it shows a
 * clearly labelled placeholder and routes people to the enquiry form.
 */
export function BookingEmbed() {
  if (site.bookingUrl) {
    const src = site.bookingUrl.includes("calendly.com")
      ? `${site.bookingUrl}${site.bookingUrl.includes("?") ? "&" : "?"}hide_gdpr_banner=1&primary_color=ff5a1f`
      : site.bookingUrl;
    return (
      <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-white">
        <iframe src={src} title="Book a discovery call with OPERZAA" className="h-[720px] w-full" loading="lazy" />
        <p className="border-t border-line p-4 text-center text-[13.5px] text-slate-ink">
          Calendar not loading?{" "}
          <a href={site.bookingUrl} target="_blank" rel="noopener" className="font-semibold text-ink underline">
            Open the booking page
          </a>
          .
        </p>
      </div>
    );
  }
  return (
    <div className="rounded-[var(--radius-card)] border border-dashed border-[#b9bfcb] bg-white p-8 sm:p-10">
      <p className="inline-flex rounded-sm bg-ink px-2 py-1 font-mono text-[10.5px] tracking-[0.12em] text-white uppercase">Integration placeholder</p>
      <div className="mt-6 flex items-start gap-4">
        <CalendarClock className="size-8 shrink-0 text-signal-ink" aria-hidden />
        <div>
          <p className="text-[19px] font-semibold">Online booking is being set up.</p>
          <p className="mt-2 text-[15.5px] text-slate-ink">
            A live calendar (Calendly or similar) will appear here so you can pick a time directly. For now, send the enquiry form and we&apos;ll reply within one business day with times that suit your time zone.
          </p>
        </div>
      </div>
      <Link href="#enquiry" className="btn btn-dark mt-8">
        Use the enquiry form <ArrowRight className="arrow" aria-hidden />
      </Link>
    </div>
  );
}
