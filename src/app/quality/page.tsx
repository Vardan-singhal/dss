import type { Metadata } from "next";
import { BadgeCheck, Droplets, Globe2, Microscope } from "lucide-react";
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

export const metadata: Metadata = {
  title: "Quality & Certifications | ISO 9001:2015, IP66, CE",
  description:
    "Quality commitment, inspection and certifications for DSS LED lighting fixtures and die-cast components: ISO 9001:2015, IP66 and CE where applicable.",
  alternates: { canonical: "/quality" },
};

const certs = [
  {
    icon: BadgeCheck,
    name: "ISO 9001:2015",
    scope: "Quality management system",
    text: "The quality management standard referenced for DSS operations. Official certificate copies will be published after client verification.",
  },
  {
    icon: Droplets,
    name: "IP66",
    scope: "Ingress protection rating",
    text: "Protection marking stated for DSS LED lighting fixtures in the product catalogue. Model-level applicability is confirmed upon request.",
  },
  {
    icon: Globe2,
    name: "CE",
    scope: "Conformity marking",
    text: "Conformity marking applicable to relevant fixture models only, subject to verification and official documentation.",
  },
];

export default function QualityPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-8 pt-8 lg:pb-12 lg:pt-12">
        <div
          aria-hidden="true"
          className="bg-technical-light absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_70%_at_55%_30%,black_20%,transparent_88%)]"
        />
        <div className="container-dss">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Quality & Certifications" }]} />
          <div className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-8">
              <SectionHeader
                as="h1"
                eyebrow="Quality & certifications"
                title={
                  <SplitLinesReveal
                    immediate
                    lines={[
                      "Quality You Can",
                      <span key="rely" className="text-brand">
                        Rely On.
                      </span>,
                    ]}
                  />
                }
              />
            </div>
            <Reveal delay={0.18} className="lg:col-span-4 lg:pb-2">
              <p className="text-lead">
                Quality at DSS is upheld through integrated in-house manufacturing and product inspection, backed by the
                referenced markings below.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="certs-title" className="container-dss pb-6 pt-0 lg:pb-8">
        <h2 id="certs-title" className="sr-only">
          Certifications
        </h2>
        <StaggerArc className="flex flex-col gap-5" stagger={0.12}>
          {certs.map((c, idx) => (
            <StaggerArcItem key={c.name} y={32}>
              <div
                className={`grid gap-6 border border-line/85 bg-mist/75 p-7 transition-all duration-500 hover:border-cyan/55 hover:bg-white hover:shadow-[0_28px_60px_-36px_rgba(3,69,184,0.38)] sm:p-9 md:grid-cols-12 md:items-center ${
                  idx % 2 === 0 ? "shape-leaf-md" : "shape-leaf-md-flip"
                }`}
              >
                <div className="flex items-center gap-5 md:col-span-4">
                  <span className="inline-flex size-16 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-[0_14px_28px_-12px_rgba(0,136,212,0.75)]">
                    <c.icon className="size-7" strokeWidth={1.55} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-h3 font-display text-navy">{c.name}</p>
                    <p className="mt-1 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-royal">{c.scope}</p>
                  </div>
                </div>
                <p className="text-[clamp(14px,1.05vw,16px)] leading-[1.45] text-body md:col-span-6">{c.text}</p>
                <div className="md:col-span-2 md:text-right">
                  <span className="inline-flex rounded-full border border-line bg-white px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">
                    Verification pending
                  </span>
                </div>
              </div>
            </StaggerArcItem>
          ))}
        </StaggerArc>
        <p className="mt-6 text-[12.5px] text-mute">
          No certification numbers or facsimile certificates are shown until formally verified by Darshan Singh Auto
          Pvt. Ltd.
        </p>
      </section>

      <section aria-labelledby="inspection-title" className="container-dss section-space">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SculptedAperture className="shape-arch-soft aspect-[4/3] bg-navy shadow-[0_42px_84px_-42px_rgba(16,8,120,0.48)]">
              <img
                src="/images/inspection.jpg"
                alt="Precision measurement inspection of a die-cast aluminium component"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </SculptedAperture>
          </div>
          <Reveal variant="right" className="lg:col-span-6">
            <span className="inline-flex size-14 items-center justify-center rounded-full bg-mist text-royal">
              <Microscope className="size-7" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h2 id="inspection-title" className="mt-6 text-h2">
              In-house inspection & verification.
            </h2>
            <div className="mt-6 space-y-5 text-lead">
              <p>
                Product inspection operates as a dedicated capability inside DSS, working alongside pressure die
                casting, CNC machining, surface coating and research &amp; development.
              </p>
              <p>
                Components and finished fixtures undergo review against order requirements prior to packaging, ensuring
                repeatable build consistency across every batch.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-6">
        <ScrollExpandShell className="container-dss !px-0">
          <div className="bg-navy flex flex-col items-start justify-between gap-8 rounded-[44px] px-8 section-space text-white lg:flex-row lg:items-center lg:rounded-[84px] lg:px-16">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full border border-cyan/35 bg-white/[0.06] px-4 py-1.5 eyebrow !text-cyan">
                Documentation
              </span>
              <h2 className="mt-5 !text-white">Request verified certification documents.</h2>
              <p className="mt-4 text-lead text-white/75">
                Reach out to receive current certification documentation relevant to your specific product enquiry.
              </p>
            </div>
            <ButtonLink href="/contact#business-enquiry" variant="light" arrow>
              Request Documents
            </ButtonLink>
          </div>
        </ScrollExpandShell>
      </section>
    </>
  );
}
