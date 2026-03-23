import { Reveal } from "@/components/Reveal/Reveal";
import styles from "./Features.module.css";

const ITEMS = [
  {
    title: "Dispatch that respects your clock",
    body: "Smart routing pairs you with the nearest verified driver so pickup windows stay honest, not hopeful.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.icon}>
        <path
          fill="currentColor"
          d="M12 3a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7V3Zm1 2.05V12l5.25 3.15-.75 1.24L11 13V5.05Z"
        />
      </svg>
    ),
  },
  {
    title: "Live tracking without the noise",
    body: "See ETA updates, route changes, and driver notes in one calm dashboard—built for real life, not logistics theater.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.icon}>
        <path
          fill="currentColor"
          d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"
        />
      </svg>
    ),
  },
  {
    title: "Safety you can verify",
    body: "Drivers are vetted, vehicles are inspected, and every trip leaves a trace you can share with someone who cares.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.icon}>
        <path
          fill="currentColor"
          d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4Zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8Z"
        />
      </svg>
    ),
  },
  {
    title: "One booking, fewer handoffs",
    body: "Commutes, airport runs, and freight moves share the same workflow—fewer tabs, fewer apologies, fewer missed connections.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.icon}>
        <path
          fill="currentColor"
          d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25ZM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83Z"
        />
      </svg>
    ),
  },
];

export function Features() {
  return (
    <section
      id="features"
      className={styles.section}
      aria-labelledby="features-heading"
    >
      <div className="container">
        <Reveal variant="fadeUp">
          <div className={styles.intro}>
            <p className={styles.kicker}>Why riders switch</p>
            <h2 id="features-heading" className={styles.title}>
              Built for people who are tired of guessing if a ride will show up
            </h2>
            <p className={styles.subtitle}>
              KTS is a transport layer you can trust: fast confirmations, clear
              communication, and pricing that does not mutate at the curb.
            </p>
          </div>
        </Reveal>

        <div className={styles.grid}>
          {ITEMS.map((item, index) => (
            <Reveal key={item.title} variant="scale" delayMs={index * 110}>
              <article className={styles.card}>
                <div className={styles.cardTop}>
                  {item.icon}
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                </div>
                <p className={styles.cardBody}>{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
