"use client";

import { Compass, Layers } from "lucide-react";
import { ButtonLink } from "../ui/ButtonLink";
import { SplitLinesReveal, StaggerArc, StaggerArcItem } from "../ui/MotionPrimitives";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";

export function VisionMissionSection() {
  return (
    <section aria-labelledby="vision-mission-title" className="section-inset px-2 py-6 sm:px-4 lg:px-6 lg:py-8">
      <div className="rounded-[42px] bg-mist/90 section-space lg:rounded-[76px]">
        <div className="container-dss">
          <div className="section-heading-row flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <SectionHeader
              eyebrow="Direction & purpose"
              title={
                <span id="vision-mission-title">
                  <SplitLinesReveal
                    lines={[
                      "Our Vision &",
                      <span key="mission" className="text-brand">
                        Mission.
                      </span>,
                    ]}
                  />
                </span>
              }
            />
            <Reveal delay={0.18} className="self-start lg:self-auto">
              <ButtonLink href="/about" variant="secondary" arrow>
                More About DSS
              </ButtonLink>
            </Reveal>
          </div>

          <StaggerArc className="section-content grid gap-7 lg:grid-cols-2" stagger={0.12}>
            <StaggerArcItem y={32}>
              <div className="shape-leaf-md flex h-full flex-col justify-between border border-white bg-white p-8 shadow-[0_28px_56px_-38px_rgba(16,8,120,0.3)] sm:p-10">
                <div>
                  <span className="inline-flex size-14 items-center justify-center rounded-full bg-navy text-cyan">
                    <Compass className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-h3 text-navy">Vision</h3>
                  <p className="mt-4 text-lead text-body">
                    Our Vision leads us to grow as a complete solution provider for LED fixtures &amp; other High
                    Pressure Die Casting components.
                  </p>
                </div>
                <p className="mt-6 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-royal">
                  Long-term Direction
                </p>
              </div>
            </StaggerArcItem>

            <StaggerArcItem y={32}>
              <div className="shape-leaf-md-flip flex h-full flex-col justify-between border border-ocean/20 bg-white p-8 shadow-[0_32px_64px_-36px_rgba(3,69,184,0.34)] sm:p-10">
                <div>
                  <span className="inline-flex size-14 items-center justify-center rounded-full bg-brand text-white">
                    <Layers className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-h3 text-navy">Mission</h3>
                  <p className="mt-4 text-lead text-body">
                    Our mission is to achieve industrial excellence by identification &amp; promotion of advanced
                    technologies, Quality Standards, Leadership, Innovations &amp; best practices ensuring
                    customer&rsquo;s &amp; employee&rsquo;s satisfaction.
                  </p>
                </div>
                <p className="mt-6 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-royal">
                  Manufacturing Commitment
                </p>
              </div>
            </StaggerArcItem>
          </StaggerArc>

          <p className="mt-7 text-[12.5px] text-mute">
            Vision and mission statements reflect draft corporate profile copy subject to confirmation by DSS
            management.
          </p>
        </div>
      </div>
    </section>
  );
}

