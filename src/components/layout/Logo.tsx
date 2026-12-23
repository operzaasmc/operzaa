import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * OPERZAA mark: an open ring (the operating cycle) with a single accent
 * node breaking out of it (growth). Works at favicon size.
 */
export function LogoMark({ className, accent = "#1fa8a6" }: { className?: string; accent?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-8", className)} fill="none">
      <circle
        cx="16"
        cy="16"
        r="10.5"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeDasharray="52 13.97"
      />
      <circle cx="24.9" cy="9" r="3" fill={accent} />
    </svg>
  );
}

export function Logo({
  tone = "dark",
  className,
  href = "/",
}: {
  /** "dark" = on dark backgrounds (white wordmark). */
  tone?: "dark" | "light";
  className?: string;
  href?: string | null;
}) {
  const content = (
    <span className={cn("inline-flex items-center gap-2.5", tone === "dark" ? "text-white" : "text-navy-950", className)}>
      <LogoMark className="size-7" />
      <span className="font-display text-[17px] font-extrabold tracking-[0.2em]">OPERZAA</span>
    </span>
  );
  if (!href) return content;
  return (
    <Link href={href} aria-label="OPERZAA — home" className="inline-flex rounded-md">
      {content}
    </Link>
  );
}
