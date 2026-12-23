import { cn } from "@/lib/utils";

/**
 * Visibly marks content that OPERZAA still needs to supply
 * (contact details, case studies, team members, testimonials…).
 * Search the codebase for <Placeholder to find every instance before launch.
 */
export function Placeholder({
  label = "Placeholder",
  children,
  tone = "light",
  className,
  inline,
}: {
  label?: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
  inline?: boolean;
}) {
  const Tag = inline ? "span" : "div";
  return (
    <Tag
      className={cn(
        "border border-dashed",
        inline ? "inline-flex items-center gap-2 rounded-md px-2 py-0.5 text-[13px]" : "block rounded-lg p-4 text-sm",
        tone === "light"
          ? "border-amber-400/70 bg-amber-50/70 text-amber-900"
          : "border-amber-300/40 bg-amber-300/[0.06] text-amber-100",
        className,
      )}
    >
      <span
        className={cn(
          "font-mono text-[10px] font-semibold uppercase tracking-[0.14em]",
          tone === "light" ? "text-amber-700" : "text-amber-300",
          !inline && "mb-1 block",
        )}
      >
        {label}
      </span>
      {children}
    </Tag>
  );
}
