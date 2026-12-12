"use client";

import Link from "next/link";
import { ArrowUpRight, LampCeiling, LampWallUp, Spotlight, Sun, UtilityPole, type LucideIcon } from "lucide-react";
import { categories, categoryHref, getProductsByCategory, type Category } from "@/lib/products";
import { ButtonLink } from "../ui/ButtonLink";
import { MagneticOrb, ParallaxLayer, SplitLinesReveal, StaggerArc, StaggerArcItem } from "../ui/MotionPrimitives";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";

const oneLine: Record<Category["slug"], string> = {
  "led-street-lights": "Standard, ECO, DOB and SL-511 to SL-514 series for roads and public routes.",
  "solar-street-lights": "Integrated solar-powered LED street lights with panel and battery options.",
  "led-flood-lights": "GM, Locking, Diamond, Miami, Star and DOB series for wide-area lighting.",
  "highbay-lights": "Circular die-cast high bay fixtures for warehouses and tall production halls.",
  "cob-track-lights": "Directional COB and track fixtures for commercial and architectural spaces.",
};

const categoryIcons: Record<Category["slug"], LucideIcon> = {
  "led-street-lights": UtilityPole,
  "led-flood-lights": LampWallUp,
  "solar-street-lights": Sun,
  "highbay-lights": LampCeiling,
  "cob-track-lights": Spotlight,
};

function SculptedTile({
  category,
  num,
  parallax = false,
}: {
  category: Category;
  num: string;
  parallax?: boolean;
}) {
  const count = getProductsByCategory(category.slug).length;
  const Icon = categoryIcons[category.slug];
  const image = (
    <img
      src={category.image}
      alt={category.imageAlt}
      loading="lazy"
      decoding="async"
      className="blend-fixture h-full w-full object-contain transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:scale-[1.07]"
    />
  );

  return (
    <Link
      href={categoryHref(category.slug)}
      aria-label={`Explore ${category.name}`}
      className="portfolio-tile group relative isolate flex h-full overflow-hidden bg-surface-lens transition-shadow duration-700 hover:shadow-[0_38px_72px_-38px_rgba(3,69,184,0.48)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          backgroundImage:
            "radial-gradient(circle 380px at 56% 36%, rgba(0, 185, 237, 0.24), rgba(3, 69, 184, 0.08) 58%, transparent 100%)",
        }}
      />
      <div aria-hidden="true" className="portfolio-sweep pointer-events-none absolute -z-10" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[76%] top-[48%] -z-10 aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ocean/10 transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:border-cyan/35"
      />

      <div className="portfolio-copy relative z-10 flex flex-col items-start">
        <div className="mb-4 flex items-center gap-3.5">
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-ocean/10 text-royal">
            <Icon className="size-7" strokeWidth={1.5} aria-hidden="true" />
          </span>
          <span className="border-l border-ocean/50 py-1 pl-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-royal">
            {num} &middot; {count} listed
          </span>
        </div>
        <h3 className="text-product text-navy transition-colors duration-300 group-hover:text-royal">
          {category.name}
        </h3>
        <p className="mt-2 text-[14.5px] leading-snug text-body">{oneLine[category.slug]}</p>
        <MagneticOrb strength={0.2} className="mt-5 max-w-full">
          <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-navy px-3 py-2.5 sm:gap-2.5 sm:px-4 font-display text-[13px] font-bold text-white shadow-[0_14px_28px_-12px_rgba(16,8,120,0.6)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:gap-3.5 group-hover:bg-brand">
            Explore Products
            <ArrowUpRight className="size-4 shrink-0 text-cyan transition-all duration-500 group-hover:rotate-45 group-hover:text-white" aria-hidden="true" />
          </span>
        </MagneticOrb>
      </div>

      <div className="portfolio-image pointer-events-none absolute">
        {parallax ? (
          <ParallaxLayer fromY={18} toY={-22} className="h-full w-full">
            {image}
          </ParallaxLayer>
        ) : image}
      </div>
    </Link>
  );
}

export function PortfolioBento() {
  const bySlug = Object.fromEntries(categories.map((c) => [c.slug, c])) as Record<Category["slug"], Category>;

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="section-space">
      <div className="container-dss">
        <div className="section-heading-row flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <SectionHeader
            eyebrow="Our product portfolio"
            title={
              <span id="portfolio-title">
                <SplitLinesReveal
                  lines={[
                    "Engineered Fixtures.",
                    <span key="endless" className="text-brand">
                      Endless Possibilities.
                    </span>,
                  ]}
                />
              </span>
            }
          />
          <Reveal delay={0.18} className="max-w-md lg:pb-1">
            <p className="text-[15.5px] leading-relaxed text-body">
              Five architectural lighting families, each with its own series and catalogue configurations. Select a
              category silhouette to explore models.
            </p>
            <ButtonLink href="/products" variant="ghost" arrow size="sm" className="mt-4 -ml-5">
              View all categories
            </ButtonLink>
          </Reveal>
        </div>

        <StaggerArc className="section-content grid gap-6 md:grid-cols-2 xl:grid-cols-6" stagger={0.1}>
          {([
            "led-street-lights",
            "led-flood-lights",
            "solar-street-lights",
            "highbay-lights",
            "cob-track-lights",
          ] as const).map((slug, index) => (
            <StaggerArcItem
              key={slug}
              className={index < 2 ? "xl:col-span-3" : "xl:col-span-2"}
            >
              <SculptedTile
                category={bySlug[slug]}
                num={String(index + 1).padStart(2, "0")}
                parallax={index < 2}
              />
            </StaggerArcItem>
          ))}
        </StaggerArc>
      </div>
    </section>
  );
}
