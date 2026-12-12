"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { NotchCorner } from "../ui/NotchCorner";
import { PRECISE_EASE, SplitLinesReveal } from "../ui/MotionPrimitives";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";

const applications = [
  {
    name: "Roads & Highways",
    description: "Street and highway lighting fixtures engineered for roadways, arterial corridors and express routes.",
    image: "/images/industries/roads.jpg",
    href: "/products/led-street-lights",
    family: "LED Street Lights",
  },
  {
    name: "Industrial Facilities",
    description: "Durable die-cast illumination suited for manufacturing plants, processing lines and yards.",
    image: "/images/industries/industrial.jpg",
    href: "/products/highbay-lights",
    family: "Highbay & Flood",
  },
  {
    name: "Warehouses",
    description: "Focused high bay fixtures built for storage aisles, distribution centres and loading zones.",
    image: "/images/industries/warehouse.jpg",
    href: "/products/highbay-lights",
    family: "Highbay Lights",
  },
  {
    name: "Sports Infrastructure",
    description: "Multi-series flood lighting configurations supporting sports grounds, courts and training arenas.",
    image: "/images/industries/sports.jpg",
    href: "/products/led-flood-lights",
    family: "LED Flood Lights",
  },
  {
    name: "Commercial Spaces",
    description: "Clean COB and track lighting fixtures crafted for modern commercial interiors and retail spaces.",
    image: "/images/industries/commercial.jpg",
    href: "/products/cob-track-lights",
    family: "COB / Track Lights",
  },
  {
    name: "Public Infrastructure",
    description: "Solar and mains-powered luminaires serving civic pathways, parks and municipal environments.",
    image: "/images/industries/public.jpg",
    href: "/products/solar-street-lights",
    family: "Solar Street Lights",
  },
];

export function IndustryShowcase() {
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="industries-title" className="section-space">
      <div className="container-dss">
        <div className="section-heading-row flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <SectionHeader
            eyebrow="Where our fixtures make a difference"
            title={
              <span id="industries-title">
                <SplitLinesReveal
                  lines={[
                    "Built for Demanding",
                    <span key="env" className="text-brand">
                      Environments.
                    </span>,
                  ]}
                />
              </span>
            }
          />
          <Reveal delay={0.18} className="max-w-sm lg:pb-1">
            <p className="text-lead text-body">
              Expand any arched application panel to inspect real-world environments served by our fixture portfolio.
            </p>
          </Reveal>
        </div>

        {/* Desktop expanding arched shutter blades — unmistakable bespoke UI */}
        <Reveal variant="scale" className="section-content hidden h-[560px] gap-3.5 lg:flex">
          {applications.map((app, index) => {
            const isOpen = index === active;
            return (
              <div
                key={app.name}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(index);
                  }
                }}
                style={{
                  flex: isOpen ? "4.6 1 0%" : "0.78 1 0%",
                  transition: "flex 760ms cubic-bezier(0.22, 1, 0.36, 1), transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className={`group relative isolate cursor-pointer overflow-hidden bg-navy outline-none focus-visible:ring-2 focus-visible:ring-cyan ${
                  isOpen
                    ? "rounded-bl-[54px] rounded-br-none rounded-tl-[54px] rounded-tr-[54px] shadow-[0_40px_84px_-38px_rgba(16,8,120,0.65)]"
                    : "my-5 rounded-[54px] hover:my-2"
                }`}
              >
                <img
                  src={app.image}
                  alt={`${app.name} application environment`}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "scale-100 saturate-90" : "scale-110 saturate-50 brightness-75 group-hover:brightness-90"
                  }`}
                />

                {/* Deep navy-to-ocean editorial luminance overlay */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    isOpen
                      ? "bg-gradient-to-t from-navy/92 via-navy/32 to-royal/15 opacity-100"
                      : "bg-gradient-to-b from-navy/70 via-royal/45 to-navy/88 opacity-95"
                  }`}
                />

                {/* Top circular index dome */}
                <div className="absolute left-1/2 top-6 z-10 -translate-x-1/2">
                  <span
                    className={`inline-flex size-10 items-center justify-center rounded-full font-sans text-[11px] font-bold tabular-nums transition-all duration-500 ${
                      isOpen
                        ? "bg-cyan text-navy opacity-0 scale-75"
                        : "border border-white/25 bg-navy/55 text-white backdrop-blur-sm group-hover:border-cyan group-hover:text-cyan"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Collapsed vertical rotated label flute */}
                <div
                  aria-hidden={isOpen}
                  className={`pointer-events-none absolute inset-x-0 bottom-10 flex justify-center transition-all duration-400 ${
                    isOpen ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
                  }`}
                >
                  <span className="whitespace-nowrap font-display text-[16px] font-bold tracking-[0.02em] text-white/90 [writing-mode:vertical-rl] rotate-180">
                    {app.name}
                  </span>
                </div>

                {/* Expanded frosted bottom content capsule */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 26 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 16 }}
                      transition={{ duration: 0.48, delay: 0.14, ease: PRECISE_EASE }}
                      className="absolute inset-x-6 bottom-6 z-10 pr-24"
                    >
                      <span className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-navy/65 px-3.5 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-cyan backdrop-blur-md">
                        {String(index + 1).padStart(2, "0")} · {app.family}
                      </span>
                      <div className="mt-3 max-w-lg rounded-[30px] border border-white/15 bg-deep/68 p-6 backdrop-blur-md">
                        <h3 className="text-h3 !text-white">{app.name}</h3>
                        <p className="mt-2.5 text-[clamp(14px,1.05vw,17px)] leading-[1.45] text-white/82">{app.description}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Concave carved bottom-right orb link on active blade */}
                {isOpen && (
                  <NotchCorner corner="bottom-right" fill="#ffffff" fillet={26}>
                    <Link
                      href={app.href}
                      aria-label={`Explore ${app.family} for ${app.name}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex size-14 items-center justify-center rounded-full bg-brand text-white shadow-[0_14px_30px_-10px_rgba(0,185,237,0.75)] transition-transform duration-500 hover:rotate-45 hover:scale-105"
                    >
                      <ArrowUpRight className="size-5" aria-hidden="true" />
                    </Link>
                  </NotchCorner>
                )}
              </div>
            );
          })}
        </Reveal>

        {/* Mobile / tablet curved stacked accordion blades */}
        <div className="section-content flex flex-col gap-3 lg:hidden">
          {applications.map((app, index) => {
            const isOpen = index === active;
            return (
              <div
                key={app.name}
                className="relative overflow-hidden rounded-[34px] bg-navy text-white transition-all duration-500"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActive(index)}
                  className="relative z-10 flex w-full items-center justify-between px-6 py-5 text-left"
                >
                  <span className="flex items-center gap-4">
                    <span className="inline-flex size-8 items-center justify-center rounded-full bg-white/15 font-sans text-[11px] font-bold tabular-nums text-cyan">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-[18px] font-bold">{app.name}</span>
                  </span>
                  <ArrowUpRight
                    className={`size-5 text-cyan transition-transform duration-300 ${isOpen ? "rotate-90" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: PRECISE_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-5">
                        <div className="relative aspect-[16/10] overflow-hidden rounded-[26px]">
                          <img src={app.image} alt={`${app.name} application context`} className="h-full w-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
                        </div>
                        <p className="mt-4 px-2 text-[14.5px] leading-relaxed text-white/80">{app.description}</p>
                        <Link
                          href={app.href}
                          className="mt-4 inline-flex items-center gap-2 rounded-full bg-cyan px-4 py-2 text-[13px] font-bold text-navy"
                        >
                          Explore {app.family}
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-[12.5px] text-mute">
          Photographs illustrate representative application environments only and do not imply DSS supply to a specific
          project unless independently verified.
        </p>
      </div>
    </section>
  );
}
