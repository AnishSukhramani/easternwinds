import { site } from "@/lib/site";
import styles from "./Faq.module.css";

const { currency, foundingMonthly, proMonthly, freeVerdicts } = site.pricing;

const FAQ = [
  {
    q: "What exactly does it do?",
    a: `It’s an honest research assistant for your ideas. Describe an idea or ask a market question, and it researches public conversations, reviews, job listings, search trends and industry data. You get a clear answer, with the evidence for and against and a link to every source. Then it keeps checking.`,
  },
  {
    q: "Who is it for?",
    a: "Anyone about to spend time or money on an idea: founders, side-project builders, small business owners, product teams and creators.",
  },
  {
    q: "Do I need to be technical?",
    a: "No. You describe your idea in plain English. The free plan asks you to connect an AI account you already have, which takes about two minutes.",
  },
  {
    q: "Is the answer a prediction?",
    a: "No. “Leans yes, 64%” means 64% of the evidence we found supports your idea. It’s the share of evidence, not the odds of success. Sources and caveats are always attached, so you can judge for yourself.",
  },
  {
    q: "Where does the evidence come from?",
    a: "Public sources: social posts, forums and communities, product reviews, news, blogs, YouTube, job listings, search trends and industry data. Search everywhere, or only the sources you trust. Every piece links back to where it came from, and we follow each platform’s terms.",
  },
  {
    q: "What is the AI test audience?",
    a: "Made-up people, created by AI, with different jobs, budgets and tastes. They react to your pitch so you can see likely objections early. It’s a practice run, not a replacement for talking to real customers, and we’ll never pretend otherwise.",
  },
  {
    q: "What does “connect your own AI account” mean?",
    a: `If you already pay for OpenAI, Anthropic or Google’s AI, you connect it with a key from their website, and your checks run on it. You pay them directly for what you use, and our core product is free. Technical users can also run AI on their own computer.`,
  },
  {
    q: "How much will it cost?",
    a: `Free with your own AI account, including ${freeVerdicts} checks a month. Pro is planned at ${currency}${proMonthly}/month, and waitlist members get it for ${currency}${foundingMonthly}/month. Pro includes monthly usage; premium sources beyond that are billed at cost price.`,
  },
  {
    q: "When can I try it?",
    a: `It’s in development. Join the waitlist and you’ll be among the first to get access.`,
  },
];

export function Faq() {
  return (
    <section id="faq" className={`section theme-dark ${styles.section}`} data-theme="dark">
      <div className={`container ${styles.wrap}`}>
        <h2 className={`t-headline ${styles.title}`}>Questions? Answers.</h2>
        <div className={styles.list}>
          {FAQ.map((item) => (
            <details key={item.q} className={styles.item}>
              <summary className={styles.q}>
                <span>{item.q}</span>
                <i className={styles.icon} aria-hidden="true" />
              </summary>
              <p className={styles.a}>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
