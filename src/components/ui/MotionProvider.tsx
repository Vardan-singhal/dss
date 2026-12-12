"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

// Respects the visitor's prefers-reduced-motion setting across all Framer Motion animations.
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
