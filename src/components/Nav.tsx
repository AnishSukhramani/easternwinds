"use client";

import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { track } from "@/lib/analytics";
import { Logo } from "./Logo";
import { IconChevron } from "./Icons";
import styles from "./Nav.module.css";

/** Apple-style sticky product nav. Its theme follows whichever section sits beneath it. */
export function Nav() {
  const ref = useRef<HTMLElement>(null);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = ref.current?.offsetHeight ?? 45;
      setScrolled(window.scrollY > 8);
      const under = document
        .elementsFromPoint(window.innerWidth / 2, height + 2)
        .find((el): el is HTMLElement => el instanceof HTMLElement && Boolean(el.dataset.theme) && !ref.current?.contains(el));
      setTheme(under?.dataset.theme === "light" ? "light" : "dark");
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

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#000000" : "#ffffff");
  }, [theme]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const className = [
    styles.nav,
    theme === "dark" ? styles.dark : styles.light,
    scrolled || open ? styles.solid : "",
    open ? styles.open : "",
  ].join(" ");

  return (
    <header ref={ref} className={className}>
      <div className={styles.inner}>
        <a href="/#top" className={styles.brand} aria-label="Back to top">
          <Logo id="nav-logo" width={34} />
          {site.name && <span>{site.name}</span>}
        </a>

        <nav className={styles.links} aria-label="Sections">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className={l.core ? undefined : styles.extra}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <IconChevron size={16} />
          </button>
          <a
            href="/#waitlist"
            className={`button button-small ${styles.cta}`}
            onClick={() => {
              setOpen(false);
              track("nav_cta_click");
            }}
          >
            Join waitlist
          </a>
        </div>
      </div>

      <div id="nav-menu" className={styles.menu} hidden={!open}>
        <ul>
          {navLinks.map((l) => (
            <li key={l.href} className={l.core ? styles.menuCore : undefined}>
              <a href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
