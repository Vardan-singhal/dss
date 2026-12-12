"use client";

import { Factory, MapPin, Ruler, ShieldCheck } from "lucide-react";
import { ButtonLink } from "../ui/ButtonLink";
import { NotchCorner } from "../ui/NotchCorner";
import {
  SculptedAperture,
  SplitLinesReveal,
  StaggerArc,
  StaggerArcItem,
} from "../ui/MotionPrimitives";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";

const pillars = [
  {
    icon: Ruler,
    label: "Engineering",
    text: "Fixture design and precision component development in-house.",
  },
  {
    icon: Factory,
    label: "Manufacturing",
    text: "Die casting, CNC machining and finishing integrated under one roof.",
  },
  {
    icon: ShieldCheck,
    label: "Quality",
    text: "Dedicated inspection built directly into the production ecosystem.",
  },
];

export function AboutIntro() {
  return (
    <section
      aria-labelledby="about-title"
      className="container-dss grid items-center gap-8 pb-10 pt-4 lg:grid-cols-12 lg:gap-12 lg:pb-16"
    >
      {/* Scroll-morphing asymmetric architectural dome-leaf facility photo */}
      <div className="relative lg:col-span-7">
        <div className="relative">
          <SculptedAperture
            className="aspect-[4/3.15] rounded-bl-none rounded-br-[96px] rounded-tl-[112px] rounded-tr-[40px] bg-mist shadow-[0_44px_86px_-44px_rgba(16,8,120,0.42)] lg:aspect-[5/4] lg:rounded-br-[136px] lg:rounded-tl-[156px]"
            overlay={
              <NotchCorner corner="bottom-left" fill="#ffffff" fillet={28} className="max-w-[92%]">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-ocean/20 bg-mist py-2.5 pl-3 pr-5">
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                    <MapPin className="size-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.11em] text-navy">
                    HSIIDC Sector-38, Rai, Sonipat
                  </span>
                </div>
              </NotchCorner>
            }
          >
            <img
              src="/images/factory.jpg"
              alt="Exterior of the Darshan Singh Auto manufacturing facility in Rai, Sonipat"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-navy/25 via-transparent to-cyan/10"
            />
          </SculptedAperture>

          {/* Decorative curved hairline arc embracing the top-right curve */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 -top-4 -z-10 hidden h-40 w-40 rounded-tr-[54px] border-r-2 border-t-2 border-cyan/45 lg:block"
          />
        </div>
      </div>

      {/* Right editorial narrative + tactile sculpted pill pillars */}
      <div className="lg:col-span-5">
        <SectionHeader
          eyebrow="About DSS"
          title={
            <span id="about-title">
              <SplitLinesReveal lines={["Precision at", "Every Stage.", "Quality in Every Detail."]} />
            </span>
          }
          description={
            <Reveal delay={0.18}>
              <p>
                Darshan Singh Auto Pvt. Ltd., based in Rai, Sonipat, specialises in LED lighting fixtures and
                pressure die-casting components. With integrated manufacturing capabilities and a commitment to
                quality, DSS delivers engineered fixture solutions for diverse industrial and infrastructure
                requirements.
              </p>
            </Reveal>
          }
        />

        <StaggerArc className="mt-9 flex flex-col gap-3.5" stagger={0.1} delay={0.15}>
          {pillars.map((item) => (
            <StaggerArcItem key={item.label} y={26}>
              <div className="group flex items-center gap-4 rounded-[32px] border border-line/85 bg-mist/70 p-3.5 pr-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-1.5 hover:border-cyan/50 hover:bg-white hover:shadow-[0_20px_40px_-26px_rgba(16,8,120,0.42)]">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-royal shadow-[0_10px_22px_-12px_rgba(3,69,184,0.45)] transition-all duration-500 group-hover:scale-105 group-hover:bg-navy group-hover:text-cyan">
                  <item.icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-[16px] font-bold text-navy">{item.label}</p>
                  <p className="mt-0.5 text-[14px] leading-snug text-body">{item.text}</p>
                </div>
              </div>
            </StaggerArcItem>
          ))}
        </StaggerArc>

        <Reveal delay={0.35} className="mt-9">
          <ButtonLink href="/about" variant="secondary" arrow>
            Discover Our Company
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
