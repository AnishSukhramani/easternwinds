import type { CSSProperties } from "react";
import { CrowdGrid } from "./CrowdGrid";
import styles from "./Crowds.module.css";

const PERSONAS = [
  {
    name: "Maya, 34",
    role: "Product manager · Berlin",
    quote: "I’d run this before every roadmap review. I wouldn’t pay more than ten dollars.",
    verdict: "yes",
  },
  {
    name: "Arjun, 27",
    role: "Backend engineer · Pune",
    quote: "Useful for side projects, but show me the sources or I won’t trust it.",
    verdict: "maybe",
  },
  {
    name: "Lena, 45",
    role: "Agency owner · Austin",
    quote: "My clients would love these reports. I’d need them white-labelled.",
    verdict: "yes",
  },
  {
    name: "Tom, 52",
    role: "Finance director · Leeds",
    quote: "Interesting, but I don’t trust AI to read a market for me.",
    verdict: "no",
  },
] as const;

const VERDICT_LABEL = { yes: "Would pay", maybe: "Maybe", no: "Wouldn’t" } as const;

export function Crowds() {
  return (
    <section id="crowds" className="section theme-light" data-theme="light">
      <header className="section-head container">
        <p className="t-eyebrow eyebrow">AI test audience · Pro</p>
        <h2 className="t-headline-elevated">Rehearse your pitch. Before you give it.</h2>
        <p className="t-intro intro">
          Try your pitch on an AI test audience: made-up people with different jobs, budgets and opinions. See
          their objections and questions.{" "}
          <strong>A quick practice run. Never a replacement for real customers.</strong>
        </p>
      </header>

      <div className={`container-wide ${styles.personas}`}>
        {PERSONAS.map((p, i) => (
          <figure key={p.name} className={styles.persona} data-reveal style={{ "--delay": `${i * 90}ms` } as CSSProperties}>
            <figcaption className={styles.personaHead}>
              <span className={`${styles.avatar} ${styles[`avatar_${p.verdict}`]}`} aria-hidden="true" />
              <span>
                <span className={styles.personaName}>{p.name}</span>
                <span className={styles.personaRole}>{p.role}</span>
              </span>
            </figcaption>
            <blockquote className={styles.quote}>“{p.quote}”</blockquote>
            <span className={`${styles.badge} ${styles[`badge_${p.verdict}`]}`}>{VERDICT_LABEL[p.verdict]}</span>
          </figure>
        ))}
      </div>
      <div className={`container-wide ${styles.gridWrap}`} data-reveal>
        <CrowdGrid />
      </div>
      <p className={`container t-footnote ${styles.note}`}>
        Made-up people, shown as an example of what a practice run returns.
        <sup>
          <a href="#footnote-1" aria-label="Footnote 1">
            1
          </a>
        </sup>
      </p>
    </section>
  );
}
