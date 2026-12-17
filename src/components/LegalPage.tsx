import type { ReactNode } from "react";
import { PageHero } from "./ui";

export function LegalPage({ title, updated, intro, path, children }: { title: string; updated: string; intro: string; path: string; children: ReactNode }) {
  return (
    <>
      <PageHero dark={false} eyebrow="Legal" title={title} lede={`Last updated ${updated}. ${intro}`} crumbs={[{ name: title, path }]} />
      <section className="section-tight">
        <div className="container-x">
          <div className="prose-oz max-w-[760px]">{children}</div>
        </div>
      </section>
    </>
  );
}
