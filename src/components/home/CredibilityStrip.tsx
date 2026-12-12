"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { BadgeCheck, Cog, Factory, ShieldCheck } from "lucide-react";
import { useRef } from "react";
import { StaggerArc, StaggerArcItem } from "../ui/MotionPrimitives";

const items = [
  { icon: Cog, title: "Precision Die Casting", note: "ADC-12 aluminium alloy" },
  { icon: ShieldCheck, title: "IP66 Protection", note: "Catalogue claim · verifiable" },
  { icon: Factory, title: "In-house Manufacturing", note: "Integrated rai facility" },
  { icon: BadgeCheck, title: "ISO 9001:2015", note: "Subject to verification" },
];

export function CredibilityStrip() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const driftX = useTransform(scrollYProgress, [0, 1], [-22, 22]);

  return (
    <section ref={ref} aria-label="Manufacturing credentials" className="overflow-hidden py-8 lg:py-12">
      <div className="container-dss">
        <motion.div style={{ x: driftX }} className="will-change-transform">
          <StaggerArc className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => (
              <StaggerArcItem key={item.title} y={28}>
                <div className="group flex h-full items-center gap-4 rounded-full border border-line/90 bg-mist/75 py-3.5 pl-3.5 pr-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-cyan/50 hover:bg-white hover:shadow-[0_22px_42px_-26px_rgba(3,69,184,0.45)]">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-royal shadow-[0_8px_20px_-10px_rgba(16,8,120,0.35)] transition-all duration-500 group-hover:scale-105 group-hover:bg-brand group-hover:text-white">
                    <item.icon className="size-5" strokeWidth={1.65} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="truncate font-display text-[15.5px] font-bold leading-tight text-navy">
                      {item.title}
                    </h2>
                    <p className="mt-0.5 truncate font-mono text-[11px] uppercase tracking-[0.06em] text-mute">
                      {item.note}
                    </p>
                  </div>
                </div>
              </StaggerArcItem>
            ))}
          </StaggerArc>
        </motion.div>
      </div>
    </section>
  );
}
