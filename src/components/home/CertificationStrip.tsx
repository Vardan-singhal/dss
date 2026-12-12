"use client";

import { BadgeCheck, Droplets, Globe2 } from "lucide-react";
import { ButtonLink } from "../ui/ButtonLink";
import { SplitLinesReveal, StaggerArc, StaggerArcItem } from "../ui/MotionPrimitives";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";

const certificationLogos = [
  { icon: BadgeCheck, name: "ISO 9001:2015", slotLabel: "Certification Logo Slot" },
  { icon: Droplets, name: "IP66", slotLabel: "Certification Logo Slot" },
  { icon: Globe2, name: "CE", slotLabel: "Certification Logo Slot" },
];

export function CertificationStrip() {
  return (
    <section aria-labelledby="quality-title" className="section-inset px-2 py-6 sm:px-4 lg:px-6 lg:py-8">
      <div className="relative overflow-hidden rounded-[42px] bg-mist/90 section-space lg:rounded-[84px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,185,237,0.16),transparent)]"
        />

        <div className="container-dss relative">
          <div className="section-heading-row flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <SectionHeader
              eyebrow="Certifications"
              title={
                <span id="quality-title">
                  <SplitLinesReveal lines={["Certifications &", "Standards."]} />
                </span>
              }
            />
            <Reveal delay={0.18} className="self-start lg:self-auto">
              <ButtonLink href="/quality" variant="secondary" arrow>
                Explore Our Quality Standards
              </ButtonLink>
            </Reveal>
          </div>

          <StaggerArc className="section-content grid gap-6 sm:grid-cols-3 lg:gap-8" stagger={0.1}>
            {certificationLogos.map((item) => (
              <StaggerArcItem key={item.name} y={28}>
                <div className="group flex h-36 flex-col items-center justify-center rounded-[30px] border border-dashed border-ocean/30 bg-white/92 px-6 py-6 text-center shadow-[0_20px_44px_-32px_rgba(16,8,120,0.28)] transition-all duration-400 hover:-translate-y-1 hover:border-solid hover:border-navy/35 hover:bg-white sm:h-40">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-mist text-royal transition-colors duration-300 group-hover:bg-navy group-hover:text-white">
                    <item.icon className="size-6" strokeWidth={1.65} aria-hidden="true" />
                  </span>
                  <p className="mt-3 font-display text-[clamp(18px,1.4vw,24px)] font-bold tracking-[-0.02em] text-navy">
                    {item.name}
                  </p>
                  <span className="mt-1 font-sans text-[10.5px] font-semibold uppercase tracking-[0.14em] text-mute">
                    {item.slotLabel}
                  </span>
                </div>
              </StaggerArcItem>
            ))}
          </StaggerArc>

          <p className="mt-8 text-center text-[12.5px] text-mute">
            Placeholder certification logo slots shown; official ISO 9001:2015, IP66, and CE logo files will be placed
            here upon client verification.
          </p>
        </div>
      </div>
    </section>
  );
}
