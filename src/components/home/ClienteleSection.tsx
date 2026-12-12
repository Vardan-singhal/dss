"use client";

import { Building2 } from "lucide-react";
import { SplitLinesReveal, StaggerArc, StaggerArcItem } from "../ui/MotionPrimitives";
import { SectionHeader } from "../ui/SectionHeader";

const clientSlots = [
  { id: "01", label: "Partner Logo 01", sector: "EPC & Highways" },
  { id: "02", label: "Partner Logo 02", sector: "Industrial OEM" },
  { id: "03", label: "Partner Logo 03", sector: "Municipal Bodies" },
  { id: "04", label: "Partner Logo 04", sector: "Warehousing & Logistics" },
  { id: "05", label: "Partner Logo 05", sector: "Sports & Infra" },
  { id: "06", label: "Partner Logo 06", sector: "Commercial Projects" },
];

export function ClienteleSection() {
  return (
    <section aria-labelledby="clientele-title" className="section-inset px-2 py-4 sm:px-4 lg:px-6">
      <div className="rounded-[40px] bg-mist/85 section-space lg:rounded-[72px]">
        <div className="container-dss">
          <div className="section-heading-row flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <SectionHeader
              eyebrow="Clientele"
              title={
                <span id="clientele-title">
                  <SplitLinesReveal
                    lines={[
                      "Partners &",
                      <span key="clients" className="text-brand">
                        Clientele.
                      </span>,
                    ]}
                  />
                </span>
              }
              description="Dedicated showcase slots prepared for approved OEM, infrastructure, municipal, and industrial partners."
            />
          </div>

          <StaggerArc className="section-content grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6" stagger={0.06}>
            {clientSlots.map((slot) => (
              <StaggerArcItem key={slot.id} y={24}>
                <div className="group flex h-full flex-col items-center justify-center rounded-[26px] border border-dashed border-ocean/25 bg-white/90 px-4 py-6 text-center transition-all duration-400 hover:-translate-y-1 hover:border-solid hover:border-navy/30 hover:bg-white hover:shadow-[0_18px_36px_-22px_rgba(16,8,120,0.3)]">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-mist text-royal transition-colors duration-300 group-hover:bg-navy group-hover:text-white">
                    <Building2 className="size-5" strokeWidth={1.65} aria-hidden="true" />
                  </span>
                  <p className="mt-3.5 font-display text-[clamp(13.5px,1vw,16px)] font-bold text-navy">
                    {slot.label}
                  </p>
                  <p className="mt-1 font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-mute">
                    {slot.sector}
                  </p>
                </div>
              </StaggerArcItem>
            ))}
          </StaggerArc>

          <p className="mt-6 text-[12.5px] text-mute">
            Placeholder partner logo cards shown; verified client logos will be placed here upon approval.
          </p>
        </div>
      </div>
    </section>
  );
}

