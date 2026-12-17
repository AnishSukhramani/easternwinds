import type { Metadata } from "next";
import { site } from "@/lib/site";
import styles from "./privacy.module.css";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How we handle the email address you give us.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <main className={`theme-light ${styles.page}`} data-theme="light">
      <article className={`container ${styles.article}`}>
                <h1 className="t-headline-elevated">Privacy</h1>
        <p className={`t-intro ${styles.lead}`}>
          Short version: we collect your email so we can tell you when we launch. We don’t sell it.
        </p>

        <h2>What we collect</h2>
        <p>
          When you join the waitlist we store your email address, the date, how you found us (for example a link’s
          campaign tag, a referral code or the referring site), your approximate country, and any answers you choose
          to give to our two optional questions.
        </p>

        <h2>How we use it</h2>
        <p>
          To send you launch and early-access emails, to understand which channels and ideas
          resonate, and to honour founding-member pricing. Nothing else.
        </p>

        <h2>Analytics</h2>
        <p>
          We may use privacy-respecting analytics to count visits and understand how the page performs. This can
          involve cookies or similar storage on your device.
        </p>

        <h2>Who we share it with</h2>
        <p>
          Only the services that run the waitlist for us, such as our database, email and hosting providers. We
          never sell or rent your data.
        </p>

        <h2>Your choices</h2>
        <p>
          You can unsubscribe from any email we send, or ask us to delete your data at any time by writing to{" "}
          {site.contactEmail ? (
            <a className="link" href={`mailto:${site.contactEmail}`}>
              {site.contactEmail}
            </a>
          ) : (
            <a className="link" href={site.maker.x} target="_blank" rel="noopener">
              {site.maker.xHandle} on X
            </a>
          )}
          .
        </p>

        <p className={styles.updated}>Last updated December {site.year}.</p>
      </article>
    </main>
  );
}
