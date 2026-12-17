"use client";

import { useEffect, useRef } from "react";
import { DEMO_VERDICT } from "@/lib/demo-verdict";
import styles from "./PhoneApp.module.css";

// The live verdict animation that runs inside the phone's screen: signals stream in from
// sources, noise fades out, and the rest settles into the ring as evidence for or against.
const VERDICT_SHARE = DEMO_VERDICT.share;

const SOURCES = [
  { label: "Reviews", x: 0.13, y: 0.14 },
  { label: "Search trends", x: 0.82, y: 0.12 },
  { label: "Forums", x: 0.89, y: 0.58 },
  { label: "News", x: 0.1, y: 0.56 },
  { label: "Job listings", x: 0.17, y: 0.9 },
  { label: "Industry data", x: 0.82, y: 0.9 },
];

const FOR_COLORS = ["#30d158", "#4fdc8f", "#64d2ff"];
const AGAINST_COLORS = ["#ff9f0a", "#ff6a3d", "#ff375f"];
const TAU = Math.PI * 2;
const START = -Math.PI / 2;

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  kind: 0 | 1 | 2; // 0 = for, 1 = against, 2 = noise (fades before it lands)
  target: number;
  life: number;
  max: number;
  delay: number;
  size: number;
  color: string;
  spin: number;
  settled: number;
  ang: number;
};

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export function VerdictStage() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const num = numRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !num || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    let cx = 0;
    let cy = 0;
    let R = 0;
    let lw = 0;
    let particles: Particle[] = [];
    let glow: HTMLCanvasElement | null = null;
    let ring: CanvasGradient | null = null;
    let running = false;
    let visible = true;
    let raf = 0;
    let last = 0;
    let t0 = 0;
    let shown = -1;
    let progress = reduce ? 1 : 0;

    const spawn = (p: Particle, initial = false): Particle => {
      if (Math.random() < 0.85) {
        const s = SOURCES[(Math.random() * SOURCES.length) | 0];
        p.x = s.x * W + (Math.random() - 0.5) * W * 0.12;
        p.y = s.y * H + (Math.random() - 0.5) * H * 0.08;
      } else {
        const edge = (Math.random() * 4) | 0;
        p.x = edge === 0 ? -6 : edge === 1 ? W + 6 : Math.random() * W;
        p.y = edge === 2 ? -6 : edge === 3 ? H + 6 : Math.random() * H;
      }
      p.kind = Math.random() < 0.24 ? 2 : Math.random() < VERDICT_SHARE ? 0 : 1;
      const pad = (lw * 0.5 + 4) / R;
      if (p.kind === 0) p.target = START + pad + Math.random() * (VERDICT_SHARE * TAU - 2 * pad);
      else if (p.kind === 1) p.target = START - pad - Math.random() * ((1 - VERDICT_SHARE) * TAU - 2 * pad);
      else p.target = Math.random() * TAU;
      p.vx = (Math.random() - 0.5) * 24;
      p.vy = (Math.random() - 0.5) * 24;
      p.life = 0;
      p.max = 4.5 + Math.random() * 3.5;
      p.delay = initial ? Math.random() * 3 : Math.random() * 0.4;
      p.size = 0.55 + Math.random() * 0.95;
      p.color =
        p.kind === 0
          ? FOR_COLORS[(Math.random() * FOR_COLORS.length) | 0]
          : p.kind === 1
            ? AGAINST_COLORS[(Math.random() * AGAINST_COLORS.length) | 0]
            : "#9a9aa0";
      p.spin = Math.random() < 0.5 ? -1 : 1;
      p.settled = -1;
      p.ang = p.target;
      return p;
    };

    const buildGlow = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(W * dpr));
      c.height = Math.max(1, Math.round(H * dpr));
      const g = c.getContext("2d");
      if (!g) return null;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const blob = (x: number, y: number, r: number, color: string, a: number) => {
        const rg = g.createRadialGradient(x, y, 0, x, y, r);
        rg.addColorStop(0, `rgba(${color},${a})`);
        rg.addColorStop(1, `rgba(${color},0)`);
        g.fillStyle = rg;
        g.fillRect(0, 0, W, H);
      };
      blob(cx + R * 0.8, cy + R * 0.15, R * 2, "48,209,88", 0.16);
      blob(cx + R * 0.3, cy - R * 0.9, R * 1.5, "100,210,255", 0.1);
      blob(cx - R * 0.9, cy - R * 0.3, R * 1.8, "255,130,40", 0.13);
      const center = g.createRadialGradient(cx, cy, 0, cx, cy, R * 0.9);
      center.addColorStop(0, "rgba(0,0,0,0.9)");
      center.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = center;
      g.fillRect(0, 0, W, H);
      return c;
    };

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = wrap.clientWidth;
      H = wrap.clientHeight;
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = W / 2;
      cy = H / 2;
      R = Math.min(W, H) * 0.31;
      lw = Math.max(6, R * 0.13);
      ring = null;
      if (typeof ctx.createConicGradient === "function") {
        ring = ctx.createConicGradient(START, cx, cy);
        ring.addColorStop(0, "#30d158");
        ring.addColorStop(VERDICT_SHARE - 0.001, "#64d2ff");
        ring.addColorStop(VERDICT_SHARE, "#ff9f0a");
        ring.addColorStop(1, "#ff375f");
      }
      glow = buildGlow();
      const count = reduce ? 0 : Math.round(Math.min(380, Math.max(110, (W * H) / 420)));
      particles = Array.from({ length: count }, () => spawn({} as Particle, true));
    };

    const step = (p: Particle, dt: number) => {
      if (p.delay > 0) {
        p.delay -= dt;
        return;
      }
      p.life += dt;
      if (p.settled >= 0) {
        p.settled += dt;
        p.ang += (p.kind === 0 ? 0.12 : -0.12) * dt;
        const rr = R + Math.sin(p.settled * 3 + p.size * 7) * lw * 0.2;
        p.x = cx + Math.cos(p.ang) * rr;
        p.y = cy + Math.sin(p.ang) * rr;
        if (p.settled > 1.3) spawn(p);
        return;
      }
      const tx = cx + Math.cos(p.target) * R;
      const ty = cy + Math.sin(p.target) * R;
      const dx = tx - p.x;
      const dy = ty - p.y;
      const dist = Math.hypot(dx, dy) || 1;
      const ux = dx / dist;
      const uy = dy / dist;
      const scale = Math.max(0.6, R / 110);
      const speed = (45 + 40 * p.size + Math.min(90, dist * 0.3)) * scale;
      const swirl = 0.55 * Math.min(1, dist / (R * 1.6)) * p.spin;
      const k = Math.min(1, dt * 2.6);
      p.vx += ((ux - uy * swirl) * speed - p.vx) * k;
      p.vy += ((uy + ux * swirl) * speed - p.vy) * k;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.kind === 2) {
        if (dist < R * 1.15 || p.life > p.max) spawn(p);
        return;
      }
      if (dist < lw * 0.55) {
        p.settled = 0;
        p.ang = Math.atan2(p.y - cy, p.x - cx);
      } else if (p.life > p.max) {
        spawn(p);
      }
    };

    const alphaOf = (p: Particle) => {
      if (p.delay > 0) return 0;
      const fadeIn = Math.min(1, p.life / 0.5);
      if (p.settled >= 0) return Math.max(0, 1 - p.settled / 1.3) * 0.9;
      if (p.kind === 2) {
        const d = Math.hypot(p.x - cx, p.y - cy);
        return fadeIn * 0.55 * Math.min(1, Math.max(0, (d - R * 1.15) / (R * 0.8)));
      }
      return fadeIn * 0.9;
    };

    const draw = () => {
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, W, H);
      if (glow) ctx.drawImage(glow, 0, 0, W, H);

      ctx.lineCap = "round";
      ctx.lineWidth = lw;
      ctx.strokeStyle = "rgba(255,255,255,0.08)";
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, TAU);
      ctx.stroke();

      const gap = (lw * 0.5 + 2.5) / R;
      const forSweep = progress * VERDICT_SHARE * TAU - gap;
      const againstSweep = progress * (1 - VERDICT_SHARE) * TAU - gap;
      const passes: Array<[number, number]> = [
        [lw * 2.6, 0.07],
        [lw * 1.6, 0.15],
        [lw, 1],
      ];
      for (const [width, alpha] of passes) {
        ctx.lineWidth = width;
        ctx.globalAlpha = alpha;
        if (forSweep > gap) {
          ctx.strokeStyle = ring ?? "#30d158";
          ctx.beginPath();
          ctx.arc(cx, cy, R, START + gap, START + forSweep);
          ctx.stroke();
        }
        if (againstSweep > gap) {
          ctx.strokeStyle = ring ?? "#ff9f0a";
          ctx.beginPath();
          ctx.arc(cx, cy, R, START - gap, START - againstSweep, true);
          ctx.stroke();
        }
      }

      ctx.globalCompositeOperation = "lighter";
      for (const p of particles) {
        const a = alphaOf(p);
        if (a <= 0.01) continue;
        ctx.globalAlpha = a;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, TAU);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
    };

    const setNumber = () => {
      const value = Math.round(progress * VERDICT_SHARE * 100);
      if (value !== shown) {
        shown = value;
        num.textContent = String(value);
      }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.033, Math.max(0, (now - last) / 1000));
      last = now;
      progress = easeOutCubic(Math.min(1, Math.max(0, ((now - t0) / 1000 - 0.6) / 2.4)));
      setNumber();
      for (const p of particles) step(p, dt);
      draw();
    };

    const toggle = () => {
      const should = visible && !document.hidden && !reduce;
      if (should && !running) {
        running = true;
        last = performance.now();
        if (!t0) t0 = last;
        raf = requestAnimationFrame(frame);
      } else if (!should && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    };

    layout();
    if (reduce) {
      setNumber();
      draw();
    } else {
      num.textContent = "0";
    }

    let resizeFrame = 0;
    const resizeObserver = new ResizeObserver(() => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        if (wrap.clientWidth === W && wrap.clientHeight === H) return;
        layout();
        if (!running) draw();
      });
    });
    resizeObserver.observe(wrap);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        toggle();
      },
      { threshold: 0 },
    );
    io.observe(wrap);
    document.addEventListener("visibilitychange", toggle);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(resizeFrame);
      resizeObserver.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", toggle);
    };
  }, []);

  return (
    <div ref={wrapRef} className={styles.stage}>
      <canvas ref={canvasRef} className={styles.canvas} />
      {SOURCES.map((s) => (
        <span key={s.label} className={styles.source} style={{ left: `${s.x * 100}%`, top: `${s.y * 100}%` }}>
          {s.label}
        </span>
      ))}
      <div className={styles.center}>
        <div className={styles.lean}>{DEMO_VERDICT.lean}</div>
        <div className={styles.pct}>
          <span ref={numRef}>{Math.round(VERDICT_SHARE * 100)}</span>
          <span className={styles.pctSign}>%</span>
        </div>
        <div className={styles.pctLabel}>of the evidence supports it</div>
      </div>
    </div>
  );
}
