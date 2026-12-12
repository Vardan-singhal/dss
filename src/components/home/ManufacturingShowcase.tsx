"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { ButtonLink } from "../ui/ButtonLink";
import { NotchCorner } from "../ui/NotchCorner";
import { PRECISE_EASE, ScrollExpandShell, SplitLinesReveal } from "../ui/MotionPrimitives";
import { SectionHeader } from "../ui/SectionHeader";

export const capabilities = [
  {
    name: "Pressure Die Casting",
    tag: "Forming",
    description:
      "Pressure die casting of ADC-12 aluminium components, forming the structural housings and thermal fin geometry of DSS LED fixtures.",
    image: "/images/diecast.jpg",
  },
  {
    name: "VMC & CNC Machining",
    tag: "Precision",
    description:
      "Vertical machining centre and CNC operations engineered for accurate seating faces, tolerances and repeatable fixture interfaces.",
    image: "/images/cnc.jpg",
  },
  {
    name: "Tool Room",
    tag: "Tooling",
    description:
      "In-house tool room supporting die upkeep, holding fixtures and dedicated machining tooling across production runs.",
    image: "/images/cnc.jpg",
  },
  {
    name: "Powder Coating",
    tag: "Surface",
    description:
      "Controlled powder-coated surface finishing delivering consistent colour depth and protective coverage for outdoor luminaires.",
    image: "/images/powder-coating.jpg",
  },
  {
    name: "Power Press",
    tag: "Forming",
    description:
      "Dedicated power press infrastructure for pressed, blanked and formed brackets and ancillary sheet-metal parts.",
    image: "/images/factory.jpg",
  },
  {
    name: "Drilling & Tapping",
    tag: "Machining",
    description:
      "Repeatable drilling and tapping operations preparing housings for stainless-steel fasteners, mounting clamps and cable glands.",
    image: "/images/cnc.jpg",
  },
  {
    name: "Special Purpose Machines",
    tag: "Automation",
    description:
      "Special purpose machines (SPM) tailored around dedicated repetitive operations for fixture-component consistency.",
    image: "/images/diecast.jpg",
  },
  {
    name: "Pre-treatment",
    tag: "Surface",
    description:
      "Multi-stage surface preparation processes conditioning die-cast aluminium parts prior to protective coating application.",
    image: "/images/powder-coating.jpg",
  },
  {
    name: "Research & Development",
    tag: "Engineering",
    description:
      "In-house research and development focused on practical fixture architectures, die design and housing refinements.",
    image: "/images/inspection.jpg",
  },
  {
    name: "Product Inspection",
    tag: "Verification",
    description:
      "Structured component and finished-fixture inspection checking dimensional accuracy, finish and build readiness.",
    image: "/images/inspection.jpg",
  },
];

export function ManufacturingShowcase() {
  const [active, setActive] = useState(0);
  const current = capabilities[active];

  const step = (delta: number) => {
    setActive((prev) => (prev + delta + capabilities.length) % capabilities.length);
  };

  return (
    <section aria-labelledby="manufacturing-title" className="py-6 lg:py-8">
      <ScrollExpandShell className="relative isolate overflow-hidden rounded-[42px] bg-navy section-space text-white shadow-[0_54px_110px_-48px_rgba(16,8,120,0.72)] lg:rounded-[84px]">
        {/* Top luminous cyan hairline crown */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[15%] top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-cyan to-transparent opacity-80"
        />
        <div aria-hidden="true" className="bg-technical-dark absolute inset-0 -z-10 opacity-55" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-[10%] -z-10 size-[540px] rounded-full bg-[radial-gradient(closest-side,rgba(0,185,237,0.2),rgba(3,69,184,0.08)_60%,transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 -left-24 -z-10 size-[480px] rounded-full bg-[radial-gradient(closest-side,rgba(3,69,184,0.34),transparent)]"
        />

        <div className="container-dss">
          <div className="section-heading-row flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <SectionHeader
              tone="dark"
              eyebrow="Built with precision"
              title={
                <span id="manufacturing-title">
                  <SplitLinesReveal lines={["Engineering Beyond", "the Ordinary."]} />
                </span>
              }
            />
            <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] p-1.5">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous capability"
                  className="inline-flex size-10 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-cyan hover:text-navy"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </button>
                <span className="px-2 font-sans text-[12px] font-semibold tabular-nums text-cyan">
                  {String(active + 1).padStart(2, "0")}/{String(capabilities.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next capability"
                  className="inline-flex size-10 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-cyan hover:text-navy"
                >
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
              <ButtonLink href="/manufacturing" variant="outline-light" arrow>
                Explore Facility
              </ButtonLink>
            </div>
          </div>

          <div className="section-content grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Shared-element sliding curved pill capability selector */}
            <div className="lg:col-span-5">
              <ol
                className="no-scrollbar -mx-2 flex snap-x gap-2 overflow-x-auto px-2 pb-2 lg:mx-0 lg:grid lg:grid-cols-1 lg:gap-1.5 lg:overflow-visible lg:p-0"
                aria-label="Manufacturing capabilities"
              >
                {capabilities.map((item, index) => {
                  const selected = index === active;
                  return (
                    <li key={item.name} className="relative shrink-0 snap-start lg:shrink">
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setActive(index)}
                        className={`relative z-10 flex w-full items-center gap-4 rounded-full px-5 py-3 text-left transition-colors duration-300 ${
                          selected
                            ? "text-white"
                            : "bg-white/[0.035] text-white/62 hover:bg-white/[0.08] hover:text-white lg:bg-transparent"
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="active-mfg-capsule"
                            transition={{ type: "spring", stiffness: 360, damping: 32 }}
                            className="absolute inset-0 -z-10 rounded-full bg-brand shadow-[0_14px_30px_-14px_rgba(0,185,237,0.75)]"
                          />
                        )}
                        <span
                          className={`inline-flex size-7 shrink-0 items-center justify-center rounded-full font-sans text-[11px] font-bold tabular-nums transition-colors ${
                            selected ? "bg-white/20 text-white" : "bg-white/[0.07] text-cyan/80"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="whitespace-nowrap font-display text-[clamp(15px,1.13vw,18px)] font-bold tracking-[-0.01em] lg:whitespace-normal">
                          {item.name}
                        </span>
                        <span
                          className={`ml-auto hidden rounded-full px-2.5 py-0.5 font-sans text-[10.5px] font-semibold uppercase tracking-[0.14em] transition-opacity lg:inline-block ${
                            selected ? "bg-white/15 text-white opacity-100" : "text-white/40 opacity-0"
                          }`}
                        >
                          {item.tag}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Sculpted asymmetric viewport with circular radial iris-wipe crossfade */}
            <div className="lg:col-span-7">
              <div className="relative">
                <div className="relative aspect-[4/3.1] overflow-hidden rounded-bl-[88px] rounded-br-[36px] rounded-tl-[36px] rounded-tr-[88px] bg-deep shadow-[0_40px_90px_-34px_rgba(0,0,0,0.65)] sm:rounded-tl-none lg:rounded-bl-[124px] lg:rounded-tr-[124px]">
                  <AnimatePresence mode="sync" initial={false}>
                    <motion.div
                      key={`${current.name}-${active}`}
                      initial={{ clipPath: "circle(0% at 88% 18%)", scale: 1.1 }}
                      animate={{ clipPath: "circle(155% at 88% 18%)", scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.85, ease: PRECISE_EASE }}
                      className="absolute inset-0"
                    >
                      <img
                        src={current.image}
                        alt={`${current.name} at DSS manufacturing facility`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-deep/92 via-navy/25 to-transparent"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Deeply curved bottom frosted caption capsule */}
                  <div className="absolute inset-x-4 bottom-4 z-10 sm:inset-x-6 sm:bottom-6" aria-live="polite">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={current.name}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.42, ease: PRECISE_EASE }}
                        className="rounded-[28px] border border-white/15 bg-deep/72 p-6 backdrop-blur-md lg:p-7"
                      >
                        <div className="flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-cyan">
                          <Sparkles className="size-3.5" aria-hidden="true" />
                          {current.tag} · Stage {String(active + 1).padStart(2, "0")}
                        </div>
                        <h3 className="mt-2 text-h3 !text-white">{current.name}</h3>
                        <p className="mt-2.5 max-w-[56ch] text-[clamp(14px,1.05vw,17px)] leading-[1.45] text-white/80">
                          {current.description}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Carved dark-navy concave notch top-left holding clean capability index */}
                <NotchCorner corner="top-left" fill="#100878" fillet={24} className="hidden sm:block">
                  <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-deep px-4 py-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-cyan">
                    In-House Unit
                  </span>
                </NotchCorner>
              </div>

              <p className="mt-4 pl-2 text-[12.5px] text-white/48">
                Representative engineering imagery shown; official facility photographs can be substituted directly.
              </p>
            </div>
          </div>
        </div>
      </ScrollExpandShell>
    </section>
  );
}
