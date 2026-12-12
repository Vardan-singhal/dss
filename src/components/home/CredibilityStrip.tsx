"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { BadgeCheck, Cog, Factory, ShieldCheck } from "lucide-react";
import { useRef } from "react";
import { Reveal } from "../ui/Reveal";
import s from "./CredibilityStrip.module.css";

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
  const driftX = useTransform(scrollYProgress, [0, 1], [-10, 10]);

  return (
    <section
      ref={ref}
      aria-label="Manufacturing credentials"
      className={`${s.section} py-8 sm:py-10 lg:py-12`}
    >
      <div aria-hidden="true" className={s.waveTop} />
      <div aria-hidden="true" className={s.waveBottom} />
      <div aria-hidden="true" className={`${s.dotsLeft} hidden sm:block`} />
      <div aria-hidden="true" className={`${s.dotsRight} hidden sm:block`} />

      <div className="container-dss relative">
        <Reveal variant="scale" className="w-full">
          <motion.div style={{ x: driftX }} className={`${s.barWrap} will-change-transform`}>
            <div aria-hidden="true" className={s.wingLeft} />
            <div aria-hidden="true" className={s.wingRight} />

            <div className={`${s.bar} px-4 py-4 sm:px-6 sm:py-5 lg:px-5 lg:py-4 xl:px-8`}>
              <div
                className={`${s.content} grid grid-cols-1 divide-y divide-line/80 sm:grid-cols-2 sm:divide-y-0 sm:gap-y-4 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-line/80`}
              >
                {items.map((item) => (
                  <div
                    key={item.title}
                    className={`${s.item} group flex items-center gap-3 py-3 first:pt-1 last:pb-1 sm:px-3 sm:py-1.5 lg:justify-center lg:gap-2.5 lg:px-3 lg:py-1.5 xl:gap-3.5 xl:px-4`}
                  >
                    <span
                      className={`${s.iconBox} inline-flex size-10 shrink-0 items-center justify-center rounded-[13px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 xl:size-11`}
                    >
                      <item.icon className="size-[19px] xl:size-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>

                    <div className="relative min-w-0 pl-2.5 before:absolute before:left-0 before:top-0.5 before:h-4 before:w-[1.5px] before:rounded-full before:bg-gradient-to-b before:from-cyan before:to-royal/30 before:transition-colors before:duration-300 group-hover:before:from-navy group-hover:before:to-navy">
                      <h2 className="truncate font-display text-[clamp(14px,1.04vw,18.5px)] font-bold leading-[1.18] tracking-[-0.015em] text-navy transition-colors duration-300 group-hover:text-deep">
                        {item.title}
                      </h2>
                      <p className="mt-0.5 truncate font-sans text-[clamp(10px,0.74vw,12px)] font-semibold uppercase tracking-[0.1em] text-mute transition-colors duration-300 group-hover:text-navy">
                        {item.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div aria-hidden="true" className={s.barHighlight} />
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
