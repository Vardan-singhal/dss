import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Droplet, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Logo } from "./Logo";
import { FooterNewsletter } from "./FooterNewsletter";
import { StaggerArc, StaggerArcItem } from "../ui/MotionPrimitives";
import { categories, categoryHref } from "@/lib/products";
import { company, footerNav } from "@/lib/site";
import styles from "./Footer.module.css";

export function Footer() {
  const year = new Date().getFullYear();
  const linkClass =
    "group inline-flex items-center gap-1.5 text-[13.5px] leading-snug text-white/80 transition-all duration-200 hover:translate-x-1 hover:text-[#25d3ff]";
  const socialLinkClass =
    "inline-flex size-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.03] text-white/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00c4ff] hover:bg-[#00c4ff]/15 hover:text-[#25d3ff]";

  return (
    <footer className={`relative z-[2] overflow-hidden bg-transparent text-white/80 ${styles.footer}`}>
      {/* Top undulating wave edge transitioning seamlessly into the deep-navy footer surface */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 h-[var(--footer-wave-height)] w-full"
      >
        <defs>
          <linearGradient id="footerWaveFill" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#060452" />
            <stop offset="32%" stopColor="#08076a" />
            <stop offset="56%" stopColor="#0a0b75" />
            <stop offset="82%" stopColor="#06065c" />
            <stop offset="100%" stopColor="#040347" />
          </linearGradient>
          <linearGradient id="footerWaveRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7a57ff" stopOpacity="0.9" />
            <stop offset="22%" stopColor="#2679ff" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#32dcff" stopOpacity="0.95" />
            <stop offset="78%" stopColor="#00b7ff" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#2a7cff" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="footerWaveMist" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#684aff" stopOpacity="0.16" />
            <stop offset="52%" stopColor="#35ccff" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#288cff" stopOpacity="0.2" />
          </linearGradient>
          <filter id="footerWaveRimBlur" x="-5%" y="-30%" width="110%" height="180%">
            <feGaussianBlur stdDeviation="5.5" />
          </filter>
        </defs>

        {/* Soft luminous mist above the wave ridge */}
        <path
          d="M0,22 C115,52 185,96 285,96 C445,96 595,18 820,16 C995,14 1070,88 1185,88 C1285,88 1368,30 1440,10 L1440,120 L0,120 Z"
          fill="url(#footerWaveMist)"
        />
        {/* Luminous outer glow along the wave curve */}
        <path
          d="M0,28 C115,58 185,104 285,104 C445,104 595,28 820,24 C995,21 1070,96 1185,96 C1285,96 1368,38 1440,16"
          fill="none"
          stroke="url(#footerWaveRim)"
          strokeWidth="9"
          filter="url(#footerWaveRimBlur)"
          className={styles.waveGlowPath}
        />
        {/* Main dark navy footer wave body */}
        <path
          d="M0,28 C115,58 185,104 285,104 C445,104 595,28 820,24 C995,21 1070,96 1185,96 C1285,96 1368,38 1440,16 L1440,122 L0,122 Z"
          fill="url(#footerWaveFill)"
        />
        {/* Crisp top highlight rim */}
        <path
          d="M0,28 C115,58 185,104 285,104 C445,104 595,28 820,24 C995,21 1070,96 1185,96 C1285,96 1368,38 1440,16"
          fill="none"
          stroke="url(#footerWaveRim)"
          strokeWidth="2"
        />
        {/* Slow-moving gradient shimmer along the boundary */}
        <path
          d="M0,28 C115,58 185,104 285,104 C445,104 595,28 820,24 C995,21 1070,96 1185,96 C1285,96 1368,38 1440,16"
          fill="none"
          stroke="#32dcff"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.7"
          className={styles.waveShimmerPath}
        />
      </svg>

      {/* Lower footer surface matching the wave bottom edge with zero seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[calc(var(--footer-wave-height)-2px)]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 92% 84%, rgba(0, 128, 255, 0.22), transparent 44%), linear-gradient(180deg, rgba(2, 2, 36, 0) 0%, rgba(2, 2, 34, 0.48) 100%), linear-gradient(90deg, #060452 0%, #08076a 32%, #0a0b75 56%, #06065c 82%, #040347 100%)",
        }}
      />

      <div className="container-dss relative pb-6 pt-[clamp(84px,8.5vw,136px)] lg:pb-7">
        <StaggerArc stagger={0.07} className="grid grid-cols-1 items-start gap-9 lg:grid-cols-12 lg:gap-7 xl:gap-9">
          {/* Brand & Certifications Column */}
          <StaggerArcItem y={24} className="lg:col-span-4">
            <Logo tone="light" className="!top-0 [&_img]:w-[136px] sm:[&_img]:w-[148px]" />
            <p className="mt-3.5 font-display text-[17px] font-bold tracking-[-0.01em] text-white">
              {company.legalName} ({company.shortName})
            </p>
            <p className="mt-2 max-w-[345px] text-[13.5px] leading-[1.58] text-white/75">
              Based in Rai, Sonipat, we specialise in LED lighting fixtures and pressure die-casting components, with
              integrated in-house manufacturing from die casting and machining to finishing and inspection.
            </p>

            <div className="mt-4 inline-flex flex-wrap items-center gap-y-1.5 rounded-full border border-white/18 bg-white/[0.04] px-4 py-1.5 text-[12px] font-medium text-white/90">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-3.5 shrink-0 text-[#00c4ff]" aria-hidden="true" />
                <span>ISO 9001:2015</span>
              </span>
              <span className="mx-3 h-3.5 w-px bg-white/20" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
                <Droplet className="size-3.5 shrink-0 text-[#00c4ff]" aria-hidden="true" />
                <span>IP66</span>
              </span>
              <span className="mx-3 h-3.5 w-px bg-white/20" aria-hidden="true" />
              <svg viewBox="0 0 28 18" className="h-[13px] w-auto text-white" fill="none" aria-label="CE">
                <path d="M11 2.2A6.8 6.8 0 1 0 11 15.8" stroke="currentColor" strokeWidth="2.1" strokeLinecap="butt" />
                <path d="M25 2.2A6.8 6.8 0 1 0 25 15.8" stroke="currentColor" strokeWidth="2.1" strokeLinecap="butt" />
                <path d="M18.6 9H23.8" stroke="currentColor" strokeWidth="2.1" strokeLinecap="butt" />
              </svg>
            </div>
          </StaggerArcItem>

          {/* Navigation Columns */}
          <StaggerArcItem y={24} className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-7">
            <nav aria-label="Footer quick links">
              <p className="font-display text-[13px] font-bold uppercase tracking-[0.16em] text-white">Company</p>
              <span aria-hidden="true" className="mt-2 block h-[2px] w-7 rounded-full bg-[#00c4ff]" />
              <ul className="mt-4.5 flex flex-col gap-2.5">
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
              <p className="font-display text-[13px] font-bold uppercase tracking-[0.16em] text-white">Products</p>
              <span aria-hidden="true" className="mt-2 block h-[2px] w-7 rounded-full bg-[#00c4ff]" />
              <ul className="mt-4.5 flex flex-col gap-2.5">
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
              <p className="font-display text-[13px] font-bold uppercase tracking-[0.16em] text-white">Capabilities</p>
              <span aria-hidden="true" className="mt-2 block h-[2px] w-7 rounded-full bg-[#00c4ff]" />
              <ul className="mt-4.5 flex flex-col gap-2.5">
                {footerNav.manufacturing.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </StaggerArcItem>

          {/* Head Office & Works Glass Card */}
          <StaggerArcItem
            y={24}
            className="rounded-[24px] border border-[#2c7cff]/45 bg-gradient-to-br from-[#0e34b5]/40 via-[#081d78]/45 to-[#050d47]/65 p-5 shadow-[0_14px_38px_-12px_rgba(0,136,212,0.3),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md sm:p-6 lg:col-span-3"
          >
            <div className="flex items-start gap-3.5 pb-4">
              <MapPin className="mt-0.5 size-[18px] shrink-0 text-[#00c4ff]" aria-hidden="true" />
              <div>
                <p className="font-display text-[13px] font-bold uppercase tracking-[0.14em] text-white">
                  Head Office &amp; Works
                </p>
                <address className="mt-2 not-italic text-[13px] leading-[1.55] text-white/80">
                  <span className="block">{company.address.streetAddress.split(", Sector-38")[0]}</span>
                  <span className="block">Sector-38, Rai, {company.address.locality},</span>
                  <span className="block">
                    {company.address.region} {company.address.postalCode}, India
                  </span>
                </address>
              </div>
            </div>

            <div className="flex items-start gap-3.5 border-t border-white/12 py-3">
              <Phone className="mt-0.5 size-[17px] shrink-0 text-[#00c4ff]" aria-hidden="true" />
              <ul aria-label="Phone numbers" className="grid gap-1.5 text-[13.5px] font-semibold text-white">
                {company.officePhones.map(({ href, display }) => (
                  <li key={href}>
                    <a href={href} className="transition-colors hover:text-[#25d3ff]">{display}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-2.5 border-t border-white/12 pt-3 text-[13.5px] font-semibold text-white">
              <a
                href={`mailto:${company.email}`}
                className="inline-flex min-w-0 items-center gap-3.5 transition-colors hover:text-[#25d3ff]"
              >
                <Mail className="size-[17px] shrink-0 text-[#00c4ff]" aria-hidden="true" />
                <span className="wrap-anywhere">{company.email}</span>
              </a>
              <Link
                href="/contact#business-enquiry"
                className="group inline-flex items-center gap-3.5 transition-colors hover:text-[#25d3ff]"
              >
                <ArrowUpRight
                  className="size-[17px] shrink-0 text-[#00c4ff] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
                <span>Send an enquiry</span>
              </Link>
            </div>
          </StaggerArcItem>
        </StaggerArc>

        {/* Action, Newsletter & Social Row */}
        <div className="mt-8 flex flex-col gap-5 lg:mt-9 xl:flex-row xl:items-center xl:justify-between xl:gap-5">
          <div className="shrink-0">
            <Link
              href={company.catalogueHref}
              download
              className="group inline-flex items-center gap-3.5 rounded-full bg-gradient-to-r from-[#08249c] via-[#045cd8] to-[#00b4ec] py-2 pl-5 pr-2 text-[13.5px] font-semibold text-white shadow-[0_8px_28px_-4px_rgba(0,185,237,0.45)] ring-1 ring-[#00c4ff]/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-4px_rgba(0,185,237,0.65)]"
            >
              <Download className="size-4 text-white" aria-hidden="true" />
              <span>Download Catalogue</span>
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#24d2ff] text-[#051052] transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="size-4 stroke-[2.25]" aria-hidden="true" />
              </span>
            </Link>
          </div>

          <FooterNewsletter />

          <div className="flex shrink-0 items-center justify-center gap-3.5 xl:justify-end">
            <span className="whitespace-nowrap font-display text-[14px] font-bold text-white">Follow Us</span>
            <div className="flex items-center gap-2.5">
              <Link href="/contact" aria-label="Connect with DSS on LinkedIn" className={socialLinkClass}>
                <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </Link>
              <Link href="/contact" aria-label="Watch DSS on YouTube" className={socialLinkClass}>
                <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
                  <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
                </svg>
              </Link>
              <Link href="/contact" aria-label="Follow DSS on Instagram" className={socialLinkClass}>
                <svg
                  viewBox="0 0 24 24"
                  className="size-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Hairline & Legal Row */}
        <div
          aria-hidden="true"
          className="mt-7 h-px w-full bg-gradient-to-r from-white/5 via-white/25 to-white/5"
        />

        <div className="flex flex-col items-center justify-between gap-3 pt-5 text-center text-[13px] text-white/75 md:flex-row md:text-left">
          <p>
            © {year} {company.legalName} ({company.shortName}). All rights reserved.
          </p>
          <div className="flex items-center justify-center">
            <Link href="/privacy" className="transition-colors hover:text-[#25d3ff]">
              Privacy Policy
            </Link>
            <span className="mx-3 text-white/30" aria-hidden="true">
              |
            </span>
            <Link href="/privacy#terms" className="transition-colors hover:text-[#25d3ff]">
              Terms &amp; Conditions
            </Link>
          </div>
          <p className="md:text-right">
            Designed and Developed by{" "}
            <a
              href="https://www.arkatechnovation.com/"
              className="font-medium text-[#18c6ff] transition-colors hover:text-white"
            >
              Arka Technovation Pvt Ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
