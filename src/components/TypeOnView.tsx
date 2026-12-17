"use client";

import { useEffect, useRef, useState } from "react";

const stack = { gridArea: "1 / 1" } as const;

/**
 * Types its text out once it scrolls into view. The full text reserves the space
 * underneath, so nothing shifts while typing. Without JS or with reduced motion it
 * simply shows the full text.
 */
export function TypeOnView({ text, className, caretClassName }: { text: string; className?: string; caretClassName?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(text.length);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setCount(0);
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setTyping(true);
        let i = 0;
        const tick = () => {
          i += 1;
          setCount(i);
          if (i < text.length) timer = window.setTimeout(tick, 22 + Math.random() * 38);
          else timer = window.setTimeout(() => setTyping(false), 1400);
        };
        timer = window.setTimeout(tick, 500);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [text]);

  return (
    <span ref={ref} className={className} style={{ display: "grid" }}>
      <span style={{ ...stack, visibility: "hidden" }} aria-hidden="true">
        {text}
      </span>
      <span style={stack}>
        <span className="visually-hidden">{text}</span>
        <span aria-hidden="true">{text.slice(0, count)}</span>
        {typing && <span className={caretClassName} aria-hidden="true" />}
      </span>
    </span>
  );
}
