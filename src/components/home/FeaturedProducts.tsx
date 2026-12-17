"use client";

import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring, type Variants } from "framer-motion";
import { ArrowRight, Barcode, Layers, LampWallUp, RectangleHorizontal, Spotlight, Sun, UtilityPole, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { enquiryHref, getCategory, productHref, products } from "@/lib/products";
import styles from "./FeaturedProducts.module.css";
import pillStyles from "./HomeSectionPill.module.css";

const featured = [
  { slug: "sl-511", label: "LED Street Light Fixtures", Icon: UtilityPole, cutout: "/images/featured-products/sl-511.webp", scene: "/images/featured-products/night-highway.webp" },
  { slug: "standard-street", label: "Standard Street Light Fixtures", Icon: LampWallUp, cutout: "/images/featured-products/standard-street.webp", scene: "/images/featured-products/city-street.webp" },
  { slug: "ssl-series", label: "Solar Street Light Fixtures", Icon: Sun, cutout: "/images/portfolio/solar-street-light.webp", scene: "/images/industries/public.webp" },
  { slug: "gm-series", label: "LED Flood Light Fixtures", Icon: RectangleHorizontal, cutout: "/images/featured-products/gm-series.webp", scene: "/images/portfolio/commercial-facade.webp" },
  { slug: "highbay-fixtures", label: "Highbay Light Fixtures", Icon: Layers, cutout: "/images/portfolio/highbay.webp", scene: "/images/industries/warehouse.webp" },
  { slug: "cob-track-fixtures", label: "COB / Track Light Fixtures", Icon: Spotlight, cutout: "/images/portfolio/cob-track.webp", scene: "/images/portfolio/retail-interior.webp" },
].map((entry) => {
  const product = products.find(({ slug }) => slug === entry.slug)!;
  return { ...entry, product, category: getCategory(product.category)! };
});

const ease = [0.22, 1, 0.36, 1] as const;
const fullMask = "polygon(0 0, 142% 0, 100% 100%, 0 100%)";
const diagonalMask = "polygon(0 0, 20% 0, -22% 100%, 0 100%)";
const rise: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: 0.62, delay, ease } }),
  still: { opacity: 1, y: 0, transition: { duration: 0 } },
};
const heading: Variants = {
  hidden: { y: "112%" },
  visible: (delay: number) => ({ y: "0%", transition: { duration: 0.7, delay, ease } }),
  still: { y: "0%", transition: { duration: 0 } },
};

function Ribbons({ id }: { id: string }) {
  return (
    <svg className={styles.ribbons} viewBox="0 0 1680 940" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-upper`} x1="35%" y1="95%" x2="96%" y2="5%">
          <stop stopColor="#0345b8" stopOpacity="0" />
          <stop offset=".62" stopColor="#0088d4" stopOpacity=".4" />
          <stop offset="1" stopColor="#00b9ed" stopOpacity=".74" />
        </linearGradient>
        <linearGradient id={`${id}-lower`} x1="17%" y1="95%" x2="85%" y2="21%">
          <stop stopColor="#0345b8" stopOpacity=".2" />
          <stop offset=".52" stopColor="#00b9ed" stopOpacity=".83" />
          <stop offset="1" stopColor="#0345b8" stopOpacity=".28" />
        </linearGradient>
        <linearGradient id={`${id}-edge`}>
          <stop offset=".18" stopColor="#0345b8" stopOpacity="0" />
          <stop offset=".58" stopColor="#0088d4" />
          <stop offset=".78" stopColor="#19d9f8" />
          <stop offset="1" stopColor="#0345b8" />
        </linearGradient>
      </defs>
      <path d="M0 0H1240C1090 76 1115 198 823 172C682 160 609 181 0 151Z" fill={`url(#${id}-upper)`} />
      <path d="M0 151C609 181 682 160 823 172C1115 198 1090 76 1240 0" fill="none" stroke={`url(#${id}-edge)`} strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      <path d="M853 940C1034 847 1136 863 1268 886C1449 917 1596 883 1680 808V940Z" fill={`url(#${id}-lower)`} />
      <path d="M1180 940C1384 860 1556 905 1680 808V940Z" fill="#042145" />
      <path d="M853 940C1034 847 1136 863 1268 886M1180 940C1384 860 1556 905 1680 808" fill="none" stroke={`url(#${id}-edge)`} strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function FeaturedProducts() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const section = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const entered = useInView(section, { once: true });
  const reduced = useReducedMotion();
  const positionX = useMotionValue(0);
  const positionY = useMotionValue(0);
  const x = useSpring(positionX, { stiffness: 108, damping: 24 });
  const y = useSpring(positionY, { stiffness: 108, damping: 24 });
  const { product, category, cutout, scene } = featured[selected];
  const duration = reduced ? 0 : 0.62;
  const entrance = reduced ? "still" : entered ? "visible" : "hidden";
  const specs = [
    { label: "Model", value: product.model, Icon: Barcode },
    { label: "Suitable wattage", value: product.wattage ?? "On request", Icon: Zap },
    { label: "Fixture type", value: product.fixtureType, Icon: Layers },
  ];

  function selectWithKeyboard(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % featured.length; break;
      case "ArrowLeft": next = (index - 1 + featured.length) % featured.length; break;
      case "Home": next = 0; break;
      case "End": next = featured.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  function trackProduct(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    positionX.set(((event.clientX - rect.left) / rect.width - 0.5) * 15);
    positionY.set(((event.clientY - rect.top) / rect.height - 0.5) * 11);
  }

  return (
    <section
      id="featured-products"
      ref={section}
      aria-labelledby="featured-products-title"
      className={styles.section}
    >
      <Ribbons id={id} />
      <div className={styles.layout}>
        <div className={styles.intro}>
          <motion.p className={pillStyles.pill} variants={rise} initial="hidden" animate={entrance} custom={0}>
            Our Products
          </motion.p>
          <h2 id="featured-products-title" className={styles.heading}>
            <span><motion.span initial="hidden" animate={entrance} variants={heading} custom={0.05}>Discover Our</motion.span></span>
            <span><motion.span initial="hidden" animate={entrance} variants={heading} custom={0.13}>LED Fixture Range</motion.span></span>
          </h2>
          <motion.p className={styles.description} variants={rise} initial="hidden" animate={entrance} custom={0.16}>
            Versatile, durable and energy-efficient lighting solutions for every application.
          </motion.p>
        </div>

        <motion.div
          className={styles.catalogue}
          initial={{ opacity: 0, x: 15 }}
          animate={entered || reduced ? { opacity: 1, x: 0 } : undefined}
          transition={{ duration, ease }}
        >
          <Link href="/products" className={styles.button}>Explore Products <ArrowRight aria-hidden="true" /></Link>
        </motion.div>

        <div className={styles.tabs} role="tablist" aria-label="Featured fixtures">
          {featured.map(({ slug, label, Icon }, index) => (
            <motion.button
              key={slug}
              ref={(element) => { tabs.current[index] = element; }}
              id={`${id}-tab-${slug}`}
              role="tab"
              type="button"
              aria-selected={selected === index}
              aria-controls={`${id}-panel`}
              tabIndex={selected === index ? 0 : -1}
              onClick={() => setSelected(index)}
              onKeyDown={(event) => selectWithKeyboard(event, index)}
              className={styles.tab}
              variants={rise}
              initial="hidden"
              animate={entrance}
              custom={0.17 + index * 0.06}
            >
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </motion.button>
          ))}
        </div>

        <motion.div
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${product.slug}`}
          className={styles.showcase}
          initial={{ opacity: 0 }}
          animate={entered || reduced ? { opacity: 1 } : undefined}
          transition={{ duration, ease }}
          onPointerMove={trackProduct}
          onPointerLeave={() => { positionX.set(0); positionY.set(0); }}
        >
          <div className={styles.backdrop} aria-hidden="true">
            <AnimatePresence initial={false}>
              <motion.div key={scene} className={styles.scene} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration }}>
                <Image src={scene} alt="" fill sizes="(max-width: 759px) 100vw, 70vw" />
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div
            className={styles.fixture}
            initial={{ y: 12, scale: 0.96 }}
            animate={entered || reduced ? { y: 0, scale: 1 } : undefined}
            transition={{ duration, ease }}
          >
            <span className={styles.pedestal} aria-hidden="true" />
            <motion.span key={product.slug} className={styles.arc} aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration }} />
            <motion.div className={styles.parallax} style={{ x, y }}>
              <AnimatePresence initial={false}>
                <motion.div
                  key={product.slug}
                  className={styles.cutout}
                  data-model={product.slug}
                  initial={{ opacity: 0, y: reduced ? 0 : 14, scale: reduced ? 1 : 0.94, clipPath: reduced ? fullMask : diagonalMask }}
                  animate={{ opacity: 1, y: 0, scale: 1, clipPath: fullMask }}
                  exit={{ opacity: 0, y: reduced ? 0 : -9 }}
                  transition={{ duration, ease }}
                >
                  <Image src={cutout} alt={product.imageAlt} fill sizes="(max-width: 759px) 72vw, 33vw" loading={selected === 0 ? "lazy" : "eager"} />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>

          <div className={styles.details}>
            <div className={styles.summary} aria-live="polite" aria-atomic="true">
              <motion.div key={product.slug} initial={{ opacity: 0, y: 11 }} animate={{ opacity: 1, y: 0 }} transition={{ duration, ease }}>
                <p className={styles.series}>{product.seriesLabel}</p>
                <div className={styles.productTitle} data-long={product.title.length > 20}>
                  <h3>{product.title}</h3>
                  {product.title.replaceAll(" ", "") !== category.name.replaceAll(" ", "") && <p className={styles.category}>{category.name}</p>}
                </div>
              </motion.div>
            </div>

            <motion.dl className={styles.specs} key={product.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration, delay: reduced ? 0 : 0.12 }}>
              {specs.map(({ label, value, Icon }) => (
                <div key={label}>
                  <Icon aria-hidden="true" />
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </motion.dl>

            <div className={styles.actions}>
              <Link href={productHref(product)} className={`${styles.button} ${styles.lightButton}`}>View Details <ArrowRight aria-hidden="true" /></Link>
              <Link href={enquiryHref(product.category, product.model)} className={styles.button}>Enquire Now <ArrowRight aria-hidden="true" /></Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
