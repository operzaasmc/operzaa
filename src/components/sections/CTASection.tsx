import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Typography";
import { PRIMARY_CTA, SECONDARY_CTA } from "@/content/navigation";
import { cn } from "@/lib/utils";

type CTA = { label: string; href: string };

type CTASectionProps = {
  eyebrow?: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  primary?: CTA;
  secondary?: CTA | null;
  /** Background of the surrounding section. */
  background?: "white" | "sand";
  className?: string;
};

/** Closing call-to-action panel used at the end of every major page. */
export function CTASection({
  eyebrow = "Start a conversation",
  title,
  body,
  primary = PRIMARY_CTA,
  secondary = SECONDARY_CTA,
  background = "white",
  className,
}: CTASectionProps) {
  return (
    <section className={cn("py-16 sm:py-20", background === "sand" ? "bg-sand-50" : "bg-white", className)}>
      <Container>
        <div
          data-reveal
          className="relative isolate overflow-hidden rounded-2xl bg-mesh px-6 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20"
        >
          {/* Colour lighting: fine grid and slow-moving teal and iris glows */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="bg-grid-dark absolute inset-0 opacity-70" />
            <div className="absolute -right-24 -top-32 size-[26rem] animate-drift-b rounded-full bg-iris-500/25 blur-[100px]" />
            <div className="absolute -bottom-48 -left-16 size-[26rem] animate-drift-a rounded-full bg-accent-500/25 blur-[100px]" />
          </div>
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow tone="dark" className="mb-5">
                {eyebrow}
              </Eyebrow>
              <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.75rem]">
                {title}
              </h2>
              {body && <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">{body}</p>}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <ButtonLink href={primary.href} size="lg" arrow>
                {primary.label}
              </ButtonLink>
              {secondary && (
                <ButtonLink href={secondary.href} size="lg" variant="secondary-dark">
                  {secondary.label}
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
