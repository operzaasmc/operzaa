"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, Sparkles, X } from "lucide-react";
import { Logo } from "./Logo";
import { primaryNav, ctas } from "@/content/site";
import { divisions, seoService } from "@/content/services";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const servicesRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change.
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Lock page scroll while the mobile menu is open; close on Escape.
  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  // Close the services panel when focus or a click leaves it.
  useEffect(() => {
    if (!servicesOpen) return;
    const onDown = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) setServicesOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [servicesOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  const openNow = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const closeSoon = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 140);
  };

  return (
    <>
    <header
      className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-[border-color,box-shadow] duration-300 supports-[backdrop-filter]:bg-white/80 ${
        scrolled ? "border-line shadow-[0_8px_24px_-20px_rgba(10,16,32,0.4)]" : "border-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className="container-x flex h-[72px] items-center gap-6">
        <Link href="/" aria-label="OPERZAA home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) =>
              item.label === "Services" ? (
                <li key={item.href} ref={servicesRef} className="relative" onMouseEnter={openNow} onMouseLeave={closeSoon}>
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="services-menu"
                    onClick={() => setServicesOpen((v) => !v)}
                    className={`flex items-center gap-1 rounded px-3 py-2 text-[15px] font-medium transition-colors hover:text-ink ${
                      isActive("/services/") ? "text-ink" : "text-slate-ink"
                    }`}
                  >
                    Services
                    <ChevronDown className={`size-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} aria-hidden />
                  </button>
                  <div
                    id="services-menu"
                    className={`absolute top-full left-1/2 w-[760px] -translate-x-1/2 pt-3 transition-[opacity,transform] duration-200 ${
                      servicesOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                    }`}
                  >
                    <div className="grid grid-cols-[1.35fr_1fr] overflow-hidden rounded-[var(--radius-card)] border border-line bg-white shadow-[0_30px_60px_-30px_rgba(10,16,32,0.45)]">
                      <ul className="grid gap-1 p-3">
                        {divisions.map((d) => (
                          <li key={d.slug}>
                            <Link href={`/services/${d.slug}/`} className="group flex gap-3.5 rounded p-3 transition-colors hover:bg-paper">
                              <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded bg-paper text-ink transition-colors group-hover:bg-ink group-hover:text-white">
                                <d.icon className="size-[18px]" aria-hidden />
                              </span>
                              <span>
                                <span className="block text-[15px] font-semibold text-ink">
                                  <span className="mr-2 font-mono text-[11px] text-mist">{d.number}</span>
                                  {d.name}
                                </span>
                                <span className="mt-0.5 block text-[13.5px] leading-snug text-slate-ink">{d.summary}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-col justify-between bg-ink p-6 text-white">
                        <div>
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] text-signal uppercase">
                            <Sparkles className="size-3.5" aria-hidden /> Flagship service
                          </span>
                          <p className="mt-3 text-[20px] leading-tight font-semibold">SEO &amp; AI Search Optimization</p>
                          <p className="mt-2 text-[14px] leading-relaxed text-[#b5bdcc]">
                            Be found in Google and referenced in AI answers from ChatGPT, Perplexity and Google AI features.
                          </p>
                        </div>
                        <div className="mt-6 grid gap-3">
                          <Link href={seoService.href} className="link-arrow text-[14px] text-white hover:text-signal">
                            Explore the service <ArrowRight className="size-4" aria-hidden />
                          </Link>
                          <Link href="/services/" className="text-[14px] text-[#b5bdcc] hover:text-white">
                            All services overview
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) && item.href !== "/" ? "page" : undefined}
                    className={`relative rounded px-3 py-2 text-[15px] font-medium transition-colors hover:text-ink ${
                      isActive(item.href) ? "text-ink" : "text-slate-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <Link href={ctas.discovery.href} className="btn btn-primary btn-sm ml-auto hidden sm:inline-flex lg:ml-2">
          {ctas.discovery.label}
        </Link>
        {/* Phones: a short label so the button fits beside the logo and menu toggle. */}
        <Link
          href={ctas.discovery.href}
          className={`btn btn-primary ml-auto min-h-9 px-2.5 text-[13px] whitespace-nowrap min-[360px]:px-3 min-[360px]:text-[13.5px] sm:hidden ${mobileOpen ? "invisible" : ""}`}
          tabIndex={mobileOpen ? -1 : undefined}
        >
          Book a call
        </Link>

        <button
          type="button"
          className="-mr-2 ml-1 flex size-11 items-center justify-center rounded text-ink sm:ml-0 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
        </button>
      </div>
    </header>

      {/* Mobile menu: kept outside <header> because its backdrop-filter would trap a fixed child. */}
      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        className="fixed inset-x-0 top-[72px] bottom-0 z-[45] overflow-y-auto border-t border-line bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="container-x py-6">
          <ul className="divide-y divide-line">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="flex items-center justify-between py-4 text-[19px] font-semibold text-ink">
                  {item.label}
                  <ArrowRight className="size-4 text-mist" aria-hidden />
                </Link>
                {item.label === "Services" && (
                  <ul className="-mt-1 mb-4 grid gap-1 pl-1">
                    <li>
                      <Link href={seoService.href} className="flex items-center gap-2 py-2 text-[15.5px] text-slate-ink">
                        <Sparkles className="size-4 text-signal-ink" aria-hidden /> SEO &amp; AI Search Optimization
                      </Link>
                    </li>
                    {divisions.map((d) => (
                      <li key={d.slug}>
                        <Link href={`/services/${d.slug}/`} className="flex items-center gap-2 py-2 text-[15.5px] text-slate-ink">
                          <d.icon className="size-4" aria-hidden /> {d.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <Link href={ctas.discovery.href} className="btn btn-primary w-full">
              {ctas.discovery.label}
            </Link>
            <Link href={ctas.assessment.href} className="btn btn-outline w-full">
              {ctas.assessment.label}
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
