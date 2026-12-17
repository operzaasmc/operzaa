export function LogoMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="5" fill="currentColor" />
      <circle cx="16" cy="16" r="7.25" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx="23.5" cy="8.5" r="3.25" fill="#ff5a1f" />
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${dark ? "text-white" : "text-ink"}`}>
      <LogoMark className={`size-7 ${dark ? "text-navy-700" : "text-ink"}`} />
      <span className="text-[19px] font-semibold tracking-[0.08em]">OPERZAA</span>
    </span>
  );
}
