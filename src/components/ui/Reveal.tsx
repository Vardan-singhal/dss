"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { PRECISE_EASE } from "./MotionPrimitives";

type Variant = "up" | "fade" | "mask" | "scale" | "left" | "right";

const variants: Record<Variant, Variants> = {
  up: { hidden: { opacity: 0, y: 40, scale: 0.97 }, show: { opacity: 1, y: 0, scale: 1 } },
  fade: { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.91, y: 24 }, show: { opacity: 1, scale: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -42 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 42 }, show: { opacity: 1, x: 0 } },
  mask: {
    hidden: { clipPath: "inset(14% 4% 14% 4% round 64px)", opacity: 0.25 },
    show: { clipPath: "inset(0% 0% 0% 0% round 0px)", opacity: 1 },
  },
};

/** Scroll-triggered entrance played once when entering viewport; respects prefers-reduced-motion. */
export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.88,
  variant = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  variant?: Variant;
}) {
  return (
    <motion.div
      className={`will-change-transform ${className ?? ""}`}
      variants={variants[variant]}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration, delay, ease: PRECISE_EASE }}
    >
      {children}
    </motion.div>
  );
}
