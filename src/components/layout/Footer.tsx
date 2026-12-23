import Link from "next/link";
import { Logo } from "./Logo";
import { CookieSettingsButton } from "@/components/analytics/ConsentBanner";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { PRIMARY_CTA, ROUTES, SECONDARY_CTA } from "@/content/navigation";
import { divisions } from "@/content/services";
import { industries } from "@/content/industries";

const columns = [
  {
    title: "Services",
    links: [
      ...divisions.map((d) => ({ label: d.name, href: d.href })),
      { label: "SEO & AI Search Optimization", href: ROUTES.seo },
    ],
  },
  {
    title: "Industries",
    links: industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}` })),
  },
  {
    title: "Company",
    links: [
      { label: "About OPERZAA", href: ROUTES.about },
      { label: "Pricing", href: ROUTES.pricing },
      { label: "Insights", href: ROUTES.insights },
      { label: "Contact", href: ROUTES.contact },
      { label: "Free visibility assessment", href: ROUTES.assessment },
    ],
  },
];

export function Footer() {
  const { contact } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden bg-navy-950 text-slate-400">
      <div aria-hidden="true" className="bg-grid-dark mask-fade-b absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden="true" className="absolute -top-40 left-1/2 -z-10 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-accent-500/10 blur-[120px]" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <Container>
        {/* Link columns */}
        <div className="grid grid-cols-1 gap-12 pb-14 pt-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="dark" />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed">
              {siteConfig.tagline} Visibility, growth and operations for ambitious businesses, delivered by one
              technology-enabled partner.
            </p>
            <p className="mt-5 text-sm text-slate-500">
              Based in {siteConfig.baseCountry}. Serving clients in the {siteConfig.markets.slice(0, -1).join(", ")} and{" "}
              {siteConfig.markets.at(-1)}.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={PRIMARY_CTA.href} size="sm" arrow>
                {PRIMARY_CTA.label}
              </ButtonLink>
              <ButtonLink href={SECONDARY_CTA.href} size="sm" variant="secondary-dark">
                Free Visibility Assessment
              </ButtonLink>
            </div>

            <address className="mt-6 space-y-2 text-sm not-italic">
              {contact.email && (
                <a href={`mailto:${contact.email}`} className="-my-1 block py-1 text-slate-300 hover:text-white">
                  {contact.email}
                </a>
              )}
              {contact.phone && (
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="block text-slate-300 hover:text-white">
                  {contact.phone}
                </a>
              )}
            </address>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:col-span-8">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">{col.title}</p>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-[14px] text-slate-300 transition-colors hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Legal */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-8 text-[13px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName} ({siteConfig.name}). All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href={ROUTES.privacy} className="hover:text-white">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href={ROUTES.terms} className="hover:text-white">
                Terms of service
              </Link>
            </li>
            <li>
              <CookieSettingsButton className="-my-1 py-1 hover:text-white" />
            </li>
            <li>
              <Link href="/sitemap.xml" className="hover:text-white" prefetch={false}>
                Sitemap
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
