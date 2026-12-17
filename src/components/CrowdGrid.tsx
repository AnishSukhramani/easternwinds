"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./Crowds.module.css";

const COUNTS = { yes: 33, maybe: 28, no: 35 }; // 96 simulated people

// Deterministic shuffle so server and client render the same crowd.
function crowd() {
  const list: Array<"yes" | "maybe" | "no"> = [
    ...Array(COUNTS.yes).fill("yes"),
    ...Array(COUNTS.maybe).fill("maybe"),
    ...Array(COUNTS.no).fill("no"),
  ];
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

const PEOPLE = crowd();

export function CrowdGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOn(false);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        window.setTimeout(() => setOn(true), 200);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const total = PEOPLE.length;
  const pct = (n: number) => Math.round((n / total) * 100);

  return (
    <div className={styles.crowdPanel}>
      <div ref={ref} className={`${styles.grid} ${on ? styles.on : ""}`} role="img" aria-label={`Simulated crowd of ${total} people: ${pct(COUNTS.yes)}% would pay, ${pct(COUNTS.maybe)}% maybe, ${pct(COUNTS.no)}% wouldn't.`}>
        {PEOPLE.map((s, i) => {
          const col = i % 12;
          const row = Math.floor(i / 12);
          return (
            <span
              key={i}
              className={`${styles.person} ${styles[s]}`}
              style={{ "--d": `${(col + row) * 45}ms` } as CSSProperties}
            />
          );
        })}
      </div>
      <div className={styles.tally}>
        <div className={styles.bar} aria-hidden="true">
          <i className={styles.barYes} style={{ width: `${pct(COUNTS.yes)}%` }} />
          <i className={styles.barMaybe} style={{ width: `${pct(COUNTS.maybe)}%` }} />
          <i className={styles.barNo} style={{ width: `${pct(COUNTS.no)}%` }} />
        </div>
        <dl className={styles.legend}>
          <div>
            <dt>
              <i className={styles.keyYes} /> Would pay
            </dt>
            <dd>{pct(COUNTS.yes)}%</dd>
          </div>
          <div>
            <dt>
              <i className={styles.keyMaybe} /> Maybe
            </dt>
            <dd>{pct(COUNTS.maybe)}%</dd>
          </div>
          <div>
            <dt>
              <i className={styles.keyNo} /> Wouldn’t
            </dt>
            <dd>{pct(COUNTS.no)}%</dd>
          </div>
        </dl>
        <p className={styles.objection}>
          <span>Top objection</span>“Free tools already do most of this.”
        </p>
      </div>
    </div>
  );
}
