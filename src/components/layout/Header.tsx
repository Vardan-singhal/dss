"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { Logo } from "./Logo";
import { ButtonLink } from "../ui/ButtonLink";
import { NotchCorner } from "../ui/NotchCorner";
import { PRECISE_EASE } from "../ui/MotionPrimitives";
import { categories, categoryHref, getProductsByCategory } from "@/lib/products";
import { mainNav } from "@/lib/site";

const thumbShapes = [
  "shape-leaf-md",
  "shape-leaf-md-flip",
  "rounded-[28px]",
  "rounded-t-[999px] rounded-b-[22px]",
  "shape-leaf-md",
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProducts, setMobileProducts] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMega(false);
        setMobileOpen(false);
        setMobileProducts(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const closeAll = () => {
    setMega(false);
    setMobileOpen(false);
    setMobileProducts(false);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const pillTarget = hoveredNav ?? (mega ? "/products" : mainNav.find((n) => isActive(n.href))?.href ?? null);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="relative w-full">
        <div
          className={`relative grid h-28 grid-cols-[auto_minmax(0,1fr)_auto] grid-rows-[44px_40px] items-center gap-x-2 gap-y-2 border-b px-3 py-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:flex sm:h-16 sm:justify-between sm:gap-3 sm:px-4 sm:py-0 lg:h-[68px] lg:gap-4 lg:px-6 ${
            scrolled || mega || mobileOpen
              ? "border-ocean/20 bg-white/94 shadow-[0_22px_50px_-24px_rgba(16,8,120,0.36)] backdrop-blur-xl"
              : "border-line/85 bg-white/88 shadow-[0_12px_32px_-26px_rgba(16,8,120,0.28)] backdrop-blur-md"
          }`}
        >
          <Link href="/" aria-label="DSS home" onClick={closeAll} className="inline-flex shrink-0 items-center">
            <Logo className="!top-0 [&_img]:w-24 min-[360px]:[&_img]:w-28 sm:[&_img]:w-32 lg:[&_img]:w-36" />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden h-full before:col-start-1 before:row-start-1 before:my-3 before:rounded-full before:bg-mist/70 xl:grid"
            onPointerLeave={() => setHoveredNav(null)}
          >
            <ul className="col-start-1 row-start-1 flex h-full items-center gap-1 px-1 2xl:gap-3">
              {mainNav.map((item) => {
                const active = pillTarget === item.href;
                const hasDropdown = "mega" in item && item.mega;

                return (
                  <li
                    key={item.label}
                    className="flex h-full items-center"
                    onPointerEnter={(event) => {
                      if (event.pointerType === "touch") return;
                      setHoveredNav(item.href);
                      setMega(hasDropdown);
                    }}
                    onPointerLeave={(event) => {
                      if (hasDropdown && !event.currentTarget.contains(document.activeElement)) setMega(false);
                    }}
                    onBlur={(event) => {
                      if (hasDropdown && !event.currentTarget.contains(event.relatedTarget)) setMega(false);
                    }}
                    onKeyDown={(event) => {
                      if (!hasDropdown || event.key !== "Escape" || !mega) return;
                      event.currentTarget.querySelector("a")?.focus();
                      setMega(false);
                    }}
                  >
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      aria-expanded={hasDropdown ? mega : undefined}
                      aria-controls={hasDropdown && mega ? "mega-menu" : undefined}
                      onClick={closeAll}
                      onFocus={(event) => {
                        if (hasDropdown && event.currentTarget.matches(":focus-visible")) setMega(true);
                      }}
                      className={`relative z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[14px] font-medium whitespace-nowrap transition-colors duration-300 ${
                        active || isActive(item.href) ? "text-navy" : "text-body hover:text-navy"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="header-nav-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_6px_18px_-8px_rgba(16,8,120,0.35)]"
                        />
                      )}
                      {item.label}
                      {hasDropdown && (
                        <ChevronDown
                          className={`size-3.5 text-royal transition-transform duration-300 ${mega ? "rotate-180" : ""}`}
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                    {hasDropdown && <ProductsDropdown open={mega} onNavigate={closeAll} />}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="contents sm:flex sm:min-w-0 sm:items-center sm:gap-2">
            <ButtonLink
              href="/contact#business-enquiry"
              size="sm"
              variant="gradient"
              arrow
              className="shrink-0 max-sm:justify-self-end max-sm:!px-3 max-sm:!text-[13px] max-sm:[&>span[aria-hidden]]:hidden"
              onClick={closeAll}
            >
              Request a Quote
            </ButtonLink>
            <button
              type="button"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-mist text-navy transition-colors hover:bg-navy hover:text-white xl:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => (mobileOpen ? closeAll() : setMobileOpen(true))}
            >
              {mobileOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
            <form action="/products" method="get" role="search" aria-label="Search products" onSubmit={closeAll} className="col-span-3 flex h-10 w-full min-w-0 items-center rounded-full border border-line bg-mist/70 transition-shadow focus-within:border-ocean focus-within:ring-2 focus-within:ring-cyan/20 sm:order-first sm:w-48 xl:w-40 2xl:w-52">
              <label htmlFor="navbar-search" className="sr-only">Search products or model numbers</label>
              <input
                id="navbar-search"
                name="q"
                type="search"
                placeholder="Search products..."
                maxLength={120}
                className="h-full min-w-0 flex-1 rounded-l-full bg-transparent pl-3 text-sm text-navy outline-none placeholder:text-mute"
              />
              <button type="submit" aria-label="Search" className="mr-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean">
                <Search className="size-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>

        {/* Sculpted rounded mobile vault drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav"
              key="mobile"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.35, ease: PRECISE_EASE }}
              className="absolute inset-x-4 top-full mt-2 max-h-[calc(100dvh-132px)] overflow-y-auto overscroll-contain rounded-[36px] border border-ocean/20 bg-white/98 p-5 shadow-[0_36px_72px_-28px_rgba(16,8,120,0.4)] backdrop-blur-xl sm:max-h-[calc(100dvh-84px)] xl:hidden"
            >
              <nav aria-label="Mobile">
                <ul className="flex flex-col gap-2">
                  {mainNav.map((item, idx) =>
                    "mega" in item && item.mega ? (
                      <motion.li
                        key={item.label}
                        initial={{ opacity: 0, x: -14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04, duration: 0.3 }}
                        className="rounded-[26px] bg-mist/75 px-4 py-1"
                      >
                        <div className="flex items-center gap-2">
                          <Link
                            href={item.href}
                            onClick={closeAll}
                            aria-current={pathname === item.href ? "page" : undefined}
                            className="flex-1 py-3.5 font-sans text-[16px] font-bold text-navy"
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            aria-label="Product categories"
                            aria-expanded={mobileProducts}
                            aria-controls={mobileProducts ? "mobile-products" : undefined}
                            onClick={() => setMobileProducts((v) => !v)}
                            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-royal"
                          >
                            <ChevronDown
                              className={`size-4 transition-transform duration-300 ${mobileProducts ? "rotate-180" : ""}`}
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                        <AnimatePresence>
                          {mobileProducts && (
                            <motion.ul
                              id="mobile-products"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3, ease: PRECISE_EASE }}
                              className="flex flex-col gap-1.5 overflow-hidden pb-3"
                            >
                              {categories.map((category) => (
                                <li key={category.slug}>
                                  <Link
                                    href={categoryHref(category.slug)}
                                    onClick={closeAll}
                                    className="flex items-center justify-between rounded-full bg-white px-4 py-2.5 text-[14.5px] font-medium text-navy transition-colors hover:text-royal"
                                  >
                                    {category.name}
                                    <ArrowUpRight className="size-3.5 text-ocean" aria-hidden="true" />
                                  </Link>
                                </li>
                              ))}
                              <li>
                                <Link
                                  href="/products"
                                  onClick={closeAll}
                                  className="block rounded-full bg-navy px-4 py-2.5 text-center text-[14px] font-semibold text-white"
                                >
                                  View all products
                                </Link>
                              </li>
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </motion.li>
                    ) : (
                      <motion.li
                        key={item.label}
                        initial={{ opacity: 0, x: -14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04, duration: 0.3 }}
                      >
                        <Link
                          href={item.href}
                          onClick={closeAll}
                          aria-current={isActive(item.href) ? "page" : undefined}
                          className={`flex items-center justify-between rounded-full px-5 py-3.5 font-sans text-[16px] font-bold transition-colors ${
                            isActive(item.href) ? "bg-navy text-white" : "bg-mist/70 text-navy hover:bg-haze"
                          }`}
                        >
                          {item.label}
                          <ArrowUpRight className="size-4 text-cyan" aria-hidden="true" />
                        </Link>
                      </motion.li>
                    ),
                  )}
                </ul>
                <ButtonLink
                  href="/contact#business-enquiry"
                  variant="gradient"
                  arrow
                  onClick={closeAll}
                  className="mt-5 w-full justify-between pl-6"
                >
                  Request a Quote
                </ButtonLink>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

function ProductsDropdown({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mega-menu"
          key="mega"
          initial={{ opacity: 0, y: -14, clipPath: "inset(0 0 18% 0 round 42px)" }}
          animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0 round 42px)" }}
          exit={{ opacity: 0, y: -10, pointerEvents: "none", clipPath: "inset(0 0 16% 0 round 42px)" }}
          transition={{ duration: 0.4, ease: PRECISE_EASE }}
          className="absolute inset-x-0 top-full z-20 hidden xl:block"
        >
          <div className="grid grid-cols-12 gap-7 rounded-[42px] border border-ocean/15 bg-white/98 p-7 shadow-[0_44px_88px_-32px_rgba(16,8,120,0.38)] backdrop-blur-xl">
            <Link
              href="/products"
              onClick={onNavigate}
              className="group relative col-span-3 flex flex-col justify-between overflow-hidden rounded-bl-[56px] rounded-br-none rounded-tl-[56px] rounded-tr-[22px] bg-brand p-7 text-white"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 size-44 rounded-full border border-white/20"
              />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                  Portfolio
                </span>
                <p className="mt-5 font-display text-[22px] font-bold leading-snug">
                  Five sculpted fixture families.
                </p>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/80">
                  Browse series, filter specifications, and send B2B product enquiries.
                </p>
              </div>
              <p className="relative mt-8 text-[13px] font-semibold tracking-wide text-white/90">
                Explore all products
              </p>
              <NotchCorner corner="bottom-right" fill="#ffffff" fillet={22} className="rounded-tl-[26px] pl-2.5 pt-2.5">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-navy text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-cyan group-hover:text-navy">
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </NotchCorner>
            </Link>

            <ul className="col-span-9 grid grid-cols-5 gap-5">
              {categories.map((category, idx) => (
                <motion.li
                  key={category.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.36, ease: PRECISE_EASE }}
                >
                  <Link
                    href={categoryHref(category.slug)}
                    onClick={onNavigate}
                    className="group flex h-full flex-col"
                  >
                    <div
                      className={`relative aspect-[4/3.6] overflow-hidden bg-surface-lens transition-shadow duration-500 group-hover:shadow-[0_18px_36px_-22px_rgba(3,69,184,0.55)] ${thumbShapes[idx]}`}
                    >
                      <img
                        src={category.image}
                        alt=""
                        loading="lazy"
                        className="blend-fixture h-full w-full object-contain p-3.5 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-108"
                      />
                    </div>
                    <p className="mt-3.5 font-display text-[14.5px] font-bold leading-snug text-navy transition-colors group-hover:text-royal">
                      {category.name}
                    </p>
                    <p className="mt-1 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-mute">
                      {getProductsByCategory(category.slug).length} listed
                    </p>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
