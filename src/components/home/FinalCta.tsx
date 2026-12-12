"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ButtonLink } from "../ui/ButtonLink";
import { ScrollExpandShell, SplitLinesReveal } from "../ui/MotionPrimitives";
import { Reveal } from "../ui/Reveal";

export function FinalCta() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const spinA = useTransform(scrollYProgress, [0, 1], [-24, 38]);
  const spinB = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section aria-labelledby="cta-title" className="pt-6 lg:pt-8">
      <ScrollExpandShell className="container-dss !px-0">
        <div
          ref={ref}
          className="bg-brand relative isolate overflow-hidden rounded-[44px] px-7 section-space text-white shadow-[0_48px_100px_-42px_rgba(3,69,184,0.72)] sm:px-14 lg:rounded-[88px] lg:px-20"
        >
          <div aria-hidden="true" className="bg-technical-dark absolute inset-0 -z-10 opacity-30" />

          {/* Scroll-counter-rotating concentric optical lens arcs */}
          <motion.svg
            style={{ rotate: spinA }}
            aria-hidden="true"
            viewBox="0 0 600 600"
            className="pointer-events-none absolute -right-28 top-1/2 h-[135%] w-auto -translate-y-1/2 opacity-[0.26] lg:-right-8"
            fill="none"
            stroke="white"
          >
            <circle cx="300" cy="300" r="286" strokeWidth="1" strokeDasharray="8 12" />
            <circle cx="300" cy="300" r="228" strokeWidth="1.2" />
            <circle cx="300" cy="300" r="168" strokeWidth="1" />
            <path d="M300 14 A286 286 0 0 1 562 184" strokeWidth="3" strokeLinecap="round" />
          </motion.svg>
          <motion.svg
            style={{ rotate: spinB }}
            aria-hidden="true"
            viewBox="0 0 420 420"
            className="pointer-events-none absolute -right-12 top-1/2 h-[82%] w-auto -translate-y-1/2 opacity-[0.22] lg:right-12"
            fill="none"
            stroke="white"
          >
            <circle cx="210" cy="210" r="144" strokeWidth="1.2" strokeDasharray="3 8" />
            <circle cx="210" cy="210" r="88" strokeWidth="1.6" />
          </motion.svg>

          <div className="relative max-w-3xl">
            <Reveal variant="fade">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/12 px-4 py-1.5 eyebrow !text-white backdrop-blur-sm">
                <span className="size-1.5 rounded-full bg-white" aria-hidden="true" />
                Start a conversation
              </span>
            </Reveal>

            <h2 id="cta-title" className="mt-4 !text-white">
              <SplitLinesReveal lines={["Let’s Build Better", "Lighting Solutions."]} />
            </h2>

            <Reveal delay={0.2}>
              <p className="mt-4 max-w-[50ch] text-lead text-white/88">
                Connect with our team to discuss your LED fixture requirements, product specifications and
                manufacturing needs.
              </p>
            </Reveal>

            <Reveal delay={0.32} className="mt-6 flex flex-wrap items-center gap-3.5">
              <ButtonLink href="/contact#business-enquiry" variant="light" arrow>
                Request a Quote
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline-light">
                Contact Our Team
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </ScrollExpandShell>
    </section>
  );
}
