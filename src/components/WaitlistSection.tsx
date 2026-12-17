import { WaitlistForm } from "./WaitlistForm";
import styles from "./WaitlistSection.module.css";

export function WaitlistSection() {
  return (
    <section id="waitlist" className={`section theme-dark ${styles.section}`} data-theme="dark">
      <div className={`container ${styles.inner}`}>
        <h2 className="t-headline-super" data-reveal>
          Get in early.
        </h2>
        <p className={`t-intro intro ${styles.intro}`} data-reveal>
          We’re building it now. Join the waitlist for <strong>early access, and Pro at the founding price of
          $9/mo instead of $12.</strong>
        </p>
        <div className={styles.form} data-reveal>
          <WaitlistForm form="waitlist" theme="dark" />
        </div>
        <p className={`t-footnote ${styles.fine}`}>
          We’ll only email you about launch and early access. Unsubscribe anytime. <a href="/privacy">Privacy</a>
        </p>
      </div>
    </section>
  );
}
