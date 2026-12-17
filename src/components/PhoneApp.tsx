import { DEMO_VERDICT } from "@/lib/demo-verdict";
import { VerdictStage } from "./VerdictStage";
import { IconBell, IconGlobe, IconRing, IconSpark } from "./Icons";
import styles from "./PhoneApp.module.css";

// An original phone frame (no real device model is reproduced) running the product as an app.
// Size it by setting --phone-em on a parent: the phone is 44em × 92em.
export function PhoneApp() {
  const pct = Math.round(DEMO_VERDICT.share * 100);
  return (
    <div
      className={styles.phone}
      role="img"
      aria-label={`App preview: an example check of the idea “${DEMO_VERDICT.idea}” It leans yes: ${pct}% of the evidence found supports it.`}
    >
      <span className={`${styles.key} ${styles.keyA}`} />
      <span className={`${styles.key} ${styles.keyB}`} />
      <span className={`${styles.key} ${styles.keyC}`} />
      <span className={`${styles.key} ${styles.keyD}`} />
      <div className={styles.bezel}>
        <div className={styles.screen} aria-hidden="true">
          <div className={styles.status}>
            <span className={styles.time}>10:09</span>
            <span className={styles.cutout} />
            <span className={styles.statusIcons}>
              <span className={styles.bars}>
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className={styles.battery}>
                <i />
              </span>
            </span>
          </div>

          <div className={styles.appNav}>
            <span className={styles.back}>‹ My ideas</span>
            <span className={styles.live}>
              <i /> Checked weekly
            </span>
          </div>

          <div className={styles.title}>Your answer</div>

          <div className={styles.hunch}>
            <span className={styles.hunchLabel}>Your idea</span>
            <p>{DEMO_VERDICT.idea}</p>
          </div>

          <VerdictStage />

          <div className={styles.meta}>{DEMO_VERDICT.meta}</div>
          <div className={styles.legend}>
            <span>
              <i className={styles.legendFor} /> Supports it {pct}%
            </span>
            <span>
              <i className={styles.legendAgainst} /> Doesn’t {100 - pct}%
            </span>
          </div>

          <div className={styles.evidence}>
            <div className={styles.row}>
              <span className={styles.tagFor}>Supports it · Strong</span>
              <p>{DEMO_VERDICT.supports}</p>
            </div>
            <div className={styles.row}>
              <span className={styles.tagAgainst}>Works against it · Medium</span>
              <p>{DEMO_VERDICT.against}</p>
            </div>
          </div>

          <div className={styles.tabbar}>
            <span className={styles.tabOn}>
              <IconRing />
              Ideas
            </span>
            <span>
              <IconGlobe />
              Trackers
            </span>
            <span>
              <IconSpark />
              Audience
            </span>
            <span>
              <IconBell />
              Alerts
            </span>
          </div>
          <span className={styles.homeBar} />
        </div>
      </div>
    </div>
  );
}
