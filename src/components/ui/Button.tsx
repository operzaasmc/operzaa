import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "secondary-dark" | "navy" | "ghost-dark";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold tracking-[-0.005em] transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60 active:translate-y-px";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-b from-accent-400 to-accent-500 text-navy-950 shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_1px_2px_rgb(6_20_41/0.14),0_8px_24px_-8px_rgb(31_168_166/0.55)] hover:from-accent-300 hover:to-accent-400 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.4),0_1px_2px_rgb(6_20_41/0.14),0_10px_30px_-8px_rgb(31_168_166/0.7)]",
  secondary:
    "border border-navy-950/15 bg-white text-navy-950 shadow-[0_1px_2px_rgb(6_20_41/0.06)] hover:border-navy-950/35 hover:bg-sand-50",
  "secondary-dark":
    "border border-white/15 bg-white/[0.04] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] backdrop-blur-sm hover:border-white/35 hover:bg-white/[0.09]",
  navy: "bg-navy-950 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_8px_20px_-10px_rgb(6_20_41/0.6)] hover:bg-navy-800",
  "ghost-dark": "text-white/80 hover:text-white",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-sm",
  // Slightly tighter on the narrowest phones so long labels stay on one line.
  lg: "h-12 px-6 text-[15px] max-[359px]:px-4 max-[359px]:text-sm",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  className?: string;
  children: React.ReactNode;
};

function Arrow() {
  return (
    <ArrowRight
      aria-hidden="true"
      className="size-4 transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5"
      strokeWidth={2.25}
    />
  );
}

export function ButtonLink({
  href,
  variant,
  size,
  arrow,
  className,
  children,
  ...rest
}: CommonProps & { href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return (
    <Link href={href} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function Button({
  variant,
  size,
  arrow,
  className,
  children,
  ...rest
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={buttonClasses(variant, size, className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}

/** Inline text link with an arrow, used inside cards. */
export function ArrowLink({
  href,
  children,
  className,
  tone = "light",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group/link -my-1.5 inline-flex items-center gap-1.5 py-1.5 text-sm font-semibold transition-colors",
        tone === "light" ? "text-accent-700 hover:text-navy-950" : "text-accent-300 hover:text-white",
        className,
      )}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5"
        strokeWidth={2.25}
      />
    </Link>
  );
}
