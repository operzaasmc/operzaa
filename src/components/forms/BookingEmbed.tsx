import { CalendarDays, ExternalLink, Video } from "lucide-react";
import { Placeholder } from "@/components/ui/Placeholder";
import { siteConfig } from "@/config/site";
import { RequestCallButton } from "./RequestCallButton";

const agenda = [
  "Your goals for the next 6–12 months",
  "Where growth is currently stalling",
  "How your customers search and decide",
  "Whether OPERZAA is the right fit, and if so, a sensible first step",
];

/**
 * Discovery-call booking.
 * Set NEXT_PUBLIC_BOOKING_URL (Calendly, Cal.com, HubSpot Meetings…) to embed a live calendar.
 * Without it, visitors can request a call through the enquiry form instead.
 */
export function BookingEmbed() {
  const url = siteConfig.bookingUrl;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-5">
        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent-700">
          <Video className="size-4" aria-hidden="true" /> Discovery call
        </p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Book a discovery call</h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          A focused call with our team. No sales pressure: the aim is to understand your business and decide together
          whether we can help.
        </p>
        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">What we&apos;ll cover</p>
        <ul className="mt-4 space-y-3">
          {agenda.map((a, i) => (
            <li key={a} className="flex gap-3 text-[15px] text-slate-700">
              <span className="font-mono text-xs leading-6 text-accent-700">0{i + 1}</span>
              {a}
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-7">
        {url ? (
          <div className="overflow-hidden rounded-2xl border border-sand-200 bg-white">
            <iframe
              src={url}
              title="Book a discovery call with OPERZAA"
              loading="lazy"
              className="h-[720px] w-full"
            />
            <div className="border-t border-sand-200 px-5 py-3 text-right">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-700 hover:underline"
              >
                Open the booking page in a new tab <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-sand-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-lg bg-navy-950 text-accent-300">
                <CalendarDays className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold text-navy-950">Request a discovery call</p>
                <p className="text-sm text-slate-500">We&apos;ll reply by email with available times in your time zone.</p>
              </div>
            </div>

            {/* Calendar skeleton, purely decorative */}
            <div aria-hidden="true" className="mt-6 grid grid-cols-7 gap-1.5">
              {Array.from({ length: 28 }).map((_, i) => (
                <span
                  key={i}
                  className={
                    [3, 8, 10, 15, 17, 22, 24].includes(i)
                      ? "aspect-square rounded-md bg-accent-100"
                      : "aspect-square rounded-md bg-sand-100"
                  }
                />
              ))}
            </div>

            <div className="mt-6">
              <RequestCallButton />
            </div>

            <Placeholder className="mt-6" label="Online calendar">
              Picking a time online isn&apos;t available yet. Request a call with the form and we&apos;ll arrange it by email.
            </Placeholder>
          </div>
        )}
      </div>
    </div>
  );
}
