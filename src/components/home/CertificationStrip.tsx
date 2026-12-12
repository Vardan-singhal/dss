"use client";

import { BadgeCheck, Droplets, Globe2 } from "lucide-react";
import { ButtonLink } from "../ui/ButtonLink";
import { SplitLinesReveal, StaggerArc, StaggerArcItem } from "../ui/MotionPrimitives";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";

const certifications = [
  {
    icon: BadgeCheck,
    name: "ISO 9001:2015",
    scope: "Quality Management",
    text: "Quality management system standard referenced in the DSS catalogue.",
    elevated: false,
  },
  {
    icon: Droplets,
    name: "IP66",
    scope: "Ingress Protection",
    text: "Ingress protection rating stated for DSS LED fixtures, subject to model-level verification.",
    elevated: true,
  },
  {
    icon: Globe2,
    name: "CE",
    scope: "Conformity Marking",
    text: "Conformity marking applicable to relevant fixture models, subject to verification.",
    elevated: false,
  },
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
              eyebrow="Quality & certifications"
              title={
                <span id="quality-title">
                  <SplitLinesReveal lines={["Quality You Can", "Rely On."]} />
                </span>
              }
              description="Quality is governed across our in-house operations, from die casting and machining to finishing and product inspection."
            />
            <Reveal delay={0.18} className="self-start lg:self-auto">
              <ButtonLink href="/quality" variant="secondary" arrow>
                Explore Our Quality Standards
              </ButtonLink>
            </Reveal>
          </div>

          {/* Sculpted triad of cathedral-arch optical domes */}
          <StaggerArc className="section-content grid items-stretch md:mt-12 gap-7 md:grid-cols-3 lg:gap-9" stagger={0.12}>
            {certifications.map((item) => (
              <StaggerArcItem
                key={item.name}
                y={40}
                className={item.elevated ? "md:-translate-y-6" : ""}
              >
                <div
                  className={`shape-arch-dome group relative flex h-full flex-col items-center overflow-hidden border px-8 pb-9 pt-14 text-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 ${
                    item.elevated
                      ? "border-ocean/25 bg-white shadow-[0_38px_72px_-36px_rgba(3,69,184,0.36)]"
                      : "border-white bg-white/92 shadow-[0_28px_58px_-38px_rgba(16,8,120,0.28)] hover:border-cyan/40"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,185,237,0.18),transparent_72%)] opacity-75 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span
                    className={`relative inline-flex size-20 items-center justify-center rounded-full transition-transform duration-500 group-hover:scale-108 ${
                      item.elevated
                        ? "bg-brand text-white shadow-[0_18px_36px_-14px_rgba(0,136,212,0.8)]"
                        : "bg-mist text-royal group-hover:bg-navy group-hover:text-cyan"
                    }`}
                  >
                    <item.icon className="size-8" strokeWidth={1.55} aria-hidden="true" />
                  </span>
                  <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.16em] text-royal">{item.scope}</p>
                  <h3 className="mt-2 font-display text-[28px] font-bold tracking-[-0.025em] text-navy">
                    {item.name}
                  </h3>
                  <p className="mt-3.5 max-w-[28ch] text-[15px] leading-relaxed text-body">{item.text}</p>
                  <span className="mt-auto pt-7">
                    <span className="inline-flex rounded-full border border-line bg-mist px-4 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.13em] text-mute">
                      Verification pending
                    </span>
                  </span>
                </div>
              </StaggerArcItem>
            ))}
          </StaggerArc>

          <p className="mt-10 text-center text-[12.5px] text-mute">
            Authentic certificate copies will be published after client verification. No fabricated certification
            numbers are displayed.
          </p>
        </div>
      </div>
    </section>
  );
}
