"use client";

import { useBooking } from "@/components/Booking/BookingContext";
import { Reveal } from "@/components/Reveal/Reveal";
import { useId, useState } from "react";
import styles from "./Pricing.module.css";

const PLANS = [
  {
    name: "Metro",
    monthly: 49,
    yearly: 470,
    blurb: "Daily commutes and short hops with predictable pricing.",
    features: [
      "Same-day booking windows",
      "Live ETA and driver messaging",
      "Cancel up to 20 minutes before pickup",
    ],
    highlighted: false,
  },
  {
    name: "Regional",
    monthly: 129,
    yearly: 1240,
    blurb: "Longer runs, airport transfers, and night shifts covered.",
    features: [
      "Priority dispatch during peak hours",
      "Route lock and fare guarantee",
      "Dedicated support line",
    ],
    highlighted: true,
  },
  {
    name: "Freight",
    monthly: 249,
    yearly: 2390,
    blurb: "Cargo-friendly vehicles with load photos and chain of custody.",
    features: [
      "Liftgate and pallet-ready options",
      "Proof of delivery archive",
      "Invoice-ready receipts",
    ],
    highlighted: false,
  },
];

export function Pricing() {
  const { openBooking } = useBooking();
  const [yearly, setYearly] = useState(false);
  const groupId = useId();

  return (
    <section id="pricing" className={styles.section} aria-labelledby="pricing-heading">
      <div className="container">
        <Reveal variant="fadeUp">
          <div className={styles.intro}>
            <p className={styles.kicker}>Pricing</p>
            <h2 id="pricing-heading" className={styles.title}>
              Pick a plan that matches your mileage, not your anxiety
            </h2>
            <p className={styles.subtitle}>
              Transparent tiers. No surprise surge pricing once a route is locked.
            </p>

            <div className={styles.toggle} role="group" aria-label="Billing period">
              <span
                className={!yearly ? styles.toggleLabelActive : styles.toggleLabel}
                id={`${groupId}-monthly`}
              >
                Monthly
              </span>
              <button
                type="button"
                className={styles.switch}
                onClick={() => setYearly((v) => !v)}
                aria-pressed={yearly}
                aria-labelledby={`${groupId}-monthly ${groupId}-yearly`}
              >
                <span className={`${styles.knob} ${yearly ? styles.knobOn : ""}`} />
              </button>
              <span
                className={yearly ? styles.toggleLabelActive : styles.toggleLabel}
                id={`${groupId}-yearly`}
              >
                Yearly
                <span className={styles.save}>Save ~20%</span>
              </span>
            </div>
          </div>
        </Reveal>

        <div className={styles.grid}>
          {PLANS.map((plan, index) => (
            <Reveal key={plan.name} variant="fadeUp" delayMs={index * 100}>
              <article
                className={`${styles.card} ${
                  plan.highlighted ? styles.cardFeatured : ""
                }`}
              >
                <div className={styles.cardHeader}>
                  <h3 className={styles.planName}>{plan.name}</h3>
                  <p className={styles.blurb}>{plan.blurb}</p>
                  <p className={styles.price}>
                    <span className={styles.currency}>$</span>
                    <span className={styles.amount}>
                      {yearly ? plan.yearly : plan.monthly}
                    </span>
                    <span className={styles.period}>
                      /{yearly ? "yr" : "mo"}
                    </span>
                  </p>
                </div>
                <ul className={styles.features}>
                  {plan.features.map((f) => (
                    <li key={f} className={styles.feature}>
                      <span className={styles.check} aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={
                    plan.highlighted ? `ctaPrimary ${styles.cta}` : `ctaSecondary ${styles.cta}`
                  }
                  onClick={openBooking}
                >
                  Start with {plan.name}
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
