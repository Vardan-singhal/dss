"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { PRECISE_EASE } from "@/components/ui/MotionPrimitives";

/** Soft curved aperture unveil played cleanly on route navigation. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, clipPath: "inset(0 0 3% 0 round 0 0 40px 40px)" }}
      animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0 round 0 0 0px 0px)" }}
      transition={{ duration: 0.65, ease: PRECISE_EASE }}
    >
      {children}
    </motion.div>
  );
}
