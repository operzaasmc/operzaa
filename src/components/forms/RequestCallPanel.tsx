import Link from "next/link";
import { ArrowRight, CalendarDays, Video } from "lucide-react";
import { discoveryCallAgenda } from "@/content/discovery-call";
import { ROUTES } from "@/content/navigation";
import { RequestCallButton } from "./RequestCallButton";

/** Discovery call section on the contact page. The booking calendar has its own page (ROUTES.bookCall). */
export function RequestCallPanel() {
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
          {discoveryCallAgenda.map((a, i) => (
            <li key={a} className="flex gap-3 text-[15px] text-slate-700">
              <span className="font-mono text-xs leading-6 text-accent-700">0{i + 1}</span>
              {a}
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-7">
        <div className="rounded-2xl border border-sand-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-navy-950 text-accent-300">
              <CalendarDays className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold text-navy-950">Request a discovery call</p>
              <p className="text-sm text-slate-500">We&apos;ll reply by email with available times in your time zone.</p>
            </div>
          </div>
          <div className="mt-6">
            <RequestCallButton />
          </div>
          <p className="mt-6 border-t border-sand-200 pt-5 text-[15px] text-slate-700">
            Prefer to choose a time yourself?{" "}
            <Link
              href={ROUTES.bookCall}
              className="inline-flex items-center gap-1.5 py-1 font-semibold text-accent-700 underline-offset-4 hover:underline"
            >
              Open the booking calendar <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
