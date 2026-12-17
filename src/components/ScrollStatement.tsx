"use client";

import { useEffect, useRef } from "react";
import styles from "./ScrollStatement.module.css";

const TEXT =
  "Most ideas don’t fail because they’re bad. They fail because nobody checked. You spend months building, launch to silence, and learn what the market could have told you on day one. The evidence was out there all along, in millions of posts, reviews, job listings, search trends and industry reports. You just couldn’t read it all.";
const FINALE = "Now you can.";

/** Apple-style statement: words light up one by one as you scroll. */
export function ScrollStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<HTMLSpanElement[]>([]);
  const words = TEXT.split(" ");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    section.classList.add(styles.active);
    const nodes = wordsRef.current.filter(Boolean);
    const n = nodes.length;
    const opacities = new Array<number>(n).fill(-1);
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const p = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 1;
      const span = 0.78;
      const width = 0.07;
      for (let i = 0; i < n; i++) {
        const start = (i / n) * span;
        const t = Math.min(1, Math.max(0, (p - start) / width));
        const o = Math.round((0.18 + 0.82 * t) * 100) / 100;
        if (o !== opacities[i]) {
          opacities[i] = o;
          nodes[i].style.opacity = String(o);
        }
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="why" ref={sectionRef} className={`${styles.section} theme-dark`} data-theme="dark" aria-label="Why it matters">
      <div className={styles.sticky}>
        <p className={`container ${styles.text}`}>
          {words.map((w, i) => (
            <span
              key={i}
              ref={(el) => {
                if (el) wordsRef.current[i] = el;
              }}
              className={styles.word}
            >
              {w}{" "}
            </span>
          ))}
          <span
            ref={(el) => {
              if (el) wordsRef.current[words.length] = el;
            }}
            className={`${styles.word} ${styles.finale}`}
          >
            <span className="gradient-text">{FINALE}</span>
          </span>
        </p>
      </div>
    </section>
  );
}
