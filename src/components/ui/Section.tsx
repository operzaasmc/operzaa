import { cn } from "@/lib/utils";
import { Container } from "./Container";

export type SectionTone = "white" | "sand" | "dark";

type SectionProps = {
  children: React.ReactNode;
  id?: string;
  tone?: SectionTone;
  className?: string;
  containerClassName?: string;
  containerSize?: "default" | "narrow" | "wide";
  /** Reduce vertical padding for tighter sections. */
  compact?: boolean;
  "aria-labelledby"?: string;
};

const tones: Record<SectionTone, string> = {
  white: "bg-white",
  sand: "bg-sand-50 border-y border-sand-200/70",
  dark: "bg-navy-950 text-slate-300",
};

export function Section({
  children,
  id,
  tone = "white",
  className,
  containerClassName,
  containerSize,
  compact,
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={rest["aria-labelledby"]}
      className={cn(
        "relative isolate",
        compact ? "py-16 sm:py-20" : "py-20 sm:py-24 lg:py-28",
        tones[tone],
        className,
      )}
    >
      <Container size={containerSize} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}
