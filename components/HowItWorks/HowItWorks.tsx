import { Reveal } from "@/components/Reveal/Reveal";
import styles from "./HowItWorks.module.css";

const STEPS = [
  {
    title: "Tell us the when and where",
    body: "Share pickup, drop-off, and timing. KTS matches capacity across rides and freight in one flow.",
  },
  {
    title: "Lock a driver in minutes",
    body: "You get a named driver, vehicle class, and a price that stays fixed unless you change the route.",
  },
  {
    title: "Track, pay, and repeat",
    body: "Follow the trip live, pay securely, and rebook your usual routes without retyping addresses.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className={styles.section}
      aria-labelledby="how-heading"
    >
      <div className="container">
        <Reveal variant="fadeUp">
          <div className={styles.intro}>
            <p className={styles.kicker}>How it works</p>
            <h2 id="how-heading" className={styles.title}>
              Three moves. One less thing to worry about.
            </h2>
          </div>
        </Reveal>

        <ol className={styles.list}>
          {STEPS.map((step, index) => (
            <li key={step.title} className={styles.item}>
              <Reveal
                variant={index % 2 === 0 ? "fadeLeft" : "fadeRight"}
                delayMs={index * 120}
              >
                <div className={styles.stepInner}>
                  <div className={styles.marker}>
                    <span className={styles.markerIndex}>{index + 1}</span>
                    <span className={styles.markerLine} aria-hidden="true" />
                  </div>
                  <div className={styles.content}>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                    <p className={styles.stepBody}>{step.body}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
