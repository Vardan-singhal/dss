import Image from "next/image";
import {
  Building2,
  CheckCircle2,
  Eye,
  Gem,
  Handshake,
  Infinity as InfinityIcon,
  Leaf,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import type { ReactNode } from "react";
import s from "./AboutWhoWeAre.module.css";

const values = [
  "Integrity in everything we do",
  "People at the core",
  "Innovation for a better tomorrow",
  "Commitment to long-term partnerships",
];

const bottomPillars = [
  { icon: Leaf, label: "People-Centric", accent: false },
  { icon: Handshake, label: "Collaborative", accent: true },
  { icon: TrendingUp, label: "Progressive", accent: false },
  { icon: ShieldCheck, label: "Trustworthy", accent: true },
  { icon: InfinityIcon, label: "Sustainable", accent: false },
];

type PanelVariant = "mission" | "culture" | "vision" | "values";

const panelPaths: Record<PanelVariant, string> = {
  mission: "M 54 2 L 548 2 Q 574 2 569 27 L 528 188 Q 522 213 496 213 L 28 213 Q 3 213 9 188 L 30 27 Q 34 2 54 2 Z",
  culture: "M 52 2 L 488 2 Q 514 2 520 27 L 566 188 Q 572 213 546 213 L 28 213 Q 3 213 9 188 L 30 27 Q 34 2 52 2 Z",
  vision: "M 32 2 L 548 2 Q 574 2 569 27 L 546 188 Q 541 213 515 213 L 84 213 Q 58 213 50 188 L 12 27 Q 4 2 32 2 Z",
  values: "M 80 2 L 548 2 Q 574 2 569 27 L 546 188 Q 541 213 515 213 L 32 213 Q 6 213 12 188 L 56 27 Q 62 2 80 2 Z",
};

function GeometricPanel({
  variant,
  side,
  icon: Icon,
  title,
  placementClass,
  children,
}: {
  variant: PanelVariant;
  side: "left" | "right";
  icon: typeof Target;
  title: string;
  placementClass: string;
  children: ReactNode;
}) {
  const gradId = `who-panel-${variant}`;
  const borderId = `who-border-${variant}`;

  return (
    <div className={`${s.panel} ${s.panelMobileBg} ${placementClass}`}>
      {/* Desktop custom geometric SVG trapezoidal panel background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 580 215"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#edf7ff" />
            <stop offset="48%" stopColor="#cfe8fa" />
            <stop offset="100%" stopColor="#a8d5f3" />
          </linearGradient>
          <linearGradient id={borderId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#c5e5fa" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#00d4f5" stopOpacity="0.65" />
          </linearGradient>
        </defs>
        <path
          d={panelPaths[variant]}
          fill={`url(#${gradId})`}
          stroke={`url(#${borderId})`}
          strokeWidth="1.6"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Straight, horizontally aligned panel content */}
      <div className={`${s.panelContent} ${side === "left" ? s.panelContentLeft : s.panelContentRight}`}>
        <span className={s.iconBox} aria-hidden="true">
          <Icon strokeWidth={1.75} />
        </span>

        <span className={s.separator} aria-hidden="true" />

        <div className="min-w-0 flex-1">
          <h3 className={s.panelHeading}>{title}</h3>
          <span className={s.panelUnderline} aria-hidden="true" />
          <div className={s.panelBody}>{children}</div>
        </div>
      </div>
    </div>
  );
}

export function AboutWhoWeAre() {
  return (
    <section aria-labelledby="who-we-are-title" className={s.section}>
      {/* Layered SVG background curves, waves, and bottom-right contour lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1680 896"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      >
        <defs>
          <linearGradient id="who-tl-outer" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4ec8ff" stopOpacity="0.9" />
            <stop offset="65%" stopColor="#008de0" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#075bb5" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="who-tl-mid" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#008de0" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#06376b" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="who-tr-accent" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#075bb5" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#032448" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="who-bottom-dark" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#032448" stopOpacity="0.94" />
            <stop offset="55%" stopColor="#042c56" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#06376b" stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id="who-bottom-glow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d4f5" stopOpacity="0.15" />
            <stop offset="22%" stopColor="#00d4f5" stopOpacity="0.95" />
            <stop offset="52%" stopColor="#eaf6ff" stopOpacity="0.9" />
            <stop offset="82%" stopColor="#008de0" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#00d4f5" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="who-br-light" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#008de0" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#00d4f5" stopOpacity="0.72" />
          </linearGradient>
        </defs>

        {/* Top-left layered flowing curves */}
        <path d="M 0 0 L 340 0 C 220 75 110 155 0 250 Z" fill="url(#who-tl-outer)" />
        <path d="M 0 0 L 490 0 C 310 95 160 190 0 365 Z" fill="url(#who-tl-mid)" />
        <path
          d="M 0 230 C 165 115 315 48 485 0"
          fill="none"
          stroke="rgba(234, 246, 255, 0.45)"
          strokeWidth="2"
        />

        {/* Upper-right subtle curved accent */}
        <path d="M 1160 0 L 1680 0 L 1680 420 C 1510 265 1350 130 1160 0 Z" fill="url(#who-tr-accent)" />
        <path
          d="M 1680 120 C 1520 225 1405 320 1320 430"
          fill="none"
          stroke="rgba(0, 212, 245, 0.24)"
          strokeWidth="1.5"
        />

        {/* Lower sweeping dark-blue wave + glowing upper rim */}
        <path
          d="M 0 825 C 210 735 440 725 840 730 C 1180 735 1440 720 1680 685 L 1680 896 L 0 896 Z"
          fill="url(#who-bottom-dark)"
        />
        <path
          d="M 0 825 C 210 735 440 725 840 730 C 1180 735 1440 720 1680 685"
          fill="none"
          stroke="url(#who-bottom-glow)"
          strokeWidth="2.5"
        />

        {/* Bottom-right lighter-blue curved sweep and fine contour lines */}
        <path
          d="M 780 896 C 1090 855 1380 810 1680 740 L 1680 896 Z"
          fill="url(#who-br-light)"
        />
        <path d="M 1140 896 C 1340 865 1520 820 1680 760" fill="none" stroke="rgba(197, 229, 250, 0.22)" strokeWidth="1" />
        <path d="M 1220 896 C 1400 870 1550 835 1680 785" fill="none" stroke="rgba(197, 229, 250, 0.18)" strokeWidth="1" />
        <path d="M 1310 896 C 1455 876 1580 850 1680 810" fill="none" stroke="rgba(197, 229, 250, 0.14)" strokeWidth="1" />
      </svg>

      <div className={s.inner}>
        {/* Area 1 – Section Introduction */}
        <div className="mx-auto max-w-4xl text-center">
          <div className={s.eyebrowRow}>
            <span aria-hidden="true" className={s.eyebrowLineLeft} />
            <span aria-hidden="true" className={s.eyebrowGem} />
            <span className={s.eyebrowText}>Who We Are</span>
            <span aria-hidden="true" className={s.eyebrowLineRight} />
          </div>

          <h2 id="who-we-are-title" className={s.mainHeading}>
            Driven by People. Guided by <span className={s.purposeHighlight}>Purpose.</span>
          </h2>

          <p className={s.leadText}>
            A values-led team committed to creating lasting value for our customers, partners and communities.
          </p>
        </div>

        {/* Area 2 – Symmetrical 3-Column x 2-Row Composition */}
        <div className={s.stage}>
          {/* Central Circular "Our People" Composition */}
          <div
            className={`${s.medallionCol} order-1 md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:row-span-2`}
          >
            {/* Outer Orbit Ring + Partial Cyan Arc + 3 Orbital Nodes */}
            <svg
              aria-hidden="true"
              viewBox="0 0 480 480"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              <defs>
                <linearGradient id="who-orbit-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#c5e5fa" stopOpacity="0.65" />
                  <stop offset="50%" stopColor="#00d4f5" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#008de0" stopOpacity="0.5" />
                </linearGradient>
              </defs>
              {/* Thin full orbit circle */}
              <circle cx="240" cy="240" r="228" stroke="url(#who-orbit-stroke)" strokeWidth="1.5" />
              {/* Partial bright cyan arc (approx 12:30 to 2:00) */}
              <path
                d="M 285 16 A 228 228 0 0 1 438 126"
                stroke="#00d4f5"
                strokeWidth="11"
                strokeLinecap="round"
              />
              {/* Orbit nodes at ~10 o'clock, ~8 o'clock, and ~4 o'clock */}
              <circle cx="42" cy="126" r="6" fill="#eaf6ff" />
              <circle cx="42" cy="354" r="6.5" fill="#eaf6ff" />
              <circle cx="438" cy="354" r="6.5" fill="#eaf6ff" />
            </svg>

            {/* Inner circular photo + curved navy bottom overlay */}
            <div className={s.medallionInnerRing}>
              <div className={s.medallionPhotoWrap}>
                <Image
                  src="/images/factory.jpg"
                  alt="Darshan Singh Auto Pvt. Ltd. manufacturing facility"
                  fill
                  sizes="(max-width: 768px) 310px, 430px"
                  className="object-cover object-top"
                />

                {/* Convex curved deep-blue overlay clipped inside circle */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 430 230"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[53%] w-full"
                >
                  <defs>
                    <linearGradient id="who-dome-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#075bb5" stopOpacity="0.93" />
                      <stop offset="55%" stopColor="#06376b" stopOpacity="0.97" />
                      <stop offset="100%" stopColor="#032448" stopOpacity="1" />
                    </linearGradient>
                  </defs>
                  <path d="M 0 64 Q 215 -18 430 64 L 430 230 L 0 230 Z" fill="url(#who-dome-fill)" />
                  <path d="M 0 64 Q 215 -18 430 64" fill="none" stroke="#00d4f5" strokeWidth="2.4" />
                </svg>

                <div className={s.medallionOverlay}>
                  <Building2
                    className="mb-1.5 size-7 text-[#eaf6ff] lg:size-8"
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                  <p className={s.medallionTitle}>Our People</p>
                  <span className={s.medallionRule} aria-hidden="true" />
                  <p className={s.medallionSubtitle}>
                    The Strength
                    <br />
                    Behind Our Progress
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Left Top (Desktop Row 1 Col 1) — Mobile #2 */}
          <GeometricPanel
            variant="mission"
            side="left"
            icon={Target}
            title="Our Mission"
            placementClass="order-2 lg:col-start-1 lg:row-start-1"
          >
            <p>
              Our mission is to achieve industrial excellence by identification &amp; promotion of advanced
              technologies, Quality Standards, Leadership, Innovations &amp; best practices ensuring customer&rsquo;s
              &amp; employee&rsquo;s satisfaction.
            </p>
          </GeometricPanel>

          {/* Right Top (Desktop Row 1 Col 3) — Mobile #3 */}
          <GeometricPanel
            variant="vision"
            side="right"
            icon={Eye}
            title="Our Vision"
            placementClass="order-3 lg:col-start-3 lg:row-start-1"
          >
            <p>
              Our Vision leads us to grow as a complete solution provider for LED fixtures &amp; other High Pressure Die
              Casting components.
            </p>
          </GeometricPanel>

          {/* Left Bottom (Desktop Row 2 Col 1) — Mobile #4 */}
          <GeometricPanel
            variant="culture"
            side="left"
            icon={Users}
            title="Our Culture"
            placementClass="order-4 lg:col-start-1 lg:row-start-2"
          >
            <p>
              A collaborative, inclusive and growth-oriented workplace that encourages ideas, ownership and continuous
              learning.
            </p>
          </GeometricPanel>

          {/* Right Bottom (Desktop Row 2 Col 3) — Mobile #5 */}
          <GeometricPanel
            variant="values"
            side="right"
            icon={Gem}
            title="Our Values"
            placementClass="order-5 lg:col-start-3 lg:row-start-2"
          >
            <ul className="space-y-1">
              {values.map((val) => (
                <li key={val} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-[#075bb5]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{val}</span>
                </li>
              ))}
            </ul>
          </GeometricPanel>
        </div>

        {/* Area 3 – Integrated Bottom Core Values Strip */}
        <div className={s.bottomStrip}>
          <ul className={s.bottomGrid}>
            {bottomPillars.map((pillar, index) => (
              <li
                key={pillar.label}
                className={`${s.bottomItem} ${
                  index === bottomPillars.length - 1 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <pillar.icon
                  className={`size-8 lg:size-9 ${pillar.accent ? "text-[#00d4f5]" : "text-white"}`}
                  strokeWidth={1.65}
                  aria-hidden="true"
                />
                <span className={s.bottomLabel}>{pillar.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
