import type { CSSProperties } from "react";
import { TypeOnView } from "./TypeOnView";
import { IconBell, IconCheck, IconGlobe, IconLink } from "./Icons";
import styles from "./Signals.module.css";

const SOURCES = [
  { label: "The web", on: true },
  { label: "Reviews", on: true },
  { label: "Forums", on: true },
  { label: "Search trends", on: true },
  { label: "X", on: true },
  { label: "News", on: false },
  { label: "Job listings", on: false },
  { label: "YouTube", on: false },
];


const FEATURES = [
  { icon: <IconGlobe />, title: "Everywhere, or just where you trust.", body: "Search the whole web, or pick your sources." },
  { icon: <IconLink />, title: "Every piece of evidence, sourced.", body: "Each one links back to the post, review or listing it came from." },
  { icon: <IconBell />, title: "Alerts when it changes.", body: "A short note when the picture shifts. Never spam." },
];

export function Signals() {
  return (
    <section id="signals" className="section theme-gray" data-theme="light">
      <header className="section-head container">
        <p className="t-eyebrow eyebrow">Keep watching</p>
        <h2 className="t-headline-elevated">Set it once. Hear when things change.</h2>
        <p className="t-intro intro">
          Tell it what to keep an eye on, in plain English, and where to look.{" "}
          <strong>It checks every week and tells you when the evidence shifts.</strong>
        </p>
      </header>

      <div className={styles.builder} data-reveal>
        <ol className={styles.steps}>
          <li className={styles.step}>
            <span className={styles.node}>1</span>
            <div className={styles.stepBody}>
              <p className={styles.label}>Watch for</p>
              <div className={styles.prompt}>
                <TypeOnView
                  text="Parents complaining about cooking on weeknights, or asking for meal-prep services nearby."
                  caretClassName={styles.caret}
                />
              </div>
            </div>
          </li>

          <li className={styles.step}>
            <span className={styles.node}>2</span>
            <div className={styles.stepBody}>
              <div className={styles.labelRow}>
                <p className={styles.label}>Where</p>
                <span className={styles.toggleRow}>
                  Everywhere
                  <span className={styles.toggle} role="img" aria-label="On" />
                </span>
              </div>
              <ul className={styles.chips}>
                {SOURCES.map((s) => (
                  <li key={s.label} className={`${styles.chip} ${s.on ? styles.chipOn : ""}`}>
                    {s.on && <IconCheck size={13} />}
                    {s.label}
                  </li>
                ))}
              </ul>
            </div>
          </li>

          <li className={styles.step}>
            <span className={`${styles.node} ${styles.nodeLast}`}>3</span>
            <div className={styles.stepBody}>
              <p className={styles.label}>Then</p>
              <div className={styles.thenRow}>
                <span className={styles.pill}>Re-check every week</span>
                <span className={styles.pill}>Tell me if the answer changes</span>
                <span className={styles.pill}>Monday summary</span>
              </div>
            </div>
          </li>
        </ol>
      </div>

      <div className={`container ${styles.features}`}>
        {FEATURES.map((f, i) => (
          <div key={f.title} className={styles.feature} data-reveal style={{ "--delay": `${i * 110}ms` } as CSSProperties}>
            <span className={styles.featureIcon}>{f.icon}</span>
            <p>
              <strong>{f.title}</strong> {f.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
