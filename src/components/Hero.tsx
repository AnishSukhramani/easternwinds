import { PhoneApp } from "./PhoneApp";
import { WaitlistForm } from "./WaitlistForm";
import { Ribbon } from "./Ribbon";
import styles from "./Hero.module.css";

// Product-launch hero: the app on a phone in the centre, the headline bottom-left and the
// signup bottom-right (a full-width bar on tablets and phones), like Apple's product pages.
export function Hero() {
  return (
    <section id="top" className={`${styles.hero} theme-dark`} data-theme="dark">
      <Ribbon />
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.stage}>
        <PhoneApp />
      </div>
      <div className={styles.copy}>
        <h1 className={styles.headline}>
          <span>Know if anyone wants it.</span> <span className="gradient-text">Before you build it.</span>
        </h1>
        <p className={styles.sub}>
          Describe your idea. Get an honest, sourced answer from real conversations, reviews and market data.
        </p>
      </div>
      <div className={styles.cta}>
        <WaitlistForm form="hero" theme="dark" compact />
      </div>
    </section>
  );
}
