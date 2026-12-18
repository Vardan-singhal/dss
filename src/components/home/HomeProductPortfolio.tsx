"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, Building2, LampCeiling, LampWallUp, Route, Spotlight, Store, Sun, UtilityPole, Warehouse } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { categories, categoryHref, type CategorySlug } from "@/lib/products";
import styles from "./HomeProductPortfolio.module.css";
import pillStyles from "./HomeSectionPill.module.css";

const applications = [
  {
    slug: "led-street-lights", title: "Urban Roads & Highways", titleLines: ["LED Street", "Light Fixtures"],
    cutout: "/images/featured-products/dss-sl-40f-transparent.webp",
    scene: "/new%20images/LED-street-light-fixtures-poster.webp", alt: "Illuminated urban highway interchange at night",
    ProductIcon: UtilityPole, ApplicationIcon: Route,
  },
  {
    slug: "led-flood-lights", title: "Commercial Exteriors", titleLines: ["LED Flood", "Light Fixtures"],
    cutout: "/images/featured-products/dss-fl-gm30-transparent.webp",
    scene: "/new%20images/LED-flood-light-fixtures-poster.webp", alt: "Wall-mounted floodlights illuminating a commercial building exterior at night",
    ProductIcon: LampWallUp, ApplicationIcon: Building2,
  },
  {
    slug: "solar-street-lights", title: "Outdoor Roads & Pathways", titleLines: ["Solar Street", "Light Fixtures"],
    cutout: "/images/featured-products/dss-ssl-501-transparent.webp",
    scene: "/new%20images/Solar-street-light-fixtures-poster.webp", alt: "Solar-powered streetlights illuminating a tree-lined road at dusk",
    ProductIcon: Sun, ApplicationIcon: Sun,
  },
  {
    slug: "highbay-lights", title: "Warehouses & Factories", titleLines: ["Highbay", "Light Fixtures"],
    cutout: "/images/featured-products/dss-hb-100-pc-lens-transparent.webp",
    scene: "/new%20images/Highbay-light-fixtures-poster.webp", alt: "Suspended highbay lights illuminating a steel-frame warehouse",
    ProductIcon: LampCeiling, ApplicationIcon: Warehouse,
  },
  {
    slug: "cob-track-lights", title: "Commercial Interiors", titleLines: ["COB/Track", "Light Fixtures"],
    cutout: "/images/featured-products/dss-c-50-clamp-transparent.webp",
    scene: "/new%20images/COB-Track-light-fixtures-poster.webp", alt: "Ceiling-mounted track spotlights illuminating wooden display shelves",
    ProductIcon: Spotlight, ApplicationIcon: Store,
  },
] satisfies { slug: CategorySlug; title: string; titleLines: string[]; cutout: string; scene: string; alt: string; ProductIcon: typeof Route; ApplicationIcon: typeof Route }[];

const fixtures = applications.map((application) => {
  const category = categories.find(({ slug }) => slug === application.slug)!;
  return {
    ...category,
    ...application,
  };
});

const ease = [0.22, 1, 0.36, 1] as const;
const openMask = "polygon(0 0, 145% 0, 100% 100%, 0 100%)";
const closedMask = "polygon(0 0, 43% 0, 0 100%, 0 100%)";
const framePath = "M .045 .996 C .012 .996 .004 .942 .031 .866 L .238 .164 Q .289 .006 .367 .006 H .95 Q 1.019 .006 .984 .146 L .757 .865 Q .718 .996 .657 .996 Z";
const reveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: 0.62, delay, ease } }),
  still: { opacity: 1, y: 0, transition: { duration: 0 } },
};
const heading: Variants = {
  hidden: { y: "110%" },
  visible: (index: number) => ({ y: "0%", transition: { duration: 0.68, delay: index * 0.09, ease } }),
  still: { y: "0%", transition: { duration: 0 } },
};

export function HomeProductPortfolio() {
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const frameId = useId();
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { amount: 0.25 });
  const entered = useInView(section, { once: true });
  const reducedMotion = useReducedMotion();
  const featured = fixtures[selected];
  const ApplicationIcon = featured.ApplicationIcon;
  const rotating = inView && !hovered && !focused && !interacting && !reducedMotion;
  const entrance = reducedMotion ? "still" : entered ? "visible" : "hidden";
  const duration = reducedMotion ? 0 : 0.62;

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setSelected((index) => (index + 1) % fixtures.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [rotating, selected]);

  return (
    <section
      ref={section}
      id="portfolio"
      aria-labelledby="portfolio-title"
      className={styles.portfolio}
      data-in-view={inView}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onPointerDown={(event) => { if (event.pointerType !== "mouse") setInteracting(true); }}
      onPointerUp={() => setInteracting(false)}
      onPointerCancel={() => setInteracting(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
    >
      <div className={styles.upper}>
        <div className={styles.intro}>
          <motion.p className={pillStyles.pill} variants={reveal} animate={entrance} initial="hidden" custom={0}>
            Our Solutions
          </motion.p>
          <h2 id="portfolio-title" className={styles.heading}>
            <span className={styles.headingMask}>
              <motion.span variants={heading} animate={entrance} initial="hidden" custom={0}>Explore Our</motion.span>
            </span>
            <span className={styles.headingMask}>
              <motion.span variants={heading} animate={entrance} initial="hidden" custom={1}>
                <span className={styles.accent}>LED Fixture</span> Range
              </motion.span>
            </span>
          </h2>
          <motion.div className={styles.introDetails} variants={reveal} animate={entrance} initial="hidden" custom={0.16}>
            <p>Five architectural lighting families, each with its own series and catalogue configurations.</p>
            <Link href="/products" className={styles.cta}>Explore Products <ArrowRight aria-hidden="true" /></Link>
          </motion.div>
        </div>

        <div className={styles.stage}>
          <div className={styles.backplates} aria-hidden="true" />
          <svg className={styles.definitions} aria-hidden="true">
            <defs>
              <clipPath id={`${frameId}-clip`} clipPathUnits="objectBoundingBox"><path d={framePath} /></clipPath>
              <linearGradient id={`${frameId}-edge`} x1="0%" y1="65%" x2="100%" y2="10%">
                <stop stopColor="#f0f7ff" />
                <stop offset=".28" stopColor="#00b9ed" />
                <stop offset=".62" stopColor="#ffffff" />
                <stop offset="1" stopColor="#0088d4" stopOpacity=".27" />
              </linearGradient>
            </defs>
          </svg>
          <motion.div
            className={styles.frame}
            initial={{ opacity: 0, clipPath: closedMask }}
            animate={entered || reducedMotion ? { opacity: 1, clipPath: openMask } : undefined}
            transition={{ duration: reducedMotion ? 0 : 0.76, ease }}
          >
            <div id={`${frameId}-scene`} className={styles.scene} style={{ clipPath: `url(#${frameId}-clip)` }}>
              <AnimatePresence initial={false}>
                <motion.div
                  className={styles.sceneLayer}
                  key={featured.slug}
                  initial={{ opacity: 0, clipPath: reducedMotion ? openMask : closedMask, scale: reducedMotion ? 1 : 1.04 }}
                  animate={{ opacity: 1, clipPath: openMask, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration, ease }}
                >
                  <Image src={featured.scene} alt={featured.alt} fill sizes="(max-width: 699px) 100vw, 65vw" loading={selected === 0 ? "lazy" : "eager"} />
                </motion.div>
              </AnimatePresence>
            </div>
            <svg className={styles.frameEdge} viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
              <path d={framePath} fill="none" stroke={`url(#${frameId}-edge)`} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
              <path className={styles.edgeShine} pathLength="1" d={framePath} fill="none" stroke="#00b9ed" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            </svg>
          </motion.div>

          <motion.div
            className={styles.info}
            initial={{ opacity: 0, x: 25 }}
            animate={entered || reducedMotion ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration, ease, delay: reducedMotion ? 0 : 0.17 }}
          >
            <div className={styles.application} aria-live={rotating ? "off" : "polite"}>
              <motion.div key={featured.slug} initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration, ease }}>
                <ApplicationIcon aria-hidden="true" />
                <Link href={categoryHref(featured.slug)} aria-label={`${featured.title}. Browse ${featured.name}`}>{featured.title}</Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <ul className={styles.cards} aria-label="Fixture categories">
        {fixtures.map(({ slug, name, titleLines, cutout, ProductIcon }, index) => (
          <motion.li key={slug} variants={reveal} initial="hidden" animate={entrance} custom={0.17 + 0.06 * index}>
            <h3>
              <button
                type="button"
                aria-label={name}
                aria-pressed={selected === index}
                aria-controls={`${frameId}-scene`}
                className={styles.card}
                onClick={() => setSelected(index)}
              >
                <span className={styles.cardShape} aria-hidden="true" />
                <span className={styles.product}>
                  <Image src={cutout} alt="" fill sizes="(max-width: 1099px) 165px, 13vw" />
                </span>
                <span className={styles.cardLabel}>
                  <span className={styles.cardIcon}><ProductIcon aria-hidden="true" /></span>
                  <span className={styles.cardTitle}>{titleLines[0]}<br />{titleLines[1]}</span>
                </span>
              </button>
            </h3>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
