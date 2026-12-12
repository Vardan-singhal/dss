import Link from "next/link";
import { ArrowUpRight, Download, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Logo } from "./Logo";
import { Reveal } from "../ui/Reveal";
import { categories, categoryHref } from "@/lib/products";
import { company, footerNav } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  const linkClass =
    "group inline-flex items-center gap-1.5 text-[14.5px] text-white/72 transition-all duration-300 hover:translate-x-1 hover:text-cyan";

  return (
    <footer className="relative mt-10 overflow-hidden rounded-t-[44px] bg-navy text-white/75 lg:mt-16 lg:rounded-t-[88px]">
      {/* Luminous curved rim highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[12%] top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-cyan/80 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(0,185,237,0.16),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-44 -left-32 size-[460px] rounded-full bg-[radial-gradient(closest-side,rgba(3,69,184,0.28),transparent)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-technical-dark opacity-45" />

      <div className="container-dss relative pb-8 pt-12 lg:pt-16">
        <Reveal className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-7 max-w-sm text-[clamp(14px,1.02vw,16px)] leading-[1.5] text-white/70">{company.description}</p>
            <p className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-cyan/25 bg-white/[0.06] px-4 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85">
              <ShieldCheck className="size-4 shrink-0 text-cyan" aria-hidden="true" />
              ISO 9001:2015 · IP66 · CE
            </p>
            <div className="mt-7">
              <Link
                href={company.catalogueHref}
                download
                className="group inline-flex items-center gap-3 rounded-full border border-cyan/45 bg-white/[0.06] py-2 pl-6 pr-2 text-[14px] font-semibold text-white transition-all duration-300 hover:border-cyan hover:bg-cyan hover:text-navy"
              >
                <span>Download Catalogue</span>
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-cyan text-navy transition-transform duration-300 group-hover:scale-95 group-hover:bg-navy group-hover:text-white">
                  <Download className="size-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
            <nav aria-label="Footer quick links">
              <p className="eyebrow !text-cyan">Company</p>
              <ul className="mt-6 flex flex-col gap-3.5">
                <li>
                  <Link href="/" className={linkClass}>
                    Home
                  </Link>
                </li>
                {footerNav.company.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Footer product categories">
              <p className="eyebrow !text-cyan">Products</p>
              <ul className="mt-6 flex flex-col gap-3.5">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link href={categoryHref(c.slug)} className={linkClass}>
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Footer manufacturing links" className="col-span-2 sm:col-span-1">
              <p className="eyebrow !text-cyan">Capabilities</p>
              <ul className="mt-6 flex flex-col gap-3.5">
                {footerNav.manufacturing.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Sculpted non-rectangular contact capsule */}
          <div className="shape-leaf-md border border-white/12 bg-white/[0.05] p-7 backdrop-blur-sm lg:col-span-3">
            <p className="eyebrow !text-cyan">Head Office & Works</p>
            <ul className="mt-6 flex flex-col gap-4 text-[14.5px]">
              <li className="flex gap-3.5">
                <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-cyan/15 text-cyan">
                  <MapPin className="size-4" aria-hidden="true" />
                </span>
                <span className="leading-snug text-white/80">
                  {company.address.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex items-center gap-3.5">
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-cyan/15 text-cyan">
                  <Phone className="size-4" aria-hidden="true" />
                </span>
                <a href={company.phone.href} className="font-medium text-white transition-colors hover:text-cyan">
                  {company.phone.display}
                </a>
              </li>
              <li className="flex items-center gap-3.5">
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-cyan/15 text-cyan">
                  <Mail className="size-4" aria-hidden="true" />
                </span>
                <Link
                  href="/contact#business-enquiry"
                  className="inline-flex items-center gap-1 font-medium text-white transition-colors hover:text-cyan"
                >
                  Send an enquiry
                  <ArrowUpRight className="size-3.5 text-cyan" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </Reveal>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-full border border-white/12 bg-white/[0.04] px-7 py-4 text-[13.5px] text-white/60 sm:flex-row">
          <p>© {year} {company.legalName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-cyan">
              Privacy Policy
            </Link>
            <a href="#main" className="inline-flex items-center gap-1 text-cyan transition-opacity hover:opacity-80">
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
