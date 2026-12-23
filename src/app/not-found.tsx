import Link from "next/link";
import { Aurora } from "@/components/ui/Aurora";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Typography";
import { PRIMARY_CTA, ROUTES } from "@/content/navigation";

export const metadata = {
  title: "Page not found",
  robots: { index: false },
};

const links = [
  { label: "SEO & AI Search Optimization", href: ROUTES.seo },
  { label: "All services", href: ROUTES.services },
  { label: "Pricing", href: ROUTES.pricing },
  { label: "Free visibility assessment", href: ROUTES.assessment },
  { label: "Insights", href: ROUTES.insights },
];

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 py-24 sm:py-32">
      <Aurora />
      <Container size="narrow">
        <Eyebrow tone="dark">Error 404</Eyebrow>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">This page couldn&apos;t be found.</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
          The link may be out of date, or the page may have moved. Here are some useful places to continue.
        </p>
        <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="group flex items-center justify-between py-4 text-[17px] font-medium text-white hover:text-accent-300">
                {l.label}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg" variant="secondary-dark">
            Back to home
          </ButtonLink>
          <ButtonLink href={PRIMARY_CTA.href} size="lg" arrow>
            {PRIMARY_CTA.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
