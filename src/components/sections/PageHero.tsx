import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Aurora } from "@/components/ui/Aurora";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Typography";
import type { Crumb } from "@/lib/seo";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  breadcrumbs?: Crumb[];
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
};

/** Dark hero used at the top of every inner page. */
export function PageHero({ breadcrumbs, eyebrow, title, lead, actions, aside, children, className }: PageHeroProps) {
  return (
    <section className={cn("relative isolate overflow-hidden bg-navy-950 pb-20 pt-10 sm:pb-24 lg:pb-28 lg:pt-14", className)}>
      <Aurora />
      <Container>
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-10 lg:mb-14" />}
        <div className={cn(aside ? "grid items-center gap-12 lg:grid-cols-12 lg:gap-16" : "max-w-4xl")}>
          <div className={cn(aside && "lg:col-span-7", "animate-fade-up")}>
            {eyebrow && (
              <Eyebrow tone="dark" className="mb-6">
                {eyebrow}
              </Eyebrow>
            )}
            <h1 className="text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.6rem]">
              {title}
            </h1>
            {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl sm:leading-relaxed">{lead}</p>}
            {actions && <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>}
          </div>
          {aside && <div className="animate-fade-up [animation-delay:150ms] lg:col-span-5">{aside}</div>}
        </div>
        {children}
      </Container>
    </section>
  );
}
