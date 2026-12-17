import type { CSSProperties } from "react";
import { site } from "@/lib/site";
import { IconCheck } from "./Icons";
import styles from "./Pricing.module.css";

const { currency, foundingMonthly, proMonthly, freeVerdicts } = site.pricing;

const PLANS = [
  {
    name: "Free",
    price: `${currency}0`,
    per: "",
    note: "with your own AI account",
    lead: "",
    features: [
      `${freeVerdicts} idea checks a month`,
      "Every piece of evidence, sourced",
      "Search the web, forums, reviews and more",
      "Works with OpenAI, Anthropic or Google (or AI on your own computer)",
      "Download as a spreadsheet",
    ],
    featured: false,
  },
  {
    name: "Pro",
    price: `${currency}${foundingMonthly}`,
    per: "/mo",
    was: `${currency}${proMonthly}`,
    note: "Founding price for the waitlist",
    lead: "Everything in Free, plus:",
    features: [
      "Weekly re-checks of your ideas",
      "AI test audience",
      "Trends and insights, like rising skills or demand",
      "Alerts when the answer changes",
      "Monthly usage included, X too. Extra sources at cost price",
    ],
    featured: true,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className={`section theme-dark ${styles.section}`} data-theme="dark">
      <div className="container center">
        <p className={`${styles.omt} t-eyebrow-super`} data-reveal>
          One more thing.
        </p>
        <h2 className="t-headline-super" data-reveal style={{ "--delay": "120ms" } as CSSProperties}>
          Free to start.
          <br />
          <span className="gradient-text">With your own AI.</span>
        </h2>
        <p
          className={`t-intro intro ${styles.intro}`}
          data-reveal
          style={{ "--delay": "220ms" } as CSSProperties}
        >
          Connect the AI account you already have, from OpenAI, Anthropic or Google, and run {freeVerdicts} checks a
          month for free.{" "}
          <strong>You pay your AI provider directly, only for what you use.</strong> Want weekly re-checks, alerts and
          the AI test audience? That’s Pro.
        </p>
      </div>

      <div className={`container ${styles.plans}`}>
        {PLANS.map((p, i) => (
          <article
            key={p.name}
            className={`${styles.plan} ${p.featured ? styles.featured : ""}`}
            data-reveal
            style={{ "--delay": `${i * 120}ms` } as CSSProperties}
          >
            <div className={styles.planHead}>
              <h3 className={styles.planName}>{p.name}</h3>
              {p.featured && <span className={styles.badge}>Founding price</span>}
            </div>
            <p className={styles.price}>
              {p.was && <s className={styles.was}>{p.was}</s>}
              {p.price}
              {p.per && <span className={styles.per}>{p.per}</span>}
            </p>
            <p className={styles.note}>{p.note}</p>
            {p.lead && <p className={styles.lead}>{p.lead}</p>}
            <ul className={styles.features}>
              {p.features.map((f) => (
                <li key={f}>
                  <IconCheck size={17} className={styles.check} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <a href="#waitlist" className={`button ${p.featured ? "" : "button-secondary"} ${styles.cta}`}>
              Join the waitlist
            </a>
          </article>
        ))}
      </div>
      <p className={`container t-footnote ${styles.fine}`}>
        Planned pricing. Founding price applies to waitlist members who subscribe at launch.
        <sup>
          <a href="#footnote-3" aria-label="Footnote 3">
            3
          </a>
        </sup>
      </p>
    </section>
  );
}
