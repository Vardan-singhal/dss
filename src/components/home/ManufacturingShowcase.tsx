"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Cpu, Drill, Droplet, Factory, FlaskConical, Layers, Settings, ShieldCheck, SprayCan, Wrench } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PRECISE_EASE } from "../ui/MotionPrimitives";
import styles from "./ManufacturingShowcase.module.css";

export const capabilities = [
  {
    name: "Pressure Die Casting",
    Icon: Factory,
    tag: "Forming",
    description:
      "Pressure die casting of ADC-12 aluminium components, forming the structural housings and thermal fin geometry of DSS LED fixtures.",
    image: "/images/diecast.jpg",
  },
  {
    name: "VMC & CNC Machining",
    Icon: Cpu,
    tag: "Precision",
    description:
      "Vertical machining centre and CNC operations engineered for accurate seating faces, tolerances and repeatable fixture interfaces.",
    image: "/images/cnc.jpg",
  },
  {
    name: "Tool Room",
    Icon: Wrench,
    tag: "Tooling",
    description:
      "In-house tool room supporting die upkeep, holding fixtures and dedicated machining tooling across production runs.",
    image: "/images/cnc.jpg",
  },
  {
    name: "Powder Coating",
    Icon: SprayCan,
    tag: "Surface",
    description:
      "Controlled powder-coated surface finishing delivering consistent colour depth and protective coverage for outdoor luminaires.",
    image: "/images/powder-coating.jpg",
  },
  {
    name: "Power Press",
    Icon: Layers,
    tag: "Forming",
    description:
      "Dedicated power press infrastructure for pressed, blanked and formed brackets and ancillary sheet-metal parts.",
    image: "/images/factory.jpg",
  },
  {
    name: "Drilling & Tapping",
    Icon: Drill,
    tag: "Machining",
    description:
      "Repeatable drilling and tapping operations preparing housings for stainless-steel fasteners, mounting clamps and cable glands.",
    image: "/images/cnc.jpg",
  },
  {
    name: "Special Purpose Machines",
    Icon: Settings,
    tag: "Automation",
    description:
      "Special purpose machines (SPM) tailored around dedicated repetitive operations for fixture-component consistency.",
    image: "/images/diecast.jpg",
  },
  {
    name: "Pre-treatment",
    Icon: Droplet,
    tag: "Surface",
    description:
      "Multi-stage surface preparation processes conditioning die-cast aluminium parts prior to protective coating application.",
    image: "/images/powder-coating.jpg",
  },
  {
    name: "Research & Development",
    Icon: FlaskConical,
    tag: "Engineering",
    description:
      "In-house research and development focused on practical fixture architectures, die design and housing refinements.",
    image: "/images/inspection.jpg",
  },
  {
    name: "Product Inspection",
    Icon: ShieldCheck,
    tag: "Verification",
    description:
      "Structured component and finished-fixture inspection checking dimensional accuracy, finish and build readiness.",
    image: "/images/inspection.jpg",
  },
];

function Waves() {
  return (
    <svg className={styles.waves} viewBox="0 0 1774 887" preserveAspectRatio="none" aria-hidden="true">
      <path d="M242 0H1774C1648 77 1577 44 1468 22C1201-30 1004 67 835 78C660 90 593-9 292 24Z" fill="#ffffff" opacity=".32" />
      <path d="M242 0H1774C1648 77 1577 44 1468 22C1201-30 1004 67 835 78C660 90 593-9 292 24" fill="none" stroke="#ffffff" strokeWidth="2" opacity=".82" vectorEffect="non-scaling-stroke" />
      <path d="M0 759C99 845 182 873 301 887H0Z" fill="#c5dafa" opacity=".65" />
      <path d="M0 815C112 874 166 884 268 887H0Z" fill="#aed8fa" opacity=".46" />
      <path d="M1774 236C1665 254 1640 347 1495 405C1379 454 1394 521 1516 529C1624 535 1680 575 1774 660Z" fill="#d1e8fc" opacity=".43" />
      <path d="M1334 887C1512 872 1594 797 1774 823V887Z" fill="#c5e5fc" opacity=".57" />
    </svg>
  );
}

export function ManufacturingShowcase() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const reducedMotion = useReducedMotion();
  const capability = capabilities[active];
  const processNumber = String(active + 1).padStart(2, "0");

  useEffect(() => {
    const rail = list.current;
    const current = rail?.children[active];
    if (!rail || !current || rail.scrollWidth <= rail.clientWidth) return;
    const railBox = rail.getBoundingClientRect();
    const itemBox = current.getBoundingClientRect();
    if (itemBox.left >= railBox.left && itemBox.right <= railBox.right) return;
    const shift = itemBox.left + itemBox.width / 2 - (railBox.left + railBox.width / 2);
    rail.scrollBy({ left: shift, behavior: reducedMotion ? "instant" : "smooth" });
  }, [active, reducedMotion]);

  function step(delta: number) {
    setActive((previous) => (previous + delta + capabilities.length) % capabilities.length);
  }

  return (
    <section id="manufacturing-capabilities" aria-labelledby="manufacturing-title" className={styles.section}>
      <Waves />
      <div className={styles.layout}>
        <header className={styles.header}>
          <div className={styles.heading}>
            <p className={styles.eyebrow}>Built with precision</p>
            <h2 id="manufacturing-title">
              Advanced Manufacturing <span>&amp; Processing Facilities</span>
            </h2>
          </div>
          <div className={styles.controls}>
            <div className={styles.steps} role="group" aria-label="Browse manufacturing processes">
              <button type="button" onClick={() => step(-1)} aria-label="Previous capability">
                <ArrowLeft aria-hidden="true" />
              </button>
              <span className={styles.count}><strong>{processNumber}</strong>/{capabilities.length}</span>
              <button type="button" onClick={() => step(1)} aria-label="Next capability">
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
            <Link href="/manufacturing" className={styles.facility}>
              Explore Facility <span><ArrowRight aria-hidden="true" /></span>
            </Link>
          </div>
        </header>

        <div className={styles.body}>
          <ol ref={list} aria-label="Manufacturing capabilities" className={styles.processes}>
            {capabilities.map(({ name, tag, Icon }, index) => {
              const selected = index === active;
              return (
                <li key={name}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    aria-controls="manufacturing-process"
                    onClick={() => setActive(index)}
                    className={styles.process}
                  >
                    <span className={styles.icon}><Icon aria-hidden="true" /></span>
                    <span className={styles.processName}>{name}</span>
                    {selected && <span className={styles.tag}>{tag}</span>}
                  </button>
                </li>
              );
            })}
          </ol>

          <figure className={styles.figure}>
            <div className={styles.stage}>
              <span className={styles.unit}>{processNumber}. Process Unit</span>
              <div className={styles.frame}>
                <AnimatePresence initial={false}>
                  <motion.div
                    key={capability.image}
                    className={styles.photo}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.45, ease: PRECISE_EASE }}
                  >
                    <Image
                      src={capability.image}
                      alt=""
                      fill
                      sizes="(max-width: 759px) 95vw, 55vw"
                      loading={active === 0 ? "eager" : "lazy"}
                    />
                  </motion.div>
                </AnimatePresence>
                <div id="manufacturing-process" className={styles.description} aria-live="polite" aria-atomic="true">
                  <motion.div key={capability.name} initial={false} animate={{ opacity: [0.55, 1] }} transition={{ duration: reducedMotion ? 0 : 0.32 }}>
                    <p className={styles.stageLabel}><span />{capability.tag} Stage {processNumber}</p>
                    <h3>{capability.name}</h3>
                    <p>{capability.description}</p>
                  </motion.div>
                </div>
              </div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
