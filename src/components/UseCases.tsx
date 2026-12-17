import type { CSSProperties } from "react";
import { IconArrowUp } from "./Icons";
import styles from "./UseCases.module.css";

type Tile = {
  who: string;
  question: string;
  answer: string;
  chip: { kind: "for" | "against" | "trend"; text: string };
  big?: boolean;
  wide?: boolean;
  tone: string;
};

const TILES: Tile[] = [
  {
    who: "Founders",
    question: "Will anyone actually pay for this?",
    answer: "Check demand before you write a line of code, and see exactly who would pay and why.",
    chip: { kind: "for", text: "Leans yes" },
    big: true,
    tone: "blue",
  },
  {
    who: "Side projects",
    question: "Is this worth my weekends?",
    answer: "Find out in an evening, not a quarter.",
    chip: { kind: "against", text: "Leans no" },
    tone: "orange",
  },
  {
    who: "Small business",
    question: "Would people here pay for this?",
    answer: "Check demand for a new service, product or location before you spend a rupee.",
    chip: { kind: "for", text: "Leans yes" },
    tone: "green",
  },
  {
    who: "Product teams",
    question: "Should we build this feature?",
    answer: "Check demand before you commit the roadmap.",
    chip: { kind: "for", text: "Leans yes" },
    tone: "purple",
  },
  {
    who: "Creators",
    question: "What should my next video be?",
    answer: "Find the questions your audience keeps asking.",
    chip: { kind: "trend", text: "Rising this week" },
    tone: "pink",
  },
  {
    who: "Job market",
    question: "Which skills are remote teams hiring for?",
    answer: "Track new roles as they’re posted, and see which skills are rising.",
    chip: { kind: "trend", text: "“AI testing” skills: 3× more listings" },
    tone: "blue",
    wide: true,
  },
];

export function UseCases() {
  return (
    <section id="use-cases" className="section theme-light" data-theme="light">
      <header className="section-head container">
        <p className="t-eyebrow eyebrow">Use cases</p>
        <h2 className="t-headline-elevated">Every idea deserves a fair test.</h2>
      </header>
      <div className={`container-wide ${styles.grid}`}>
        {TILES.map((t, i) => (
          <article
            key={t.who}
            className={`${styles.tile} ${t.big ? styles.big : ""} ${t.wide ? styles.wide : ""} ${styles[t.tone]}`}
            data-reveal
            style={{ "--delay": `${(i % 3) * 100}ms` } as CSSProperties}
          >
            <p className={styles.who}>{t.who}</p>
            <h3 className={styles.question}>“{t.question}”</h3>
            <p className={styles.answer}>{t.answer}</p>
            <span className={`${styles.chip} ${styles[`chip_${t.chip.kind}`]}`}>
              {t.chip.kind === "trend" ? <IconArrowUp size={13} /> : <i />}
              {t.chip.text}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
