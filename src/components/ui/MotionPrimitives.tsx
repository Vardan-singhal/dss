"use client";

import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

export const PRECISE_EASE = [0.22, 1, 0.36, 1] as const;

/** Sleek top optical gradient beam + subtle floating scroll telemetry orb on wide viewports. */
export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      setPercent(Math.round(latest * 100));
    });
  }, [scrollYProgress]);

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] bg-transparent">
        <motion.div style={{ scaleX: smooth }} className="h-full origin-left bg-brand" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-7 right-6 z-40 hidden flex-col items-center gap-2 rounded-full border border-line/80 bg-white/88 px-2.5 py-3 shadow-[0_18px_40px_-20px_rgba(16,8,120,0.35)] backdrop-blur-md xl:flex"
      >
        <div className="relative h-14 w-1 overflow-hidden rounded-full bg-haze">
          <motion.div
            style={{ scaleY: smooth }}
            className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-navy via-royal to-cyan"
          />
        </div>
        <span className="font-sans text-[10.5px] font-bold tabular-nums text-navy">
          {String(percent).padStart(2, "0")}
        </span>
      </div>
    </>
  );
}

/** Editorial aperture-masked headline lines that glide upward with subtle tilt release on scroll. */
export function SplitLinesReveal({
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
  stagger = 0.11,
  immediate = false,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}) {
  return (
    <span className={`block ${className}`}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={`block origin-bottom-left will-change-transform ${lineClassName}`}
            initial={{ y: "108%", rotate: 1.4, opacity: 0.001 }}
            {...(immediate
              ? { animate: { y: "0%", rotate: 0, opacity: 1 } }
              : {
                  whileInView: { y: "0%", rotate: 0, opacity: 1 },
                  viewport: { once: true, amount: 0.2 },
                })}
            transition={{ duration: 0.92, delay: delay + i * stagger, ease: PRECISE_EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * Architectural section shell that subtly scales outward and expands its deep curved rim
 * as it glides up into the viewport.
 */
export function ScrollExpandShell({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.22"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const scale = useTransform(smooth, [0, 1], [0.92, 1]);
  const y = useTransform(smooth, [0, 1], [48, 0]);

  return (
    <div ref={ref} className="section-inset px-2 sm:px-4 lg:px-6">
      <motion.div style={{ scale, y }} className={`will-change-transform ${className}`}>
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-linked sculpted media aperture: dynamically widens a rounded clip frame while
 * smoothly parallax-drifting and settling the nested image scale.
 */
export function SculptedAperture({
  children,
  overlay,
  className = "",
  innerClassName = "",
}: {
  children: ReactNode;
  overlay?: ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const frameScale = useTransform(scrollYProgress, [0, 0.35], [0.92, 1]);
  const frameOpacity = useTransform(scrollYProgress, [0, 0.22], [0.3, 1]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.05, 1.09]);

  return (
    <motion.div
      ref={ref}
      style={{ scale: frameScale, opacity: frameOpacity }}
      className={`relative overflow-hidden will-change-transform ${className}`}
    >
      <motion.div
        style={{ y: mediaY, scale: mediaScale }}
        className={`h-full w-full will-change-transform ${innerClassName}`}
      >
        {children}
      </motion.div>
      {overlay}
    </motion.div>
  );
}

/** Continuous vertical / rotational parallax wrapper bound to scroll position. */
export function ParallaxLayer({
  children,
  className = "",
  fromY = 36,
  toY = -36,
  fromRotate = 0,
  toRotate = 0,
}: {
  children: ReactNode;
  className?: string;
  fromY?: number;
  toY?: number;
  fromRotate?: number;
  toRotate?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [fromY, toY]);
  const rotate = useTransform(scrollYProgress, [0, 1], [fromRotate, toRotate]);

  return (
    <motion.div ref={ref} style={{ y, rotate }} className={`will-change-transform ${className}`}>
      {children}
    </motion.div>
  );
}

/** Scroll-triggered staggered container & sculptural spring entrance items. */
export function StaggerArc({
  children,
  className = "",
  stagger = 0.09,
  delay = 0,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
} & Omit<HTMLMotionProps<"div">, "children" | "className">) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.14 }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function StaggerArcItem({
  children,
  className = "",
  y = 44,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={`will-change-transform ${className}`}
      variants={{
        hidden: { opacity: 0, y, scale: 0.94 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.85, ease: PRECISE_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/** Subtle magnetic pointer pull for floating circular arrow orbs and key pill buttons. */
export function MagneticOrb({
  children,
  className = "",
  strength = 0.24,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.3 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div style={{ x: sx, y: sy }} onMouseMove={onMove} onMouseLeave={onLeave} className={className}>
      {children}
    </motion.div>
  );
}
