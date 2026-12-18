"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Crosshair } from "lucide-react";
import { PRECISE_EASE, SplitLinesReveal } from "../ui/MotionPrimitives";
import { SectionHeader } from "../ui/SectionHeader";

type Callout = {
  id: string;
  label: string;
  detail: string;
  side: "left" | "right";
  x: number;
  y: number;
  ly: number;
};

// Target percentages align with visible regions of public/images/flood-light.webp centered inside the circular lens dish.
const callouts: Callout[] = [
  {
    id: "hardware",
    label: "Stainless steel hardware",
    detail: "Corrosion-resistant fasteners securing front lens frame and mounting assemblies.",
    side: "left",
    x: 41.2,
    y: 35.5,
    ly: 18,
  },
  {
    id: "housing",
    label: "Precision die-cast housing",
    detail: "Moulded in-house for consistent mechanical integrity and thermal surface contact.",
    side: "left",
    x: 39.2,
    y: 47.5,
    ly: 40,
  },
  {
    id: "gaskets",
    label: "Protective sealing gaskets",
    detail: "Continuous perimeter sealing seating between lens cover and die-cast enclosure.",
    side: "left",
    x: 46.2,
    y: 53.8,
    ly: 62,
  },
  {
    id: "ip66",
    label: "IP66 protection claim",
    detail: "Ingress protection claim as listed in the DSS catalogue, verified per applicable model.",
    side: "left",
    x: 45.2,
    y: 59.5,
    ly: 84,
  },
  {
    id: "alloy",
    label: "ADC-12 aluminium alloy",
    detail: "Industrial-grade pressure die-cast alloy selected for finned heat dissipation bodies.",
    side: "right",
    x: 56.5,
    y: 42.5,
    ly: 24,
  },
  {
    id: "lens",
    label: "Glass or PC lens options",
    detail: "Available with toughened glass or polycarbonate lens configurations by model.",
    side: "right",
    x: 51.4,
    y: 44.5,
    ly: 51,
  },
  {
    id: "gland",
    label: "Integrated cable glands",
    detail: "Engineered cable-entry hardware designed for secure field wiring termination.",
    side: "right",
    x: 58.6,
    y: 51.8,
    ly: 78,
  },
];

function curvePath(c: Callout) {
  const endX = c.side === "left" ? 26.5 : 73.5;
  const elbowX = c.side === "left" ? c.x - 7 : c.x + 7;
  return `M ${c.x} ${c.y} C ${elbowX} ${c.y}, ${elbowX} ${c.ly}, ${endX} ${c.ly}`;
}

export function EngineeringCallouts() {
  const [selected, setSelected] = useState<string>(callouts[4].id);
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });
  const dialRotate = useTransform(scrollYProgress, [0, 1], [-36, 36]);
  const dialReverse = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const fixtureScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.03, 0.96]);

  const activeCallout = callouts.find((c) => c.id === selected) ?? callouts[0];

  return (
    <section aria-labelledby="engineering-title" className="relative overflow-hidden bg-white section-space">
      <div className="container-dss">
        <SectionHeader
          align="center"
          eyebrow="Designed to perform"
          title={
            <span id="engineering-title">
              <SplitLinesReveal
                lines={[
                  "Every Detail Makes",
                  <span key="diff" className="text-brand">
                    a Difference.
                  </span>,
                ]}
              />
            </span>
          }
          description="Select or hover any construction callout to trace catalogue-listed features across the fixture housing."
        />

        {/* Desktop circular rotating optical observatory */}
        <div ref={stageRef} className="relative section-content hidden aspect-[16/8.4] w-full lg:block">
          {/* Concentric circular lens pedestal & scroll-rotating graduation rings */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square h-[90%] -translate-x-1/2 -translate-y-1/2">
            <div className="bg-surface-aura h-full w-full rounded-full shadow-[inset_0_0_80px_rgba(3,69,184,0.08),0_36px_90px_-48px_rgba(16,8,120,0.28)]" />
            <motion.svg
              style={{ rotate: dialRotate }}
              viewBox="0 0 500 500"
              className="absolute -inset-5 h-[calc(100%+2.5rem)] w-[calc(100%+2.5rem)]"
              fill="none"
            >
              <circle
                cx="250"
                cy="250"
                r="242"
                stroke="#0345B8"
                strokeOpacity="0.16"
                strokeWidth="1"
                strokeDasharray="3 10"
              />
              <path d="M98 62 A242 242 0 0 1 250 8" stroke="#00B9ED" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M402 438 A242 242 0 0 1 250 492" stroke="#100878" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
            </motion.svg>
            <motion.svg
              style={{ rotate: dialReverse }}
              viewBox="0 0 400 400"
              className="absolute inset-8 h-[calc(100%-4rem)] w-[calc(100%-4rem)]"
              fill="none"
            >
              <circle cx="200" cy="200" r="196" stroke="#0088D4" strokeOpacity="0.16" strokeWidth="1" />
            </motion.svg>
          </div>

          {/* Center flood light fixture */}
          <motion.div
            style={{ scale: fixtureScale }}
            className="pointer-events-none absolute left-[32%] top-[10%] h-[80%] w-[36%] will-change-transform"
          >
            <img
              src="/products/LED%20Flood%20Lights/5.webp"
              alt="DSS LED flood light fixture with die-cast housing, cooling fins, toughened lens and mounting bracket"
              loading="lazy"
              decoding="async"
              className="blend-fixture h-full w-full object-contain drop-shadow-[0_28px_36px_rgba(16,8,120,0.16)]"
            />
          </motion.div>

          {/* Curved cubic Bézier SVG optical leader paths */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {callouts.map((c, i) => {
              const isActive = c.id === selected;
              return (
                <motion.path
                  key={c.id}
                  d={curvePath(c)}
                  fill="none"
                  stroke={isActive ? "#00B9ED" : "#0345B8"}
                  strokeOpacity={isActive ? 1 : 0.24}
                  strokeWidth={isActive ? 2 : 1.1}
                  vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.95, delay: 0.12 + i * 0.08, ease: PRECISE_EASE }}
                />
              );
            })}
          </svg>

          {/* Interactive fixture pin reticles */}
          {callouts.map((c) => {
            const isActive = c.id === selected;
            return (
              <button
                key={`pin-${c.id}`}
                type="button"
                aria-label={c.label}
                aria-pressed={isActive}
                onClick={() => setSelected(c.id)}
                onMouseEnter={() => setSelected(c.id)}
                style={{ left: `${c.x}%`, top: `${c.y}%` }}
                className="absolute z-10 flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
              >
                {isActive && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-cyan/55" aria-hidden="true" />
                )}
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? "size-3.5 bg-cyan ring-4 ring-white shadow-[0_0_0_6px_rgba(0,185,237,0.28)]"
                      : "size-2.5 bg-royal/75 ring-2 ring-white hover:scale-125 hover:bg-cyan"
                  }`}
                />
              </button>
            );
          })}

          {/* Curved interactive stadium-pill callout buttons */}
          {callouts.map((c, i) => {
            const isActive = c.id === selected;
            return (
              <motion.button
                key={c.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelected(c.id)}
                onMouseEnter={() => setSelected(c.id)}
                onFocus={() => setSelected(c.id)}
                initial={{ opacity: 0, x: c.side === "left" ? -28 : 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.72, delay: 0.25 + i * 0.07, ease: PRECISE_EASE }}
                style={{ top: `${c.ly}%` }}
                className={`absolute z-10 flex w-[25.5%] -translate-y-1/2 items-center gap-3 rounded-full border py-3 transition-all duration-400 ${
                  c.side === "left" ? "left-0 flex-row-reverse pl-5 pr-3 text-right" : "right-0 pl-3 pr-5 text-left"
                } ${
                  isActive
                    ? "border-transparent bg-navy text-white shadow-[0_20px_42px_-18px_rgba(16,8,120,0.65)] scale-[1.03]"
                    : "border-line bg-mist/85 text-navy hover:border-cyan/55 hover:bg-white"
                }`}
              >
                <span
                  className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full font-sans text-[11px] font-bold tabular-nums transition-colors ${
                    isActive ? "bg-brand text-white" : "bg-white text-royal"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-[clamp(14px,1.05vw,17px)] font-bold leading-tight">{c.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Mobile / tablet circular medallion + rounded interactive pill selector */}
        <div className="section-content lg:hidden">
          <div className="bg-surface-aura mx-auto flex aspect-square max-w-[320px] items-center justify-center rounded-full p-8 shadow-[0_28px_60px_-34px_rgba(16,8,120,0.28)]">
            <img
              src="/products/LED%20Flood%20Lights/5.webp"
              alt="DSS LED flood light fixture"
              loading="lazy"
              className="blend-fixture h-full w-full object-contain"
            />
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {callouts.map((c, i) => {
              const isActive = c.id === selected;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelected(c.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 font-display text-[13.5px] font-bold transition-all ${
                    isActive
                      ? "border-transparent bg-navy text-white"
                      : "border-line bg-mist text-navy hover:border-cyan"
                  }`}
                >
                  <span className={`font-sans text-[11px] font-bold tabular-nums ${isActive ? "text-cyan" : "text-royal"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live arched technical readout capsule */}
        <div className="mx-auto mt-10 max-w-2xl" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCallout.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.35, ease: PRECISE_EASE }}
              className="flex flex-col items-center gap-4 rounded-[34px] border border-ocean/20 bg-mist/80 px-7 py-5 text-center sm:flex-row sm:rounded-full sm:text-left"
            >
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-[0_12px_24px_-12px_rgba(0,136,212,0.8)]">
                <Crosshair className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-[clamp(16px,1.2vw,20px)] font-bold text-navy">{activeCallout.label}</p>
                <p className="mt-0.5 text-[clamp(13.5px,1vw,16px)] leading-snug text-body">{activeCallout.detail}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="mx-auto mt-6 max-w-xl text-center text-[12.5px] leading-relaxed text-mute">
          Features listed reflect catalogue-referenced DSS LED fixture construction. Model-specific applicability is
          confirmed on enquiry and official product sheets.
        </p>
      </div>
    </section>
  );
}
