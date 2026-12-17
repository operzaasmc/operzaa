import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { ThankYouContent } from "@/components/ThankYouContent";

export const metadata = buildMetadata({
  title: "Thank you",
  description: "Thanks for getting in touch with OPERZAA. We reply within one business day.",
  path: "/thank-you/",
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <section className="section">
      <div className="container-x max-w-3xl">
        <ThankYouContent />
        <div className="mt-12 border-t border-line pt-8">
          <p className="text-[15px] text-slate-ink">While you wait, you might find these useful:</p>
          <ul className="mt-4 flex flex-wrap gap-3">
            <li><Link href="/services/seo-ai-search-optimization/" className="btn btn-outline btn-sm">SEO &amp; AI Search</Link></li>
            <li><Link href="/pricing/" className="btn btn-outline btn-sm">Pricing</Link></li>
            <li><Link href="/insights/" className="btn btn-outline btn-sm">Insights</Link></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
