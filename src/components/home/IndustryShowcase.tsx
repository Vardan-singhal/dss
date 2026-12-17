"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { ArrowUpRight, Building2, Factory, Footprints, Route, Users, Warehouse, X } from "lucide-react";
import styles from "./IndustryShowcase.module.css";
import pillStyles from "./HomeSectionPill.module.css";

const applications = [
  {
    name: "Roads & Highways",
    description: "Street and highway lighting fixtures engineered for roadways, arterial corridors and express routes.",
    image: "/new%20images/Roads-and-highways.webp",
    Icon: Route,
    href: "/products/led-street-lights",
    family: "LED Street Lights",
  },
  {
    name: "Industrial Facilities",
    description: "Durable die-cast illumination suited for manufacturing plants, processing lines and yards.",
    image: "/new%20images/industrial.webp",
    Icon: Factory,
    href: "/products/highbay-lights",
    family: "Highbay & Flood",
  },
  {
    name: "Warehouses",
    description: "Focused high bay fixtures built for storage aisles, distribution centres and loading zones.",
    image: "/new%20images/warehouses.webp",
    Icon: Warehouse,
    href: "/products/highbay-lights",
    family: "Highbay Lights",
  },
  {
    name: "Sports Infrastructure",
    description: "Multi-series flood lighting configurations supporting sports grounds, courts and training arenas.",
    image: "/new%20images/sports-infrastructure.webp",
    Icon: Footprints,
    href: "/products/led-flood-lights",
    family: "LED Flood Lights",
  },
  {
    name: "Commercial Spaces",
    description: "Clean COB and track lighting fixtures crafted for modern commercial interiors and retail spaces.",
    image: "/new%20images/Commercial-spaces.webp",
    Icon: Building2,
    href: "/products/cob-track-lights",
    family: "COB / Track Lights",
  },
  {
    name: "Public Infrastructure",
    description: "Solar and mains-powered luminaires serving civic pathways, parks and municipal environments.",
    image: "/new%20images/Public-infrastructure.webp",
    Icon: Users,
    href: "/products/solar-street-lights",
    family: "Solar Street Lights",
  },
];

const desktopLayout = "(min-width: 1024px)";

export function IndustryShowcase() {
  const id = useId();
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const active = hovered ?? focused ?? selected;
  const mobileApplication = selected === null ? undefined : applications[selected];

  function closeDetails() {
    const trigger = selected === null ? null : triggers.current[selected];
    setSelected(null);
    trigger?.focus({ preventScroll: true });
  }

  return (
    <section aria-labelledby="industries-title" className={styles.section}>
      <div className={styles.layout}>
        <header className={styles.heading}>
          <div>
            <p className={pillStyles.pill}>Where our fixtures make a difference</p>
            <h2 id="industries-title">
              Where Our Fixtures <span>Make a Difference</span>
            </h2>
          </div>
          <p className={styles.intro}>
            Expand any arched application panel to inspect real-world environments served by our fixture portfolio.
          </p>
        </header>

        <div className={styles.panels}>
          {applications.map(({ name, description, image, href, family, Icon }, index) => {
            const isOpen = active === index;
            const number = String(index + 1).padStart(2, "0");
            return (
              <article
                key={name}
                className={styles.panel}
                data-open={isOpen}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse" && window.matchMedia(desktopLayout).matches) {
                    setSelected(null);
                    setHovered(index);
                  }
                }}
                onPointerLeave={() => setHovered((current) => current === index ? null : current)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setFocused((current) => current === index ? null : current);
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape" && isOpen) {
                    triggers.current[index]?.focus({ preventScroll: true });
                    setHovered(null);
                    setFocused(null);
                    setSelected(null);
                  }
                }}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 45vw, 33vw"
                  className={styles.photo}
                />
                <button
                  ref={(element) => { triggers.current[index] = element; }}
                  type="button"
                  aria-label={name}
                  aria-expanded={isOpen}
                  className={styles.trigger}
                  onFocus={(event) => {
                    if (event.currentTarget.matches(":focus-visible") && window.matchMedia(desktopLayout).matches) {
                      setHovered(null);
                      setFocused(index);
                    }
                  }}
                  onClick={(event) => {
                    if (!window.matchMedia(desktopLayout).matches) {
                      setSelected((current) => current === index ? null : index);
                    } else if (event.detail === 0) {
                      setFocused(index);
                    } else if (hovered === null) {
                      setSelected((current) => current === index ? null : index);
                    }
                  }}
                >
                  <span className={styles.number} aria-hidden="true">{number}</span>
                  <span className={styles.label} aria-hidden="true">
                    <Icon />
                    <span>{name}</span>
                    <span className={styles.arrow}><ArrowUpRight /></span>
                  </span>
                </button>
                <div className={styles.expanded} aria-hidden={!isOpen}>
                  <div className={styles.copy}>
                    <p>{family}</p>
                    <h3>{name}</h3>
                    <p>{description}</p>
                  </div>
                  <Link href={href} tabIndex={isOpen ? 0 : -1} className={styles.arrow} aria-label={`Explore ${family} for ${name}`}>
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
          {mobileApplication && (
            <div
              role="region"
              aria-labelledby={`${id}-mobile-title`}
              className={styles.mobileDetails}
              onKeyDown={(event) => { if (event.key === "Escape") closeDetails(); }}
            >
              <Image src={mobileApplication.image} alt="" fill sizes="100vw" className={styles.photo} />
              <button type="button" className={`${styles.arrow} ${styles.close}`} aria-label="Close application details" onClick={closeDetails}
                ref={(element) => {
                  if (element && element.getClientRects().length) element.focus({ preventScroll: true });
                }}
              >
                <X aria-hidden="true" />
              </button>
              <div className={styles.mobileCopy}>
                <p>{mobileApplication.family}</p>
                <h3 id={`${id}-mobile-title`}>{mobileApplication.name}</h3>
                <p>{mobileApplication.description}</p>
                <Link href={mobileApplication.href} className={styles.mobileLink}>
                  Explore {mobileApplication.family} <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
