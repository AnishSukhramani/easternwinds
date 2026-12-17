import type { CSSProperties } from "react";
import { VerdictRing } from "./VerdictRing";
import { IconWarn } from "./Icons";
import styles from "./Verdicts.module.css";

// Illustrative example. Swap in a real, hand-run verdict before you share the page.
const VERDICT = {
  hypothesis: "College students will pay for an AI resume builder.",
  share: 0.31,
  lean: "Leans no",
  meta: "1,872 posts, reviews and listings · 9 sources · High certainty",
  for: [
    { source: "Forums", weight: 3, text: "Students ask for resume help constantly, peaking every internship season." },
    { source: "X", weight: 2, text: "Career coaches report record demand for resume reviews from new grads." },
    { source: "News", weight: 2, text: "Entry-level hiring is tight, raising the stakes on every application." },
  ],
  against: [
    { source: "App stores", weight: 3, text: "Dozens of free AI resume builders already exist, most with generous free tiers." },
    { source: "Forums", weight: 3, text: "Students say they’d use it once or twice a year, not monthly." },
    { source: "Job boards", weight: 2, text: "Major job platforms bundle resume builders at no cost." },
  ],
  caveats: [
    "Most of the evidence comes from US and UK students.",
    "Little evidence from universities, so selling to them is untested.",
  ],
  pivot: { text: "Sell to university career centres instead.", share: "Leans yes" },
};

const STATS = [
  { value: "Minutes", label: "from idea to answer. Not months." },
  { value: "Sourced", label: "Every piece of evidence links back to where it came from." },
  { value: "Weekly", label: "re-checks, so you know when things change." },
];

/** Signal strength, drawn like signal bars. */
function Weight({ n }: { n: number }) {
  const label = ["", "Weak", "Medium", "Strong"][n];
  return (
    <span className={styles.weight} role="img" aria-label={`${label} evidence`} title={`${label} evidence`}>
      {[1, 2, 3].map((i) => (
        <i key={i} className={i <= n ? styles.barOn : ""} style={{ height: 4 + i * 3 }} />
      ))}
    </span>
  );
}

export function Verdicts() {
  return (
    <section id="verdicts" className="section theme-dark" data-theme="dark">
      <header className="section-head container">
        <p className="t-eyebrow eyebrow">An example answer</p>
        <h2 className="t-headline-elevated">Built to tell you no.</h2>
        <p className="t-intro intro">
          Ask a chatbot whether your idea is good and it will probably say yes. We don’t tell you what you want
          to hear. <strong>You see what supports your idea, what doesn’t, and where every piece of evidence came
          from.</strong> A balance of evidence. Not a pep talk.
        </p>
      </header>

      <div className={`container-wide ${styles.panel}`} data-reveal>
        <div className={styles.head}>
          <div>
            <p className={styles.kicker}>The idea</p>
            <p className={styles.hypothesis}>“{VERDICT.hypothesis}”</p>
          </div>
          <span className={styles.status}>
            <i /> Answer ready
          </span>
        </div>

        <div className={styles.body}>
          <div className={`${styles.col} ${styles.colFor}`}>
            <p className={styles.colTitle}>
              <span className="gradient-for">What supports it</span>
              <span className={styles.colPct}>{Math.round(VERDICT.share * 100)}%</span>
            </p>
            <ul className={styles.list}>
              {VERDICT.for.map((e, i) => (
                <li key={i} className={styles.item} data-reveal style={{ "--delay": `${150 + i * 90}ms` } as CSSProperties}>
                  <div className={styles.itemTop}>
                    <span className={styles.source}>{e.source}</span>
                    <Weight n={e.weight} />
                  </div>
                  <p>{e.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.ringWrap}>
            <VerdictRing share={VERDICT.share} size={248} lean={VERDICT.lean} label="of the evidence supports it" />
            <p className={styles.meta}>{VERDICT.meta}</p>
          </div>

          <div className={`${styles.col} ${styles.colAgainst}`}>
            <p className={styles.colTitle}>
              <span className="gradient-against">What works against it</span>
              <span className={styles.colPct}>{Math.round((1 - VERDICT.share) * 100)}%</span>
            </p>
            <ul className={styles.list}>
              {VERDICT.against.map((e, i) => (
                <li key={i} className={styles.item} data-reveal style={{ "--delay": `${150 + i * 90}ms` } as CSSProperties}>
                  <div className={styles.itemTop}>
                    <span className={styles.source}>{e.source}</span>
                    <Weight n={e.weight} />
                  </div>
                  <p>{e.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.foot}>
          <div className={styles.caveats}>
            <p className={styles.kicker}>Caveats</p>
            <ul>
              {VERDICT.caveats.map((c) => (
                <li key={c}>
                  <IconWarn size={15} />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.pivot}>
            <p className={styles.kicker}>A better idea we found</p>
            <p className={styles.pivotText}>
              {VERDICT.pivot.text} <span className={styles.pivotShare}>{VERDICT.pivot.share}</span>
            </p>
          </div>
        </div>
      </div>
      <p className={`container t-footnote ${styles.note}`}>
        Example with simulated data. The percentage is the share of evidence, not the odds of success.
        <sup>
          <a href="#footnote-1" aria-label="Footnote 1">
            1
          </a>
        </sup>
      </p>

      <div className={`container ${styles.stats}`}>
        {STATS.map((s, i) => (
          <div key={s.value} className={styles.stat} data-reveal style={{ "--delay": `${i * 110}ms` } as CSSProperties}>
            <p className={`${styles.statValue} gradient-text`}>{s.value}</p>
            <p className={styles.statLabel}>{s.label}</p>
          </div>
        ))}
      </div>

      <p className={`container t-intro ${styles.closing}`} data-reveal>
        No crystal ball. Just the evidence, <span>with the caveats attached.</span>
        <sup>
          <a href="#footnote-2" aria-label="Footnote 2">
            2
          </a>
        </sup>
      </p>
    </section>
  );
}
