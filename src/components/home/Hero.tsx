"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const banners = [
  {
    src: "/banners/hero%201.webp",
    title: "Engineered for brighter spaces",
    alt: "Engineered for Brighter Spaces. LED fixture solutions for industrial and infrastructure applications, with in-house manufacturing, pressure die casting and IP66 protection.",
    href: "/products",
  },
  {
    src: "/banners/hero%202.webp",
    title: "LED street light fixtures",
    alt: "LED Street Light Fixtures. Reliable lighting for roads and highways, featuring a street light fixture and its finned aluminium housing.",
    href: "/products/led-street-lights",
  },
  {
    src: "/banners/hero%203.webp",
    title: "LED flood light fixtures",
    alt: "LED Flood Light Fixtures. Powerful illumination for large areas, featuring an LED flood light outside an industrial facility.",
    href: "/products/led-flood-lights",
  },
];

export function Hero() {
  const [active, setActive] = useState(0);
  const [hidden, setHidden] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onVisibilityChange = () => setHidden(document.hidden);
    onVisibilityChange();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  useEffect(() => {
    if (hidden || reducedMotion !== false) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % banners.length), 3000);
    return () => window.clearTimeout(timer);
  }, [active, hidden, reducedMotion]);

  const select = (index: number) => {
    setActive((index + banners.length) % banners.length);
  };
  const controlClass = "absolute top-1/2 z-20 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-ocean bg-[linear-gradient(145deg,#100878_0%,#0345b8_55%,#0088d4_100%)] text-white shadow-[inset_0_2px_4px_rgba(102,210,255,0.55),inset_0_-4px_6px_rgba(9,4,77,0.65),0_6px_14px_rgba(9,4,77,0.4)] transition-[scale,filter] duration-200 hover:scale-105 hover:brightness-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan motion-reduce:transition-none sm:size-9";
  const arrowClass = "h-4 w-5 [filter:drop-shadow(0_-1px_0_rgba(255,255,255,0.7))_drop-shadow(0_2px_0_#0088d4)_drop-shadow(0_4px_2px_rgba(9,4,77,0.7))] sm:h-4 sm:w-5";

  return (
    <section
      aria-label="DSS lighting highlights"
      aria-roledescription="carousel"
      className="relative w-full bg-white"
    >
      <h1 className="sr-only">DSS LED lighting fixtures and pressure die-casting solutions</h1>
      {/* Cap the banner at the viewport space below the 80px / 86px navbar. */}
      <div className="relative h-[min(50vw,calc(100svh-80px))] w-full overflow-hidden bg-mist lg:h-[min(50vw,calc(100svh-86px))]">
        {banners.map((banner, index) => (
          <div
            key={banner.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${banners.length}: ${banner.title}`}
            aria-hidden={active !== index}
            inert={active !== index}
            className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${active === index ? "z-10 opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <Link href={banner.href} className="absolute inset-0 block focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-cyan">
              <Image
                src={banner.src}
                alt={banner.alt}
                fill
                sizes="100vw"
                preload={index === 0}
                loading={index === 0 ? undefined : "eager"}
                unoptimized
                className="object-fill"
              />
            </Link>
          </div>
        ))}
      </div>
      <button
        type="button"
        aria-label="Previous banner"
        onClick={() => select(active - 1)}
        className={`${controlClass} left-1 sm:left-2`}
      >
        <ArrowLeft className={arrowClass} strokeWidth={3} preserveAspectRatio="none" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label="Next banner"
        onClick={() => select(active + 1)}
        className={`${controlClass} right-1 sm:right-2`}
      >
        <ArrowRight className={arrowClass} strokeWidth={3} preserveAspectRatio="none" aria-hidden="true" />
      </button>
    </section>
  );
}
