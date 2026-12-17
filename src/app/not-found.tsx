import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: { absolute: "Page not found | OPERZAA" }, robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x max-w-3xl">
        <p className="font-mono text-[13px] tracking-[0.14em] text-signal-ink uppercase">Error 404</p>
        <h1 className="t-1 mt-4">This page couldn&apos;t be found.</h1>
        <p className="lede mt-5">It may have moved when we rebuilt the site. These pages are a good place to start:</p>
        <ul className="mt-8 flex flex-wrap gap-3">
          <li><Link href="/" className="btn btn-dark">Home</Link></li>
          <li><Link href="/services/" className="btn btn-outline">Services</Link></li>
          <li><Link href="/pricing/" className="btn btn-outline">Pricing</Link></li>
          <li><Link href="/contact/" className="btn btn-outline">Contact</Link></li>
        </ul>
      </div>
    </section>
  );
}
