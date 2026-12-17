import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ChevronRight, Plus } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { breadcrumbLd, faqLd } from "@/lib/seo";
import { ctas } from "@/content/site";

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  className = "",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`} data-reveal>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag className={`${Tag === "h1" ? "t-1" : "t-2"} ${eyebrow ? "mt-4" : ""}`}>{title}</Tag>
      {lede && <p className="lede mt-5">{lede}</p>}
    </div>
  );
}

export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`link-arrow ${className}`}>
      {children}
      <ArrowRight className="size-4" aria-hidden />
    </Link>
  );
}

export function CtaButtons({ dark = false, primary = ctas.discovery, secondary = ctas.assessment }: { dark?: boolean; primary?: { label: string; href: string }; secondary?: { label: string; href: string } | null }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Link href={primary.href} className="btn btn-primary">
        {primary.label}
        <ArrowRight className="arrow" aria-hidden />
      </Link>
      {secondary && (
        <Link href={secondary.href} className={`btn ${dark ? "btn-outline-light" : "btn-outline"}`}>
          {secondary.label}
        </Link>
      )}
    </div>
  );
}

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items, dark = false }: { items: Crumb[]; dark?: boolean }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbLd(all)} />
      <nav aria-label="Breadcrumb" className={`text-[13.5px] ${dark ? "text-mist" : "text-slate-ink"}`}>
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="size-3.5 opacity-60" aria-hidden />}
              {i === all.length - 1 ? (
                <span aria-current="page" className={dark ? "text-white" : "text-ink"}>
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className={dark ? "hover:text-white" : "hover:text-ink"}>
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

/** Standard interior page hero. */
export function PageHero({
  eyebrow,
  title,
  lede,
  crumbs,
  children,
  aside,
  dark = true,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
  dark?: boolean;
}) {
  return (
    <section className={`relative overflow-hidden ${dark ? "on-dark bg-ink text-white" : "bg-paper"}`}>
      <div className={`pointer-events-none absolute inset-0 ${dark ? "grid-backdrop" : "grid-backdrop-light"} [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]`} aria-hidden />
      <div className="container-x relative py-14 md:py-20 lg:py-24">
        {crumbs && <Breadcrumbs items={crumbs} dark={dark} />}
        <div className={`mt-8 grid grid-cols-[minmax(0,1fr)] items-end gap-10 ${aside ? "lg:grid-cols-[1.4fr_1fr]" : ""}`}>
          <div className="max-w-3xl animate-rise">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className="t-1 mt-4">{title}</h1>
            {lede && <p className="lede mt-6 max-w-2xl">{lede}</p>}
            {children && <div className="mt-9">{children}</div>}
          </div>
          {aside && <div className="animate-rise [animation-delay:120ms]">{aside}</div>}
        </div>
      </div>
    </section>
  );
}

export function FaqList({ faqs, withSchema = true }: { faqs: { q: string; a: string }[]; withSchema?: boolean }) {
  return (
    <>
      {withSchema && <JsonLd data={faqLd(faqs)} />}
      <div className="divide-y divide-line border-y border-line">
        {faqs.map((f) => (
          <details key={f.q} className="faq-item group">
            <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 text-left text-[18px] font-semibold text-ink transition-colors hover:text-signal-ink sm:text-[19px]">
              <span>{f.q}</span>
              <span className="faq-icon mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-line transition-transform duration-300 group-open:border-ink">
                <Plus className="size-4" aria-hidden />
              </span>
            </summary>
            <p className="-mt-1 max-w-3xl pr-12 pb-7 text-[16.5px] leading-relaxed text-slate-ink">{f.a}</p>
          </details>
        ))}
      </div>
    </>
  );
}

/** Full-width closing call to action. */
export function CtaBand({
  title = "Let's find your next growth opportunity.",
  body = "Book a discovery call to talk through your goals, or start with a free website visibility assessment. Either way, you get a clear, honest view of what would move the needle.",
  primary,
  secondary,
}: {
  title?: ReactNode;
  body?: ReactNode;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string } | null;
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-ink text-white">
      <div className="grid-backdrop pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_bottom_left,black_10%,transparent_65%)]" aria-hidden />
      <div className="pointer-events-none absolute -top-40 -right-40 size-[520px] rounded-full border border-white/10" aria-hidden />
      <div className="pointer-events-none absolute -top-20 -right-20 size-[320px] rounded-full border border-signal/30" aria-hidden />
      <div className="container-x relative grid gap-10 py-20 md:py-24 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <div data-reveal>
          <p className="eyebrow">Start a conversation</p>
          <h2 className="t-2 mt-4 max-w-2xl">{title}</h2>
          <p className="lede mt-5 max-w-xl">{body}</p>
        </div>
        <div className="lg:justify-self-end" data-reveal>
          <CtaButtons dark primary={primary} secondary={secondary === undefined ? ctas.assessment : secondary} />
        </div>
      </div>
    </section>
  );
}

/** Clearly marked placeholder for content that must be supplied later. */
export function Placeholder({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[var(--radius-card)] border border-dashed border-[#b9bfcb] bg-[repeating-linear-gradient(135deg,transparent,transparent_10px,rgba(10,16,32,0.025)_10px,rgba(10,16,32,0.025)_20px)] p-6 ${className}`}>
      <p className="inline-flex rounded-sm bg-ink px-2 py-1 font-mono text-[10.5px] tracking-[0.12em] text-white uppercase">{label}</p>
      <div className="mt-4 text-[15px] leading-relaxed text-slate-ink">{children}</div>
    </div>
  );
}

export function CheckList({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-[16px] leading-snug">
          <span className={`mt-[7px] h-[2px] w-3.5 shrink-0 ${dark ? "bg-signal" : "bg-signal"}`} aria-hidden />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}
