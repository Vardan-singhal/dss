import Link from "next/link";
import { ArrowUpRight, Droplets, ShieldCheck } from "lucide-react";
import styles from "./CertificationStrip.module.css";
import pillStyles from "./HomeSectionPill.module.css";

const certifications = [
  { name: "ISO 9001:2015", Icon: ShieldCheck },
  { name: "IP66", Icon: Droplets },
  { name: "CE", Icon: null },
];

export function CertificationStrip() {
  return (
    <section id="certifications" aria-labelledby="quality-title" className={styles.section}>
      <div className={styles.surface}>
        <svg className={styles.waves} viewBox="0 0 1882 315" preserveAspectRatio="none" aria-hidden="true">
          <path d="M530 0H1525C1370 64 1291 129 1148 122C976 114 977 69 812 78C682 86 670 58 530 0Z" fill="#fff" opacity=".46" />
          <path d="M1515 0H1758C1610 49 1488 165 1284 188C1143 205 1098 155 940 132C1207 152 1387 73 1515 0Z" fill="#83c7f7" opacity=".21" />
        </svg>

        <header className={styles.heading}>
          <div>
            <p className={pillStyles.pill}>Certifications</p>
            <h2 id="quality-title">Our Quality <span>Certifications</span></h2>
            <p className={styles.intro}>
              International standards and product conformity marks that support safety, reliability and lasting performance.
            </p>
          </div>
          <Link href="/quality" className={styles.link}>
            Explore Our Quality Standards
            <span><ArrowUpRight aria-hidden="true" /></span>
          </Link>
        </header>

        <ul className={styles.cards} aria-label="Certification logo slots" role="list">
          {certifications.map(({ name, Icon }) => (
            <li key={name} className={styles.card}>
              <svg className={styles.corner} viewBox="0 0 150 85" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 85C56 73 77 31 122 16C139 10 146 6 150 0V85Z" fill="#b6dffb" opacity=".65" />
              </svg>
              <span className={styles.icon} aria-hidden="true">
                {Icon ? <Icon strokeWidth={1.9} /> : <span>CE</span>}
              </span>
              <div className={styles.label}>
                <p>{name}</p>
                <span>Certification Logo Slot</span>
              </div>
            </li>
          ))}
        </ul>

        <p className={styles.note}>
          Placeholder certification logo slots shown. Official ISO 9001:2015, IP66, and CE logo files will be placed here upon client verification.
        </p>
      </div>
    </section>
  );
}
