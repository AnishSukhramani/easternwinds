import type { CSSProperties } from "react";
import { IconDebate, IconRing, IconWrite } from "./Icons";
import styles from "./Pillars.module.css";

const STEPS = [
  {
    n: "01",
    icon: <IconWrite />,
    title: "Describe your idea.",
    body: "In plain English, like you’d tell a friend. We turn it into a clear question we can check.",
    href: "#verdicts",
    link: "See an example",
  },
  {
    n: "02",
    icon: <IconDebate />,
    title: "Get an honest answer.",
    body: "What supports your idea, what doesn’t, and where every piece of evidence came from. In minutes.",
    href: "#compare",
    link: "Why it’s different",
  },
  {
    n: "03",
    icon: <IconRing />,
    title: "Decide, then stay updated.",
    body: "Get the reasons, the sources and the caveats. We keep checking, and tell you if things change.",
    href: "#signals",
    link: "How tracking works",
  },
];

export function Pillars() {
  return (
    <section id="how" className={`section theme-dark ${styles.section}`} data-theme="dark">
      <header className="section-head container">
        <p className={`t-eyebrow ${styles.eyebrow}`}>How it works</p>
        <h2 className={`t-headline-elevated ${styles.headline}`}>From idea to answer. In minutes.</h2>
      </header>
      <div className={`container-wide ${styles.grid}`}>
        {STEPS.map((s, i) => (
          <a
            key={s.n}
            href={s.href}
            className={styles.card}
            data-reveal
            style={{ "--delay": `${i * 110}ms` } as CSSProperties}
          >
            <span className={styles.top}>
              <span className={styles.icon}>{s.icon}</span>
              <span className={styles.n}>{s.n}</span>
            </span>
            <h3 className={styles.title}>{s.title}</h3>
            <p className={styles.body}>{s.body}</p>
            <span className={`link link-chevron ${styles.more}`}>{s.link}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
