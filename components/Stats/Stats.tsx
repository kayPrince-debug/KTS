import { Reveal } from "@/components/Reveal/Reveal";
import { AnimatedCounter } from "./AnimatedCounter";
import styles from "./Stats.module.css";

const ITEMS = [
  {
    label: "Users",
    render: () => <AnimatedCounter value={1} suffix="M+" />,
  },
  {
    label: "Uptime",
    render: () => <AnimatedCounter value={99.99} decimals={2} suffix="%" />,
  },
  {
    label: "Tasks completed",
    render: () => <AnimatedCounter value={90} suffix="M+" />,
  },
  {
    label: "Cities covered",
    render: () => <AnimatedCounter value={120} suffix="+" />,
  },
];

export function Stats() {
  return (
    <section id="stats" className={styles.section} aria-labelledby="stats-heading">
      <div className="container">
        <Reveal variant="fadeUp">
          <div className={styles.intro}>
            <p className={styles.kicker}>Operational reality</p>
            <h2 id="stats-heading" className={styles.title}>
              Numbers that scale with your day
            </h2>
          </div>
        </Reveal>

        <div className={styles.grid}>
          {ITEMS.map((item, index) => (
            <Reveal key={item.label} variant="scale" delayMs={index * 90}>
              <div className={styles.card}>
                <p className={styles.value}>{item.render()}</p>
                <p className={styles.label}>{item.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
