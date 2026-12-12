import type { Metadata } from "next";
import { Compass, Layers, Shield } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  ScrollExpandShell,
  SculptedAperture,
  SplitLinesReveal,
  StaggerArc,
  StaggerArcItem,
} from "@/components/ui/MotionPrimitives";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us | Darshan Singh Auto Pvt. Ltd.",
  description:
    "About Darshan Singh Auto Pvt. Ltd. (DSS), an LED lighting fixture and pressure die-casting manufacturer based in Rai, Sonipat, Haryana.",
  alternates: { canonical: "/about" },
};

const capabilities = [
  "Pressure Die Casting",
  "VMC & CNC Machining",
  "Tool Room",
  "Powder Coating",
  "Power Press",
  "Drilling & Tapping",
  "Special Purpose Machines",
  "Pre-treatment",
  "Research & Development",
  "Product Inspection",
  "Packaging",
];

const values = [
  { title: "Precision", text: "Disciplined attention to dimensions, fit and surface finish in every component." },
  { title: "Reliability", text: "Fixtures built for consistent operation in demanding industrial environments." },
  { title: "Integrity", text: "Transparent specifications presented solely as supported by official documentation." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-8 pt-8 lg:pb-12 lg:pt-12">
        <div
          aria-hidden="true"
          className="bg-technical-light absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_70%_at_55%_30%,black_20%,transparent_88%)]"
        />
        <div className="container-dss">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
          <div className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-8">
              <SectionHeader
                as="h1"
                eyebrow="About DSS"
                title={
                  <SplitLinesReveal
                    immediate
                    lines={[
                      "Precision at Every Stage.",
                      <span key="q" className="text-brand">
                        Quality in Every Detail.
                      </span>,
                    ]}
                  />
                }
              />
            </div>
            <Reveal delay={0.2} className="lg:col-span-4 lg:pb-2">
              <p className="text-lead">
                Darshan Singh Auto Pvt. Ltd., based in Rai, Sonipat, specialises in LED lighting fixtures and pressure
                die-casting components.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-label="Manufacturing facility" className="container-dss">
        <SculptedAperture className="shape-hero-vault h-[46vh] min-h-[300px] shadow-[0_48px_96px_-48px_rgba(16,8,120,0.44)] lg:h-[68vh]">
          <img
            src="/images/factory.jpg"
            alt="Exterior of the Darshan Singh Auto manufacturing facility in Rai, Sonipat"
            className="h-full w-full object-cover"
          />
        </SculptedAperture>
      </section>

      <section className="container-dss grid gap-8 section-space lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <SectionHeader eyebrow="Corporate profile" title="Company introduction" />
        </Reveal>
        <Reveal delay={0.14} className="shape-leaf-md bg-mist/75 p-8 text-lead sm:p-11 lg:col-span-7 space-y-5">
          <p>
            {company.legalName} (DSS) operates from {company.address.streetAddress}, Sonipat, Haryana 131029, India.
          </p>
          <p>
            The company manufactures LED street light fixtures, solar street light fixtures, LED flood light fixtures,
            highbay light fixtures and COB/track light fixtures, alongside pressure die-casting components.
          </p>
          <p>
            With integrated manufacturing capabilities and a disciplined focus on quality, DSS delivers engineered
            fixture solutions tailored to industrial, commercial and infrastructure needs.
          </p>
        </Reveal>
      </section>

      <section aria-labelledby="vmv-title" className="section-inset px-2 py-6 sm:px-4 lg:px-6">
        <div className="rounded-[44px] bg-mist/90 section-space lg:rounded-[84px]">
          <div className="container-dss">
            <SectionHeader
              eyebrow="Direction & principles"
              title={<span id="vmv-title">Vision, mission and values</span>}
            />
            <StaggerArc className="section-content grid gap-7 lg:grid-cols-3" stagger={0.12}>
              <StaggerArcItem>
                <div className="shape-leaf-md h-full border border-white bg-white p-9 shadow-[0_28px_56px_-38px_rgba(16,8,120,0.3)]">
                  <span className="inline-flex size-14 items-center justify-center rounded-full bg-navy text-cyan">
                    <Compass className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-h3">Vision</h3>
                  <p className="mt-4 text-lead">
                    To be a trusted manufacturer of engineered LED lighting and die-cast solutions, recognised for
                    precision and reliability.
                  </p>
                </div>
              </StaggerArcItem>
              <StaggerArcItem>
                <div className="shape-arch-soft h-full border border-ocean/20 bg-white p-9 pt-12 shadow-[0_32px_64px_-36px_rgba(3,69,184,0.34)]">
                  <span className="inline-flex size-14 items-center justify-center rounded-full bg-brand text-white">
                    <Layers className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-h3">Mission</h3>
                  <p className="mt-4 text-lead">
                    To design and manufacture dependable fixtures and components through integrated in-house
                    capabilities and disciplined quality control.
                  </p>
                </div>
              </StaggerArcItem>
              <StaggerArcItem>
                <div className="shape-leaf-md-flip h-full border border-white bg-white p-9 shadow-[0_28px_56px_-38px_rgba(16,8,120,0.3)]">
                  <span className="inline-flex size-14 items-center justify-center rounded-full bg-mist text-royal">
                    <Shield className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-h3">Values</h3>
                  <ul className="mt-5 space-y-4">
                    {values.map((v) => (
                      <li key={v.title} className="rounded-[22px] bg-mist/70 px-4 py-3">
                        <p className="font-display text-[clamp(15px,1.13vw,18px)] font-bold text-navy">{v.title}</p>
                        <p className="mt-0.5 text-[clamp(13px,0.95vw,15px)] leading-snug text-body">{v.text}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerArcItem>
            </StaggerArc>
            <p className="mt-8 text-[12.5px] text-mute">
              Vision, mission and values are draft profile statements subject to confirmation by DSS management.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="capabilities-title" className="container-dss section-space">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <SectionHeader
              eyebrow="Engineering capabilities"
              title={<span id="capabilities-title">In-house capabilities</span>}
              description="An integrated set of manufacturing and inspection processes operating within our Rai facility."
            />
            <ButtonLink href="/manufacturing" variant="secondary" arrow className="mt-9">
              Explore manufacturing
            </ButtonLink>
          </Reveal>
          <StaggerArc className="flex flex-wrap content-start gap-3 lg:col-span-7" stagger={0.05}>
            {capabilities.map((c, i) => (
              <StaggerArcItem key={c} y={20}>
                <span className="inline-flex items-center gap-3 rounded-full border border-line bg-mist/80 py-3 pl-3 pr-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan hover:bg-white hover:shadow-[0_14px_28px_-18px_rgba(3,69,184,0.45)]">
                  <span className="inline-flex size-8 items-center justify-center rounded-full bg-white font-sans text-[11px] font-bold tabular-nums text-royal">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[clamp(14.5px,1.05vw,17px)] font-bold text-navy">{c}</span>
                </span>
              </StaggerArcItem>
            ))}
          </StaggerArc>
        </div>
      </section>

      <section className="pb-6">
        <ScrollExpandShell className="container-dss !px-0">
          <div className="bg-brand relative overflow-hidden rounded-[44px] px-8 section-space text-white lg:rounded-[84px] lg:px-16">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-1.5 eyebrow !text-white">
                  Quality & enquiry
                </span>
                <p className="mt-5 font-display text-[clamp(24px,2.2vw,38px)] font-extrabold leading-[1.12] tracking-[-0.03em] !text-white">
                  Discuss your LED fixture or pressure die-casting requirement with our team.
                </p>
              </div>
              <div className="flex flex-wrap gap-3.5 lg:col-span-5 lg:justify-end">
                <ButtonLink href="/contact#business-enquiry" variant="light" arrow>
                  Request a Quote
                </ButtonLink>
                <ButtonLink href="/quality" variant="outline-light">
                  Quality Standards
                </ButtonLink>
              </div>
            </div>
          </div>
        </ScrollExpandShell>
      </section>
    </>
  );
}
