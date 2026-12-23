import type { Metadata } from "next";
import { absoluteUrl, pagePath, siteConfig } from "@/config/site";
import type { FAQItem } from "@/content/types";
import { divisions, SEO_PAGE_HREF } from "@/content/services";

type MetaInput = {
  title: string;
  description: string;
  path: string;
  /** Use the title exactly as given, without the " | OPERZAA" suffix. */
  absoluteTitle?: boolean;
  noindex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

export const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: "OPERZAA — The operating engine behind growing businesses" };

/** Consistent per-page metadata: unique title, description, canonical, Open Graph and Twitter. */
export function buildMetadata({
  title,
  description,
  path,
  absoluteTitle,
  noindex,
  type = "website",
  publishedTime,
  modifiedTime,
}: MetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: pagePath(path) },
    openGraph: {
      title: fullTitle,
      description,
      url: pagePath(path),
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      images: [OG_IMAGE],
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

/* ─────────────────────────── Structured data ─────────────────────────── */

const ORG_ID = `${siteConfig.url}/#organization`;
const WEBSITE_ID = `${siteConfig.url}/#website`;

export function organizationSchema() {
  const { contact, social } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png"), width: 512, height: 512 },
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    address: { "@type": "PostalAddress", addressCountry: siteConfig.baseCountryCode },
    areaServed: siteConfig.markets.map((name) => ({ "@type": "Country", name })),
    knowsAbout: [
      "Business Growth Strategy",
      "Digital Marketing",
      "Search Engine Optimization",
      "AI Search Optimization",
      "B2B Lead Generation",
      "Revenue Operations",
      "Customer Experience",
      "Business Process Automation",
      "AI Automation",
    ],
    // What the organization offers, linked to the Service nodes on each service page.
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${siteConfig.name} services`,
      itemListElement: [
        ...divisions.map((d) => ({ name: d.name, path: d.href })),
        { name: "SEO & AI Search Optimization", path: SEO_PAGE_HREF },
      ].map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", "@id": `${absoluteUrl(s.path)}#service`, name: s.name, url: absoluteUrl(s.path) },
      })),
    },
    ...(contact.email ? { email: contact.email } : {}),
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(social.length ? { sameAs: social.map((s) => s.href) } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(crumbs[crumbs.length - 1].path)}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

/** Page types that describe a page more precisely than plain WebPage. */
const pageTypes: Record<string, string> = {
  "/about": "AboutPage",
  "/contact": "ContactPage",
  "/services": "CollectionPage",
  "/industries": "CollectionPage",
  "/insights": "CollectionPage",
};

/**
 * A WebPage node for every page, tying it to the WebSite and (for company pages)
 * the Organization, so search engines and AI systems can connect the entity graph.
 */
export function webPageSchema({ path, name, description, hasBreadcrumb = true }: { path: string; name: string; description?: string; hasBreadcrumb?: boolean }) {
  const url = absoluteUrl(path);
  const type = pageTypes[path] ?? (path.startsWith("/insights/category/") ? "CollectionPage" : "WebPage");
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    ...(description ? { description } : {}),
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    ...(path === "/" || path === "/about" || path === "/contact" ? { about: { "@id": ORG_ID } } : {}),
    ...(hasBreadcrumb ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
  };
}

export function serviceSchema({
  name,
  description,
  path,
  serviceType,
  offers,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  offers?: { name: string; price: number; description?: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    description,
    serviceType,
    url: absoluteUrl(path),
    provider: { "@id": ORG_ID },
    areaServed: siteConfig.markets.map((n) => ({ "@type": "Country", name: n })),
    ...(offers?.length
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${name} packages`,
            itemListElement: offers.map((o) => ({
              "@type": "Offer",
              name: o.name,
              ...(o.description ? { description: o.description } : {}),
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: o.price,
                priceCurrency: "USD",
                unitText: "MONTH",
                referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
              },
            })),
          },
        }
      : {}),
  };
}

/** Only use where the same questions and answers are visible on the page. */
export function faqSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function articleSchema(a: {
  title: string;
  description: string;
  path: string;
  authorName: string;
  publishedAt: string;
  updatedAt?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.title,
    description: a.description,
    mainEntityOfPage: absoluteUrl(a.path),
    url: absoluteUrl(a.path),
    datePublished: a.publishedAt,
    dateModified: a.updatedAt ?? a.publishedAt,
    image: a.image ? absoluteUrl(a.image) : absoluteUrl(OG_IMAGE.url),
    // An organization byline is used unless a real, named author is supplied.
    author: a.authorName.startsWith(siteConfig.name)
      ? { "@id": ORG_ID }
      : { "@type": "Person", name: a.authorName },
    publisher: { "@id": ORG_ID },
  };
}
