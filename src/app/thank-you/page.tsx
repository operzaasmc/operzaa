import { Suspense } from "react";
import { CheckCircle2 } from "lucide-react";
import { ThankYouMessage, ThankYouText } from "@/components/forms/ThankYouMessage";
import { Aurora } from "@/components/ui/Aurora";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ROUTES } from "@/content/navigation";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

/** Where both forms land once delivered. Tag Manager counts the lead here. */
export const metadata = buildMetadata({
  title: "Thank You",
  description: "Thank you for getting in touch with OPERZAA. We reply to every enquiry within one business day.",
  path: ROUTES.thankYou,
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 py-20 sm:py-28">
      <Aurora />
      <Container size="narrow">
        <CheckCircle2 className="mb-8 size-11 text-accent-300" aria-hidden="true" strokeWidth={1.6} />
        <Suspense fallback={<ThankYouText form="contact" />}>
          <ThankYouMessage />
        </Suspense>
        <p className="mt-8 text-[15px] text-slate-300">
          Need to add something? Email{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold text-white underline underline-offset-4">
            {siteConfig.contact.email}
          </a>
          .
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={ROUTES.seo} arrow>
            How SEO & AI Search works
          </ButtonLink>
          <ButtonLink href={ROUTES.insights} variant="secondary-dark">
            Read our insights
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
