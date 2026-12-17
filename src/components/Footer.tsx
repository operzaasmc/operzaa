import Link from "next/link";
import { Logo } from "./Logo";
import { site, ctas } from "@/content/site";
import { divisions, seoService } from "@/content/services";
import { industries } from "@/content/industries";
import { CookieSettingsButton } from "./ConsentBanner";

export function Footer() {
  const year = new Date().getFullYear();
  const cols = [
    {
      title: "Services",
      links: [{ label: "SEO & AI Search Optimization", href: seoService.href }, ...divisions.map((d) => ({ label: d.name, href: `/services/${d.slug}/` }))],
    },
    { title: "Industries", links: industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}/` })) },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about/" },
        { label: "Pricing", href: "/pricing/" },
        { label: "Insights", href: "/insights/" },
        { label: "Contact", href: "/contact/" },
        { label: "Free visibility assessment", href: "/free-visibility-assessment/" },
      ],
    },
  ];

  return (
    <footer className="on-dark bg-navy-950 text-[#b5bdcc]">
      <div className="container-x grid gap-12 py-16 md:py-20 lg:grid-cols-[1.3fr_2fr]">
        <div className="max-w-sm">
          <Logo dark />
          <p className="mt-5 text-[15px] leading-relaxed">
            {site.tagline} SEO, AI Search Optimization, revenue operations, customer operations and automation for
            growing businesses in the UK, US, Canada and Australia.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={ctas.discovery.href} className="btn btn-primary btn-sm">
              {ctas.discovery.label}
            </Link>
            <Link href={ctas.assessment.href} className="btn btn-outline-light btn-sm">
              Free website audit
            </Link>
          </div>
          <dl className="mt-8 space-y-2 text-[14px]">
            <div className="flex gap-2">
              <dt className="text-mist">Email</dt>
              <dd>
                <a href={`mailto:${site.contact.email}`} className="text-white hover:text-signal">
                  {site.contact.email}
                </a>
              </dd>
            </div>
            {site.contact.phone && (
              <div className="flex gap-2">
                <dt className="text-mist">Phone</dt>
                <dd className="text-white">{site.contact.phone}</dd>
              </div>
            )}
            {site.contact.address && (
              <div className="flex gap-2">
                <dt className="text-mist">Address</dt>
                <dd className="text-white">{site.contact.address}</dd>
              </div>
            )}
          </dl>
        </div>
        <div className="grid gap-10 sm:grid-cols-3">
          {cols.map((c) => (
            <div key={c.title}>
              <p className="font-mono text-[11.5px] tracking-[0.14em] text-white uppercase">{c.title}</p>
              <ul className="mt-4 space-y-2.5 text-[14.5px]">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-line-dark">
        <div className="container-x flex flex-col gap-4 py-6 text-[13px] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName} ({site.name}). Based in {site.basedIn}, serving clients internationally.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link href="/privacy/" className="hover:text-white">Privacy</Link></li>
            <li><Link href="/terms/" className="hover:text-white">Terms</Link></li>
            <li><CookieSettingsButton /></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
