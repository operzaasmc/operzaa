import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero, CtaButtons, CtaBand } from "@/components/ui";
import { industries } from "@/content/industries";

export const metadata = buildMetadata({
  title: "Industries We Serve",
  description:
    "How OPERZAA helps SaaS, real estate, professional services, clinics, e-commerce and local businesses grow with SEO, AI search and better operations.",
  path: "/industries/",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={<>Growth strategies shaped by <span className="serif-accent text-signal">how your buyers decide.</span></>}
        lede="Search behaviour, competition and sales cycles differ by sector. We adapt our SEO, AI search and operations work to the realities of your market."
        crumbs={[{ name: "Industries", path: "/industries/" }]}
      >
        <CtaButtons dark />
      </PageHero>

      <section className="section">
        <div className="container-x grid gap-4 md:grid-cols-2">
          {industries.map((ind) => (
            <Link key={ind.slug} href={`/industries/${ind.slug}/`} className="group card card-hover flex flex-col p-8 sm:p-10" data-reveal>
              <div className="flex items-start justify-between">
                <span className="flex size-12 items-center justify-center rounded bg-paper text-ink transition-colors group-hover:bg-ink group-hover:text-white">
                  <ind.icon className="size-6" aria-hidden />
                </span>
                <ArrowUpRight className="size-5 text-mist transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" aria-hidden />
              </div>
              <h2 className="mt-8 text-[26px] leading-tight">{ind.name}</h2>
              <p className="mt-3 text-[16px] text-slate-ink">{ind.summary}</p>
              <ul className="mt-6 flex flex-wrap gap-2 text-[13px] text-slate-ink">
                {ind.challenges.slice(0, 3).map((c) => (
                  <li key={c.title} className="rounded-sm border border-line px-2.5 py-1">
                    {c.title}
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
        <div className="container-x mt-12">
          <p className="max-w-2xl text-[15.5px] text-slate-ink">
            Don&apos;t see your industry? Our methods apply to most businesses that win customers online.{" "}
            <Link href="/contact/" className="font-semibold text-ink underline decoration-signal decoration-2 underline-offset-4">
              Tell us about yours
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
