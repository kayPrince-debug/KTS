import Image from "next/image";
import { HeroBooking } from "./HeroBooking";
import { HeroParallax } from "./HeroParallax";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="hero" className={styles.section} aria-labelledby="hero-heading">
      <HeroParallax />
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={`${styles.eyebrow} ${styles.cascade1}`}>
            Transport services for people who need the ride to actually show up
          </p>
          <h1 id="hero-heading" className={`${styles.title} ${styles.cascade2}`}>
            Your Ride, Your Way—Seamless Travel at Your Fingertips
          </h1>
          <p className={`${styles.lede} ${styles.cascade3}`}>
            Get where you need to be with safe, reliable, and seamless transport
            tailored to your schedule. From daily commutes to cross-country hauls,
            we handle the logistics so you can focus on the journey. Experience
            lightning-fast dispatch and real-time tracking that ensures your cargo
            or commute never misses a beat.
          </p>
          <div className={`${styles.ctaRow} ${styles.cascade4}`}>
            <HeroBooking />
            <a href="#pricing" className={styles.textLink}>
              View our fleet and pricing
            </a>
          </div>
          <dl className={`${styles.meta} ${styles.cascade5}`}>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Dispatch</dt>
              <dd className={styles.metaValue}>Under 4 minutes avg.</dd>
            </div>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Live tracking</dt>
              <dd className={styles.metaValue}>GPS + ETA updates</dd>
            </div>
          </dl>
        </div>

        <div className={`${styles.visual} ${styles.cascade6}`}>
          <div className={styles.visualFrame} aria-hidden="true">
            <div className={styles.visualTopBar}>
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.url}>dispatch.kts.io</span>
            </div>
            <div className={styles.visualBody}>
              <div className={styles.visualSidebar}>
                <span className={styles.pill} />
                <span className={styles.pillMuted} />
                <span className={styles.pillMuted} />
              </div>
              <div className={styles.visualMain}>
                <Image
                  src="https://picsum.photos/id/376/900/1200"
                  alt="Night highway seen from inside a vehicle, representing a calm, on-time ride"
                  width={900}
                  height={1200}
                  className={styles.visualImage}
                  sizes="(max-width: 900px) 92vw, 420px"
                  priority
                />
                <div className={styles.visualHud}>
                  <span className={styles.hudTitle}>Route locked</span>
                  <span className={styles.hudMeta}>Arrival window 18:12–18:24</span>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.floatingCard}>
            <p className={styles.cardLabel}>Next pickup</p>
            <p className={styles.cardValue}>Gate B · 6 min</p>
            <div className={styles.cardBar}>
              <span className={styles.cardBarFill} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
