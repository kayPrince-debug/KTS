import { Reveal } from "@/components/Reveal/Reveal";
import { FinalCTABooking } from "./FinalCTABooking";
import styles from "./FinalCTA.module.css";

export function FinalCTA() {
  return (
    <section
      id="cta"
      className={styles.section}
      aria-labelledby="cta-heading"
    >
      <div className="container">
        <Reveal variant="blur">
          <div className={styles.panel}>
            <div className={styles.copy}>
              <p className={styles.kicker}>Ready when you are</p>
              <h2 id="cta-heading" className={styles.title}>
                Ready to ride with us?
              </h2>
              <p className={styles.subtitle}>
                Lock a driver, watch the route live, and pay with confidence.
                If you are moving cargo or people, KTS keeps the trip coherent
                from pickup to proof of delivery.
              </p>
              <div className={styles.actions}>
                <FinalCTABooking />
                <a className="ctaSecondary" href="#pricing">
                  Compare plans
                </a>
              </div>
            </div>
            <div className={styles.aside} aria-hidden="true">
              <div className={styles.asideCard}>
                <span className={styles.asideLabel}>Average match time</span>
                <span className={styles.asideValue}>03:48</span>
                <span className={styles.asideHint}>Based on last 30 days</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
