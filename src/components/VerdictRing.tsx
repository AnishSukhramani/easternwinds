"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./VerdictRing.module.css";

type Props = { share: number; size?: number; label?: string; lean?: string; theme?: "dark" | "light" };

/** SVG verdict ring. Fills when scrolled into view, with a count-up number. */
export function VerdictRing({ share, size = 260, label = "for", lean, theme = "dark" }: Props) {
  const id = useId().replace(/[:]/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [value, setValue] = useState(Math.round(share * 100));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOn(true);
      return;
    }
    setValue(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setOn(true);
        const start = performance.now() + 250;
        const target = Math.round(share * 100);
        const tick = (now: number) => {
          const t = Math.min(1, Math.max(0, (now - start) / 1800));
          const eased = 1 - Math.pow(1 - t, 3);
          setValue(Math.round(eased * target));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [share]);

  const stroke = Math.max(14, size * 0.075);
  const r = (size - stroke) / 2 - 6;
  const c = 2 * Math.PI * r;
  const gap = stroke + 6;
  const forLen = Math.max(0, c * share - gap);
  const againstLen = Math.max(0, c * (1 - share) - gap);
  const gapDeg = (gap / 2 / c) * 360;

  return (
    <div
      ref={ref}
      className={`${styles.ring} ${on ? styles.on : ""} ${theme === "light" ? styles.light : ""}`}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <defs>
          <linearGradient id={`${id}f`} x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#30d158" />
            <stop offset="1" stopColor="#64d2ff" />
          </linearGradient>
          <linearGradient id={`${id}a`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#ff9f0a" />
            <stop offset="1" stopColor="#ff375f" />
          </linearGradient>
        </defs>
        <circle className={styles.track} cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} />
        <circle
          className={styles.arc}
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#${id}f)`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${forLen} ${c}`}
          style={{ strokeDashoffset: on ? 0 : forLen, transform: `rotate(${-90 + gapDeg}deg)` }}
        />
        <circle
          className={styles.arc}
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#${id}a)`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${againstLen} ${c}`}
          style={{
            strokeDashoffset: on ? 0 : againstLen,
            transform: `rotate(${90 - gapDeg}deg) scaleX(-1)`,
          }}
        />
      </svg>
      <div className={styles.center}>
        {lean && <div className={share >= 0.5 ? styles.leanYes : styles.leanNo}>{lean}</div>}
        <div className={styles.value}>
          {value}
          <span>%</span>
        </div>
        <div className={styles.label}>{label}</div>
      </div>
    </div>
  );
}
