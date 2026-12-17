import { site } from "@/lib/site";
import { IconCheck, IconMinus } from "./Icons";
import { Logo } from "./Logo";
import styles from "./Compare.module.css";

type Cell = { yes?: boolean; text: string };

const ROWS: Array<{ label: string; chat: Cell; apps: Cell; us: Cell }> = [
  {
    label: "Shows both sides",
    chat: { text: "Rarely" },
    apps: { text: "Usually not" },
    us: { yes: true, text: "Always. What supports it and what doesn’t" },
  },
  {
    label: "Evidence you can click",
    chat: { text: "Sometimes" },
    apps: { text: "Some" },
    us: { yes: true, text: "Every piece links to its source" },
  },
  {
    label: "Looks beyond social media",
    chat: { text: "Sometimes" },
    apps: { text: "Usually not" },
    us: { yes: true, text: "Reviews, job listings, search trends and industry data" },
  },
  {
    label: "Keeps watching",
    chat: { text: "No" },
    apps: { text: "No" },
    us: { yes: true, text: "Re-checks every week" },
  },
  {
    label: "Willing to say no",
    chat: { text: "Rarely" },
    apps: { text: "Rarely" },
    us: { yes: true, text: "Built for it" },
  },
];

function Value({ cell, us }: { cell: Cell; us?: boolean }) {
  return (
    <span className={`${styles.value} ${us ? styles.us : ""}`}>
      {cell.yes ? <IconCheck size={18} className={styles.check} /> : <IconMinus size={18} className={styles.minus} />}
      <span>{cell.text}</span>
    </span>
  );
}

export function Compare() {
  return (
    <section id="compare" className="section theme-gray" data-theme="light">
      <header className="section-head container">
        <p className="t-eyebrow eyebrow">Why it’s different</p>
        <h2 className="t-headline-elevated">Not another AI opinion.</h2>
        <p className="t-intro intro">
          A chatbot tends to agree with you. Idea-score apps give you a number. We give you{" "}
          <strong>the evidence on both sides, with sources, kept up to date.</strong>
        </p>
      </header>

      <div className={`container ${styles.wrap}`} data-reveal>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">
                <span className="visually-hidden">Capability</span>
              </th>
              <th scope="col">Asking a chatbot</th>
              <th scope="col">Typical idea-score apps</th>
              <th scope="col" className={styles.usHead}>
                <Logo id="compare-logo" width={34} title={site.name || "Us"} />
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                <td>
                  <Value cell={r.chat} />
                </td>
                <td>
                  <Value cell={r.apps} />
                </td>
                <td className={styles.usCell}>
                  <Value cell={r.us} us />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <ul className={styles.mobileList}>
          {ROWS.map((r) => (
            <li key={r.label}>
              <p className={styles.mLabel}>{r.label}</p>
              <p className={styles.mUs}>
                <IconCheck size={18} className={styles.check} />
                {r.us.text}
              </p>
              <p className={styles.mOthers}>
                Chatbots: {r.chat.text.toLowerCase()} · Idea-score apps: {r.apps.text.toLowerCase()}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
