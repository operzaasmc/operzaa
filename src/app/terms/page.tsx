import { LegalPage } from "@/components/sections/LegalPage";
import { ROUTES } from "@/content/navigation";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

/** OPERZAA's published terms for using the website. */
export const metadata = buildMetadata({
  title: "Terms of Service",
  description: "Terms for using the OPERZAA website. A signed engagement agreement governs any client work.",
  path: ROUTES.terms,
});

export default function TermsPage() {
  const { name, contact } = siteConfig;
  return (
    <LegalPage
      title="Terms of Service"
      path={ROUTES.terms}
      updated="December 2026"
      intro="This covers use of this website. A signed engagement agreement governs any actual work."
    >
      <h2 id="using-this-site">Using this site</h2>
      <p>
        This website describes {name}&apos;s services and approach. Nothing on it, including illustrative interfaces, example
        timelines or package descriptions, is a guarantee of results or a binding offer. We do not guarantee search rankings, AI
        citations, traffic or revenue outcomes. No purchase, account creation or payment happens on this site.
      </p>

      <h2 id="pricing">Pricing</h2>
      <p>
        Prices shown on the pricing page are monthly fees in US dollars for the described packages, excluding taxes, advertising
        spend, major website development and specialist third-party costs. The exact scope, deliverables, minimum term and any setup
        work are confirmed in a written proposal and engagement agreement before work begins.
      </p>

      <h2 id="free-assessment">Free visibility assessment</h2>
      <p>
        The free website visibility assessment is a review carried out by our team using publicly available information. It is
        provided for information only, without obligation, and is not a complete audit.
      </p>

      <h2 id="engagements">Engagements</h2>
      <p>
        The specifics of any engagement, including scope, pricing, timelines and exit terms, are set out in a signed engagement
        agreement. That agreement, not this website, governs the relationship once work begins.
      </p>

      <h2 id="intellectual-property">Intellectual property</h2>
      <p>
        The text, design and visuals on this site are {name}&apos;s own work and may not be reproduced without permission, aside
        from ordinary linking and fair-use quotation.
      </p>

      <h2 id="liability">Liability</h2>
      <p>
        We make reasonable efforts to keep this site accurate, but we make no warranty that it is error-free or uninterrupted, and
        we aren&apos;t liable for decisions made solely on the basis of website content rather than a signed agreement. Questions:{" "}
        <a href={`mailto:${contact.email}`}>{contact.email}</a>.
      </p>
    </LegalPage>
  );
}
