import { cn } from "@/lib/utils";

type Tone = "light" | "dark";

export function Eyebrow({
  children,
  tone = "light",
  className,
  as: Tag = "p",
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
  as?: "p" | "span" | "div";
}) {
  return (
    <Tag
      className={cn(
        "inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em]",
        tone === "light" ? "text-accent-700" : "text-accent-300",
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-6 bg-current opacity-70" />
      {children}
    </Tag>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  tone?: Tone;
  align?: "left" | "center";
  id?: string;
  className?: string;
  as?: "h1" | "h2";
  size?: "md" | "lg";
};

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "light",
  align = "left",
  id,
  className,
  as: Heading = "h2",
  size = "md",
}: SectionHeadingProps) {
  return (
    <div
      data-reveal
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <Eyebrow tone={tone} className={cn("mb-5", align === "center" && "justify-center")}>
          {eyebrow}
        </Eyebrow>
      )}
      <Heading
        id={id}
        className={cn(
          "font-bold leading-[1.08] tracking-[-0.025em]",
          size === "lg" ? "text-4xl sm:text-5xl lg:text-[3.5rem]" : "text-3xl sm:text-4xl lg:text-[2.75rem]",
          tone === "dark" && "text-white",
        )}
      >
        {title}
      </Heading>
      {lead && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            tone === "light" ? "text-slate-600" : "text-slate-300",
            align === "center" && "mx-auto max-w-2xl",
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}

export function Badge({
  children,
  tone = "accent",
  className,
}: {
  children: React.ReactNode;
  tone?: "accent" | "neutral" | "dark" | "draft";
  className?: string;
}) {
  const tones = {
    accent: "bg-accent-50 text-accent-800 ring-accent-200",
    neutral: "bg-sand-100 text-slate-700 ring-sand-200",
    dark: "bg-white/[0.06] text-accent-200 ring-white/15",
    draft: "bg-amber-50 text-amber-800 ring-amber-300",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] ring-1 ring-inset",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
