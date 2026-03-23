"use client";

import { Reveal } from "@/components/Reveal/Reveal";
import { useId, useState } from "react";
import styles from "./FAQ.module.css";

const ITEMS = [
  {
    q: "How fast can you dispatch a driver?",
    a: "Most metro requests receive a match in under four minutes. Regional and freight bookings may take longer if a specialty vehicle is required.",
  },
  {
    q: "Can I share tracking with someone else?",
    a: "Yes. Generate a view-only link from your trip card. It shows live location and ETA without exposing payment details.",
  },
  {
    q: "What happens if my plans change?",
    a: "You can edit pickup times until a driver is locked. After lock, changes may adjust the fare if distance or time windows shift materially.",
  },
  {
    q: "Do you support invoicing for teams?",
    a: "Business accounts can centralize receipts, cost centers, and approvals. Export CSV or connect your accounting tool on higher tiers.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const baseId = useId();

  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-heading">
      <div className="container">
        <Reveal variant="fadeUp">
          <div className={styles.intro}>
            <p className={styles.kicker}>FAQ</p>
            <h2 id="faq-heading" className={styles.title}>
              Answers before you ask your group chat
            </h2>
          </div>
        </Reveal>

        <div className={styles.list}>
          {ITEMS.map((item, index) => {
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-button-${index}`;
            const isOpen = openIndex === index;

            return (
              <Reveal key={item.q} variant="fadeUp" delayMs={index * 80}>
                <div className={styles.item}>
                  <button
                    id={buttonId}
                    type="button"
                    className={styles.question}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span className={styles.questionText}>{item.q}</span>
                    <span
                      className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`${styles.answerWrap} ${isOpen ? styles.answerWrapOpen : ""}`}
                  >
                    <div className={styles.answerInner}>
                      <p className={styles.answer}>{item.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
