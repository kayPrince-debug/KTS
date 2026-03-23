import { Reveal } from "@/components/Reveal/Reveal";
import styles from "./TrustedBy.module.css";

const LOGOS = [
  { name: "Northwind Freight", abbr: "NW" },
  { name: "Harbor City Transit", abbr: "HC" },
  { name: "Atlas Field Ops", abbr: "AF" },
  { name: "Summit Medical Shuttle", abbr: "SM" },
];

export function TrustedBy() {
  return (
    <section
      id="trusted-by"
      className={styles.section}
      aria-labelledby="trusted-heading"
    >
      <div className={`container ${styles.inner}`}>
        <Reveal variant="fadeUp">
          <h2 id="trusted-heading" className={styles.heading}>
            Trusted by teams at
          </h2>
        </Reveal>
        <Reveal variant="fadeUp" delayMs={120}>
          <div className={styles.track} aria-label="Partner marks">
          <div className={styles.row}>
            {[...LOGOS, ...LOGOS].map((logo, i) => (
              <div key={`${logo.abbr}-${i}`} className={styles.logo}>
                <span className={styles.logoMark}>{logo.abbr}</span>
                <span className={styles.logoName}>{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
