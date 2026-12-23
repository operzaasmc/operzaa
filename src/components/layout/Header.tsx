"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, ScanSearch, Sparkles, X } from "lucide-react";
import { Logo } from "./Logo";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { mainNav, PRIMARY_CTA, ROUTES, SECONDARY_CTA, type NavItem } from "@/content/navigation";
import { divisions } from "@/content/services";
import { industries } from "@/content/industries";
import { divisionHue, hueStyles } from "@/lib/hues";
import { cn } from "@/lib/utils";

type MenuKey = NonNullable<NavItem["menu"]>;

export function Header() {
  // Page addresses end in a slash; nav hrefs don't. Compare without it.
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const headerRef = useRef<HTMLElement>(null);
  // How the open dropdown was opened. A mouse (or a tap on a touch screen) fires
  // the hover handler just before the click, so a click on a menu the pointer has
  // just opened keeps it open instead of toggling it shut.
  const openedBy = useRef<"hover" | "click" | null>(null);

  // Elevate header once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close everything on navigation.
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  }, [pathname]);

  // While the mobile menu is open: lock page scroll, and make the page behind it
  // inert so keyboard and screen-reader focus can't wander behind the overlay.
  useEffect(() => {
    const behind = Array.from(document.querySelectorAll<HTMLElement>("body > main, body > footer"));
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    behind.forEach((el) => (el.inert = mobileOpen));
    return () => {
      document.body.style.overflow = "";
      behind.forEach((el) => (el.inert = false));
    };
  }, [mobileOpen]);

  // Escape and outside click close desktop dropdowns.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Keep Tab cycling inside the header (bar + menu) while the mobile menu is open.
      if (e.key === "Tab" && headerRef.current && document.getElementById("mobile-menu")?.hidden === false) {
        const items = Array.from(headerRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")).filter(
          (el) => el.offsetParent !== null && el.getAttribute("href") !== "#main", // skip link targets the inert page
        );
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
      if (e.key === "Escape") {
        // Return focus to whichever toggle opened the panel being closed.
        headerRef.current?.querySelector<HTMLElement>('[aria-controls][aria-expanded="true"]')?.focus();
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    // Keyboard users: close a dropdown once focus moves outside its toggle and panel.
    const onFocusIn = (e: FocusEvent) => {
      const t = e.target as HTMLElement;
      const panelId = t.closest<HTMLElement>('[id^="menu-"]')?.id;
      const controls = t.closest<HTMLElement>('[aria-controls^="menu-"]')?.getAttribute("aria-controls");
      setOpenMenu((cur) => (cur && (panelId === `menu-${cur}` || controls === `menu-${cur}`) ? cur : null));
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, []);

  const openNow = useCallback((key: MenuKey) => {
    window.clearTimeout(closeTimer.current);
    setOpenMenu(key);
  }, []);

  const closeSoon = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 140);
  }, []);

  /**
   * The dropdown panels sit after the header bar in the DOM, so keyboard focus is
   * moved explicitly: Tab/ArrowDown on an open toggle enters its panel; Tab from the
   * last link continues to the next header item; Shift+Tab from the first link
   * returns to the toggle.
   */
  const focusablesIn = (el: Element | null | undefined) =>
    el ? Array.from(el.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")) : [];

  const onToggleKeyDown = (key: MenuKey, expanded: boolean) => (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if ((e.key === "Tab" && !e.shiftKey && expanded) || e.key === "ArrowDown") {
      e.preventDefault();
      // A just-opened panel stays visibility:hidden for a frame or two while it
      // animates in, so retry briefly until focus lands.
      const focusFirst = (attempt = 0) => {
        const first = focusablesIn(document.getElementById(`menu-${key}`))[0];
        first?.focus();
        if (first && document.activeElement !== first && attempt < 20) requestAnimationFrame(() => focusFirst(attempt + 1));
      };
      if (!expanded) openNow(key);
      focusFirst();
    }
  };

  const onPanelKeyDown = (key: MenuKey) => (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab") return;
    const items = focusablesIn(e.currentTarget);
    const toggle = headerRef.current?.querySelector<HTMLElement>(`[aria-controls="menu-${key}"]`);
    if (e.shiftKey && document.activeElement === items[0]) {
      e.preventDefault();
      toggle?.focus();
    } else if (!e.shiftKey && document.activeElement === items[items.length - 1]) {
      e.preventDefault();
      setOpenMenu(null);
      const navItems = focusablesIn(headerRef.current?.querySelector('nav[aria-label="Main"]'));
      const next = toggle ? navItems[navItems.indexOf(toggle) + 1] : undefined;
      (next ?? toggle)?.focus();
    }
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  const elevated = scrolled || mobileOpen || openMenu !== null;

  return (
    <header
      ref={headerRef}
      // Any link click inside the header (including same-page anchors) closes open menus.
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) {
          setOpenMenu(null);
          setMobileOpen(false);
        }
      }}
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300",
        elevated ? "border-white/10 bg-navy-950/90 backdrop-blur-xl backdrop-saturate-150" : "border-transparent bg-navy-950",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy-950"
      >
        Skip to main content
      </a>

      <Container className="flex h-16 items-center justify-between gap-6 lg:h-[72px]">
        <Logo tone="dark" />

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-0.5 xl:gap-1">
            {mainNav.map((item) => {
              const active = isActive(item.href);
              if (item.menu) {
                const key = item.menu;
                const expanded = openMenu === key;
                return (
                  <li
                    key={item.href}
                    onMouseEnter={() => {
                      if (!expanded) openedBy.current = "hover";
                      openNow(key);
                    }}
                    onMouseLeave={closeSoon}
                  >
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`menu-${key}`}
                      onClick={() => {
                        if (expanded && openedBy.current === "hover") {
                          openedBy.current = "click"; // keep it open; the next click closes it
                        } else if (expanded) {
                          setOpenMenu(null);
                        } else {
                          openedBy.current = "click";
                          openNow(key);
                        }
                      }}
                      onKeyDown={onToggleKeyDown(key, expanded)}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                        active || expanded ? "text-white" : "text-slate-300 hover:text-white",
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={cn("size-3.5 opacity-70 transition-transform duration-200", expanded && "rotate-180")}
                      />
                    </button>
                  </li>
                );
              }
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      active ? "text-white" : "text-slate-300 hover:text-white",
                    )}
                  >
                    {item.label}
                    {active && (
                      <span aria-hidden="true" className="absolute inset-x-3 -bottom-[1px] h-px bg-accent-400" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href={PRIMARY_CTA.href} size="sm" className="max-sm:hidden">
            {PRIMARY_CTA.label}
          </ButtonLink>
          <ButtonLink href={PRIMARY_CTA.href} size="sm" className="max-[359px]:hidden sm:hidden">
            Book a call
          </ButtonLink>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {/* ── Desktop dropdown panels ── */}
      <div
        id="menu-services"
        onKeyDown={onPanelKeyDown("services")}
        onMouseEnter={() => openNow("services")}
        onMouseLeave={closeSoon}
        className={cn(
          "absolute inset-x-0 top-full hidden border-b border-white/10 bg-navy-950 shadow-2xl shadow-black/40 lg:block",
          "transition-[opacity,transform,visibility] duration-200",
          openMenu === "services" ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <Container className="grid grid-cols-12 gap-8 py-8">
          <div className="col-span-8">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">Our four divisions</p>
            <ul className="grid grid-cols-2 gap-2">
              {divisions.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={d.href}
                    className="group flex gap-4 rounded-lg border border-transparent p-4 transition-colors hover:border-white/10 hover:bg-white/[0.04]"
                  >
                    <span
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-lg",
                        hueStyles[divisionHue(d.slug)].tileDark,
                      )}
                    >
                      <d.icon className="size-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="flex items-center gap-2 text-sm font-semibold text-white">
                        {d.name}
                        {d.badge && (
                          <span className="rounded bg-accent-500/15 px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-accent-300">
                            {d.badge}
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block text-[13px] leading-snug text-slate-400">{d.tagline}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={ROUTES.services}
              className="mt-4 inline-flex items-center gap-1.5 px-4 text-sm font-semibold text-accent-300 hover:text-white"
            >
              Explore all services <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="col-span-4 flex flex-col gap-3">
            <Link
              href={ROUTES.seo}
              className="group relative isolate flex-1 overflow-hidden rounded-xl border border-accent-400/25 bg-gradient-to-br from-navy-800 to-navy-900 p-6"
            >
              <span
                aria-hidden="true"
                className="absolute -right-12 -top-12 -z-10 size-40 rounded-full bg-gradient-to-br from-accent-500/40 to-iris-500/30 blur-2xl transition-opacity duration-300 group-hover:opacity-80"
              />
              <Sparkles className="size-5 text-accent-300" aria-hidden="true" />
              <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.18em] text-accent-300">Visibility spotlight</p>
              <p className="mt-2 font-display text-lg font-semibold text-white">SEO & AI Search Optimization</p>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-400">
                Be discoverable in search and accurately represented in AI-powered answers.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
            <Link
              href={SECONDARY_CTA.href}
              className="flex items-center gap-3 rounded-xl border border-white/10 p-4 text-sm font-semibold text-white transition-colors hover:bg-white/[0.04]"
            >
              <ScanSearch className="size-5 text-accent-300" aria-hidden="true" />
              Free visibility assessment
            </Link>
          </div>
        </Container>
      </div>

      <div
        id="menu-industries"
        onKeyDown={onPanelKeyDown("industries")}
        onMouseEnter={() => openNow("industries")}
        onMouseLeave={closeSoon}
        className={cn(
          "absolute inset-x-0 top-full hidden border-b border-white/10 bg-navy-950 shadow-2xl shadow-black/40 lg:block",
          "transition-[opacity,transform,visibility] duration-200",
          openMenu === "industries" ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <Container className="py-8">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">Industries we serve</p>
          <ul className="grid grid-cols-3 gap-2">
            {industries.map((ind) => (
              <li key={ind.slug}>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="flex gap-4 rounded-lg border border-transparent p-4 transition-colors hover:border-white/10 hover:bg-white/[0.04]"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-accent-300">
                    <ind.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-white">{ind.name}</span>
                    <span className="mt-1 block text-[13px] leading-snug text-slate-400">{ind.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={ROUTES.industries}
            className="mt-4 inline-flex items-center gap-1.5 px-4 text-sm font-semibold text-accent-300 hover:text-white"
          >
            View all industries <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Container>
      </div>

      {/* ── Mobile menu ── */}
      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-navy-950 lg:hidden"
      >
        <Container className="flex min-h-full flex-col py-6">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-white/10">
              {mainNav.map((item) => {
                if (item.menu) {
                  const key = item.menu;
                  const expanded = mobileSection === key;
                  const children =
                    key === "services"
                      ? [
                          { label: "All services", href: ROUTES.services },
                          ...divisions.map((d) => ({ label: d.name, href: d.href })),
                          { label: "SEO & AI Search Optimization", href: ROUTES.seo },
                        ]
                      : [
                          { label: "All industries", href: ROUTES.industries },
                          ...industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}` })),
                        ];
                  return (
                    <li key={item.href}>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={`mobile-menu-${key}`}
                        onClick={() => setMobileSection(expanded ? null : key)}
                        className="flex w-full items-center justify-between py-4 text-left text-lg font-semibold text-white"
                      >
                        {item.label}
                        <ChevronDown
                          aria-hidden="true"
                          className={cn("size-5 text-slate-400 transition-transform", expanded && "rotate-180")}
                        />
                      </button>
                      {/* Always rendered (hidden when collapsed) so aria-controls points at a real element. */}
                      <ul id={`mobile-menu-${key}`} hidden={!expanded} className="mb-4 space-y-1 border-l border-white/10 pl-4">
                          {children.map((c) => (
                            <li key={c.href}>
                              <Link
                                href={c.href}
                                className={cn(
                                  "block rounded-md py-2 text-[15px]",
                                  pathname === c.href ? "text-accent-300" : "text-slate-300 hover:text-white",
                                )}
                              >
                                {c.label}
                              </Link>
                            </li>
                          ))}
                      </ul>
                    </li>
                  );
                }
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "block py-4 text-lg font-semibold",
                        isActive(item.href) ? "text-accent-300" : "text-white",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mt-auto grid gap-3 pt-8">
            <ButtonLink href={PRIMARY_CTA.href} size="lg" arrow>
              {PRIMARY_CTA.label}
            </ButtonLink>
            <ButtonLink href={SECONDARY_CTA.href} size="lg" variant="secondary-dark">
              {SECONDARY_CTA.label}
            </ButtonLink>
          </div>
        </Container>
      </div>
    </header>
  );
}
