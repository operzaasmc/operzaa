import { cn } from "@/lib/utils";

/**
 * Decorative gradient lighting for dark sections: a soft beam from the top
 * plus slowly drifting teal, azure, iris and coral glows, over a fine grid.
 * Purely visual (aria-hidden); the drift stops for reduced-motion users.
 */
export function Aurora({ variant = "page", className }: { variant?: "hero" | "page"; className?: string }) {
  const hero = variant === "hero";
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      <div className={cn("bg-grid-dark mask-fade absolute inset-0", hero ? "opacity-50" : "opacity-60")} />

      {/* Beam of light from the top centre */}
      <div
        className={cn(
          "absolute left-1/2 top-0 -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgb(116_207_203/0.28),transparent_65%)]",
          hero ? "h-[42rem] w-[80rem]" : "h-[30rem] w-[60rem] opacity-80",
        )}
      />

      {/* Drifting glows. Dimmed on phones, where they would overlap and wash out the navy. */}
      <div className="absolute inset-0 opacity-55 sm:opacity-100">
      <div
        className={cn(
          "absolute animate-drift-a rounded-full bg-accent-500/25 blur-[110px]",
          hero ? "-left-40 top-10 size-[34rem]" : "-left-48 -top-24 size-[28rem]",
        )}
      />
      <div
        className={cn(
          "absolute animate-drift-b rounded-full bg-iris-500/25 blur-[120px]",
          hero ? "-right-32 -top-24 size-[36rem]" : "-right-40 -top-40 size-[30rem]",
        )}
      />
      <div
        className={cn(
          "absolute animate-drift-a rounded-full bg-azure-500/20 blur-[120px] [animation-delay:-9s]",
          hero ? "left-1/3 top-1/3 size-[30rem]" : "right-1/4 top-1/4 size-[22rem]",
        )}
      />
      {hero && (
        <div className="absolute -right-20 bottom-0 size-[22rem] animate-drift-b rounded-full bg-coral-500/15 blur-[110px] [animation-delay:-14s]" />
      )}
      </div>

      {/* Hairline at the very top catches the light */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
    </div>
  );
}
