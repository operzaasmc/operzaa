import Link from "next/link";
import { LegalPage } from "@/components/sections/LegalPage";
import { ROUTES } from "@/content/navigation";
import { siteConfig } from "@/config/site";
import { CONSENT_KEY } from "@/lib/consent";
import { buildMetadata } from "@/lib/seo";

/**
 * OPERZAA's published privacy policy. Keep it in step with what the site does:
 * form fields (lib/validation.ts), delivery (lib/leads.ts) and analytics
 * (components/analytics). Change `updated` whenever the text changes.
 */
export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How OPERZAA collects, uses and protects personal information submitted through this website, and how analytics cookies work.",
  path: ROUTES.privacy,
});

export default function PrivacyPage() {
  const { email } = siteConfig.contact;
  return (
    <LegalPage
      title="Privacy Policy"
      path={ROUTES.privacy}
      updated="December 2026"
      intro="In short: we collect what you send us, basic work contact details if we write to you first, and analytics only if you allow it. We don't sell any of it."
    >
      <h2 id="what-we-collect">What we collect</h2>
      <p>
        When you fill in a form on this site (the contact form or the free visibility assessment request) or email us, we receive
        what you choose to send. That can include your name, business email, company, website, industry, country, budget range,
        growth objective and message. Form submissions are delivered to our inbox by FormSubmit (formsubmit.co), which processes
        them only to pass them on to us.
      </p>
      <p>
        If you book a discovery call, the booking calendar is provided by Cal.com. It receives what you enter (your name, email
        address, notes, any guests you add and the time you choose) and processes it on our behalf to schedule the call.
      </p>      <p>
        With your consent, we also collect anonymous usage data, such as pages viewed, how you arrived on the site and your general
        location and device type, to understand how the site is used and improve it.
      </p>

      <h2 id="if-we-contact-you-first">If we contact you first</h2>
      <p>
        If we contact you first, we use your name, role, work email and company, taken from public sources such as your company
        website or LinkedIn. We use them only to ask whether our services are relevant to your business. Tell us to stop at any time
        and we will, keeping only what we need to make sure we don&apos;t contact you again.
      </p>

      <h2 id="cookies-and-analytics">Cookies and analytics</h2>
      <p>
        We use Google Tag Manager to load Google Analytics 4 (GA4), both provided by Google. GA4 sets first-party cookies (named{" "}
        <code>_ga</code> and <code>_ga_*</code>, kept for up to 2 years) to tell visits apart. These analytics cookies are only set
        after you click &ldquo;Accept analytics&rdquo; on the cookie banner. Until then, and if you click &ldquo;Reject&rdquo;, we
        use Google Consent Mode so that no analytics cookies are stored; Google may still receive basic, cookieless signals (such as
        that a page was loaded) which it does not use to identify you.
      </p>
      <p>
        We don&apos;t use advertising or remarketing cookies. We store your cookie choice in your browser&apos;s local storage (key{" "}
        <code>{CONSENT_KEY}</code>) so we don&apos;t ask again, and you can change it at any time with &ldquo;Cookie settings&rdquo;
        at the bottom of every page. Google processes analytics data as our processor and may transfer it outside the UK and EU
        under its standard contractual safeguards; see{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
          Google&apos;s Privacy Policy
        </a>
        .
      </p>
      <p>
        The calendar on our <Link href={ROUTES.bookCall}>booking page</Link> loads from Cal.com when you open that page. Cal.com
        then receives technical details such as your IP address, and uses cookies it needs for security and to handle your
        booking. See{" "}
        <a href="https://cal.com/privacy" target="_blank" rel="noopener noreferrer">
          Cal.com&apos;s Privacy Policy
        </a>
        .
      </p>
      <h2 id="how-we-use-it">How we use it</h2>
      <p>
        We use contact information to reply to your enquiry, prepare any assessment you request and, if you become a client, to
        deliver and manage the engagement. We use analytics only in aggregate, to see which pages are useful and where visitors come
        from. We don&apos;t sell your information, and we don&apos;t share it with third parties for their own marketing.
      </p>

      <h2 id="during-an-engagement">During an engagement</h2>
      <p>
        Where possible we work inside your own tools (for example your CRM, helpdesk or analytics accounts) rather than copying your
        data into systems we control. Confidentiality and data-handling terms specific to your business are set out in the signed
        engagement agreement, which governs alongside this policy.
      </p>

      <h2 id="where-this-applies">Where this applies</h2>
      <p>
        We show the same cookie choice to every visitor, including in the UK, the EU, the United States, Canada, Australia and
        Pakistan. Analytics stays off until you accept, wherever you are.
      </p>
      <p>
        <strong>United States:</strong> we don&apos;t sell your personal information or share it for cross-context behavioural
        advertising, as those terms are used in US state privacy laws such as California&apos;s (CCPA/CPRA). If your browser sends a
        Global Privacy Control signal, we treat it as a request to opt out and keep analytics off. <strong>Pakistan:</strong> we
        handle your data in line with the Prevention of Electronic Crimes Act 2016 and the principles of Pakistan&apos;s proposed
        personal data protection law, and you can use the rights below in the same way.
      </p>

      <h2 id="your-rights">Your rights</h2>
      <p>
        Email <a href={`mailto:${email}`}>{email}</a> to ask us to access, correct or delete your information, and we&apos;ll act on
        it directly. You can also withdraw analytics consent at any time via &ldquo;Cookie settings&rdquo;. This policy may be
        updated as the company grows; material changes will be reflected here with a new &ldquo;last updated&rdquo; date. See also
        our <Link href={ROUTES.terms}>Terms of Service</Link>.
      </p>
    </LegalPage>
  );
}
