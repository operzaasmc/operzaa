import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";

/** Shared layout for the privacy policy and terms of service. */
export function LegalPage({
  title,
  path,
  updated,
  intro,
  children,
}: {
  title: string;
  path: string;
  updated: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHero breadcrumbs={[{ name: title, path }]} eyebrow="Legal" title={title} lead={intro} />
      <Container size="narrow" className="py-16 sm:py-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">Last updated {updated}</p>
        <div className="article-body mt-8">{children}</div>
      </Container>
    </>
  );
}
