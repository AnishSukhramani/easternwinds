"use client";

import { site } from "@/lib/site";
import { track } from "@/lib/analytics";
import styles from "./Ribbon.module.css";

/** Apple-style offer ribbon. Sits at the top of the hero, under the nav, and scrolls away with it. */
export function Ribbon() {
  const price = `${site.pricing.currency}${site.pricing.foundingMonthly}`;
  return (
    <div className={styles.ribbon}>
      <p>
        <span className={styles.long}>Founding members get Pro for {price}/mo. Free plan included.</span>
        <span className={styles.short}>Pro {price}/mo for founding members.</span>
        <sup>
          <a href="/#footnote-3" aria-label="Footnote 3">
            3
          </a>
        </sup>{" "}
        <a href="/#waitlist" className={styles.link} onClick={() => track("ribbon_click")}>
          <span className={styles.long}>Join the waitlist</span>
          <span className={styles.short}>Join</span>
        </a>
      </p>
    </div>
  );
}
