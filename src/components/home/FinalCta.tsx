import Link from "next/link";
import { ArrowUpRight, MessageCircleMore } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import styles from "./FinalCta.module.css";
import pillStyles from "./HomeSectionPill.module.css";

export function FinalCta() {
  return (
    <section id="start-a-conversation" aria-labelledby="cta-title" className={styles.section}>
      <svg className={styles.waves} viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="ctaSwooshA" x1="25%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#0088D4" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#F0F7FF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ctaSwooshB" x1="55%" y1="0%" x2="100%" y2="90%">
            <stop offset="0%" stopColor="#00B9ED" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M510 0H1060C955 118 805 182 595 215C445 238 355 210 245 245C355 150 435 72 510 0Z"
          fill="url(#ctaSwooshA)"
        />
        <path
          d="M960 0H1440V230C1295 205 1170 250 1010 285C840 322 720 275 560 315C730 220 845 112 960 0Z"
          fill="url(#ctaSwooshB)"
        />
      </svg>

      <div className={`container-dss ${styles.inner}`}>
        <Reveal variant="fade" duration={0.75} className={styles.content}>
          <p className={pillStyles.pill}>Start a Conversation</p>
          <h2 id="cta-title">
            <span>Let’s Discuss Your</span>
            <span>
              <strong>LED Fixture</strong> Requirements
            </span>
          </h2>
          <p className={styles.description}>
            Connect with our team to discuss your LED fixture requirements, product specifications and manufacturing
            needs.
          </p>
          <div className={styles.actions}>
            <Link href="/contact#business-enquiry" className={styles.primary}>
              <span>Request a Quote</span>
              <span className={styles.primaryBadge}>
                <ArrowUpRight aria-hidden="true" />
              </span>
            </Link>
            <Link href="/contact" className={styles.secondary}>
              Contact Our Team
            </Link>
          </div>
        </Reveal>

              <div className={styles.artworkWrap} aria-hidden="true">
                <Reveal variant="scale" delay={0.12} duration={0.8}>
                  <div className={styles.artwork}>
                    <div className={styles.rings}>
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className={styles.medallion}>
                      <MessageCircleMore className={styles.backBubble} strokeWidth={1.75} />
                      <MessageCircleMore className={styles.frontBubble} strokeWidth={1.75} />
                    </div>
                  </div>
        </Reveal>
      </div>
    </div>
    </section >
  );
}
