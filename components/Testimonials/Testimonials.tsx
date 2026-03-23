import Image from "next/image";
import { Reveal } from "@/components/Reveal/Reveal";
import styles from "./Testimonials.module.css";

const PEOPLE = [
  {
    quote:
      "I stopped missing appointments. The ETA is honest, and the driver actually texts when they are on the block.",
    name: "Maya Chen",
    role: "Care coordinator",
    image: "https://picsum.photos/id/64/240/240",
  },
  {
    quote:
      "We moved freight twice a week without a single surprise invoice. That is rare in this industry.",
    name: "Jordan Ellis",
    role: "Operations lead",
    image: "https://picsum.photos/id/65/240/240",
  },
  {
    quote:
      "Night shifts are hard enough. Knowing the ride is tracked is the only reason my family still answers my calls.",
    name: "Alicia Porter",
    role: "ICU nurse",
    image: "https://picsum.photos/id/91/240/240",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className={styles.section}
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <Reveal variant="fadeUp">
          <div className={styles.intro}>
            <p className={styles.kicker}>Proof, not promises</p>
            <h2 id="testimonials-heading" className={styles.title}>
              Built for people who cannot afford a missed ride
            </h2>
          </div>
        </Reveal>

        <div className={styles.grid}>
          {PEOPLE.map((person, index) => (
            <Reveal key={person.name} variant="fadeUp" delayMs={index * 110}>
              <article className={styles.card}>
                <p className={styles.quote}>&ldquo;{person.quote}&rdquo;</p>
                <div className={styles.person}>
                  <div className={styles.avatar}>
                    <Image
                      src={person.image}
                      alt={`Portrait of ${person.name}`}
                      width={56}
                      height={56}
                      className={styles.avatarImg}
                      sizes="56px"
                    />
                  </div>
                  <div>
                    <p className={styles.name}>{person.name}</p>
                    <p className={styles.role}>{person.role}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
