import { ClienteleRails } from "./ClienteleRails";
import styles from "./ClienteleSection.module.css";
import pillStyles from "./HomeSectionPill.module.css";

export function ClienteleSection() {
  return (
    <section aria-labelledby="clientele-title" className={styles.section}>
      <div className={styles.panel}>
        <div className={`container-dss ${styles.content}`}>
          <div className={styles.heading}>
            <p className={pillStyles.pill}>Our clientele</p>
            <h2 id="clientele-title">Trusted by Leading Brands Across Industries</h2>
            <p className={styles.description}>
              Building lasting partnerships through engineering excellence, reliable solutions and a commitment to quality.
            </p>
          </div>
          <ClienteleRails />
        </div>
      </div>
    </section>
  );
}
