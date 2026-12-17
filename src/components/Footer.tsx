import { site } from "@/lib/site";
import { Logo } from "./Logo";
import styles from "./Footer.module.css";

const NOTES = [
  "Product screens, answers, test-audience people and data shown on this page are simulated examples for illustration.",
  `Answers summarise public evidence and don’t predict outcomes. The percentage is the share of evidence found, not the probability that an idea will succeed.`,
  "Planned pricing and features, subject to change before launch. The founding price applies to waitlist members who subscribe at launch.",
  `X, Hacker News, GitHub, YouTube, OpenAI, Anthropic and Google are trademarks of their respective owners. We’re not affiliated with or endorsed by them.`,
];

export function Footer() {
  return (
    <footer id="contact" className={styles.footer} data-theme="dark">
      <div className={`container ${styles.inner}`}>
        <ol className={styles.notes}>
          {NOTES.map((n, i) => (
            <li key={i} id={`footnote-${i + 1}`}>
              {n}
            </li>
          ))}
        </ol>
        <div className={styles.bottom}>
          <a href="/#top" className={styles.brand} aria-label="Back to top">
            <Logo id="footer-logo" width={26} />
            {site.name}
          </a>
          <p>
            Copyright © {site.year}{site.name ? ` ${site.name}` : ""}. All rights reserved.
          </p>
          <p className={styles.maker}>
            Made by{" "}
            <a href={site.maker.url} target="_blank" rel="noopener">
              {site.maker.name}
            </a>
          </p>
          <nav className={styles.links} aria-label="Contact and legal">
            <a href="/privacy">Privacy</a>
            {site.contactEmail ? (
              <a href={`mailto:${site.contactEmail}`}>Contact: {site.contactEmail}</a>
            ) : (
              <a href={site.maker.x} target="_blank" rel="noopener">
                Contact: {site.maker.xHandle} on X
              </a>
            )}
          </nav>
          <nav className={styles.social} aria-label="Social">
            <a href={site.maker.x} target="_blank" rel="noopener" aria-label="X">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.75 3h3.07l-6.71 7.67L22 21h-6.18l-4.84-6.33L5.44 21H2.37l7.18-8.2L2 3h6.34l4.37 5.78L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.09 14.43Z" />
              </svg>
            </a>
            <a href={site.maker.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.05c.53-.95 1.84-1.96 3.79-1.96 4.05 0 4.8 2.53 4.8 5.83V21h-4v-5.15c0-1.23-.02-2.81-1.8-2.81-1.8 0-2.07 1.34-2.07 2.72V21h-4V9.75Z" />
              </svg>
            </a>
            <a href={site.maker.github} target="_blank" rel="noopener" aria-label="GitHub">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
              </svg>
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
