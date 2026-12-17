"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { identify, track } from "@/lib/analytics";
import { EMAIL_RE, submitWaitlist, useJoinState, type JoinState } from "@/lib/waitlist-client";
import { IconCheck } from "./Icons";
import styles from "./WaitlistForm.module.css";

type Props = {
  form: string;
  theme?: "dark" | "light";
  /** Single-row version for the hero: no survey panel after joining, just a short confirmation. */
  compact?: boolean;
};

export function WaitlistForm({ form, theme = "dark", compact = false }: Props) {
  const id = useId();
  const [joined, setJoined] = useJoinState();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");
  const mountedAt = useRef(0);

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  const themeClass = `${theme === "light" ? styles.light : styles.dark} ${compact ? styles.compact : ""}`;

  if (joined && compact) return <CompactJoined state={joined} themeClass={themeClass} />;
  if (joined) return <Joined state={joined} onChange={setJoined} themeClass={themeClass} />;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    setStatus("loading");
    setMessage("");
    const honeypot = String(new FormData(e.currentTarget).get("company") || "");
    const result = await submitWaitlist({
      type: "signup",
      email: value,
      form,
      company: honeypot,
      elapsedMs: Date.now() - mountedAt.current,
    });
    if (!result.ok) {
      setStatus("error");
      setMessage(result.error);
      return;
    }
    track("waitlist_joined", { form });
    identify(value, { waitlist: true });
    setStatus("idle");
    setJoined({ email: value, refCode: result.refCode });
  }

  return (
    <form className={`${styles.form} ${themeClass}`} onSubmit={onSubmit} noValidate>
      <div className={`${styles.field} ${status === "error" ? styles.invalid : ""}`}>
        <label htmlFor={`${id}-email`} className="visually-hidden">
          Email address
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="Email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") {
              setStatus("idle");
              setMessage("");
            }
          }}
          aria-invalid={status === "error"}
          aria-describedby={`${id}-msg`}
          className={styles.input}
        />
        <button type="submit" className={`button ${styles.submit}`} disabled={status === "loading"}>
          {status === "loading" ? (
            <>
              <span className={styles.spinner} aria-hidden="true" />
              <span className="visually-hidden">Joining…</span>
            </>
          ) : (
            <>
              <span className={styles.labelLong}>Join the waitlist</span>
              <span className={styles.labelShort}>Join</span>
            </>
          )}
        </button>
      </div>
      <div className={styles.honeypot} aria-hidden="true">
        <label>
          Company
          <input name="company" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p id={`${id}-msg`} className={styles.message} role="status" aria-live="polite">
        {message}
      </p>
    </form>
  );
}

function CompactJoined({ state, themeClass }: { state: JoinState; themeClass: string }) {
  return (
    <div className={`${styles.compactJoined} ${themeClass}`} role="status">
      <span className={styles.tick}>
        <IconCheck size={16} />
      </span>
      <span className={styles.compactText}>You’re on the list.</span>
      <a href="#waitlist" className={styles.compactLink}>
        {state.surveyDone ? "Invite a founder" : "Two quick questions"}
      </a>
    </div>
  );
}

const PAY_OPTIONS = [
  { value: "yes", label: "Yes" },
  { value: "maybe", label: "Maybe" },
  { value: "no", label: "No" },
] as const;

function Joined({
  state,
  onChange,
  themeClass,
}: {
  state: JoinState;
  onChange: (next: JoinState | null) => void;
  themeClass: string;
}) {
  const id = useId();
  const [idea, setIdea] = useState("");
  const [pay, setPay] = useState<"" | "yes" | "maybe" | "no">("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState(site.url);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const shareUrl = `${origin}/?ref=${encodeURIComponent(state.refCode || "")}`;
  const shareText = "Find out if anyone wants your idea before you build it. I just joined the waitlist:";

  async function sendSurvey(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!idea.trim() && !pay) {
      setError("Answer either question, or both.");
      return;
    }
    setSending(true);
    setError("");
    const res = await submitWaitlist({ type: "survey", email: state.email, idea: idea.trim(), wouldPay: pay, form: "survey" });
    setSending(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    track("survey_submitted", { would_pay: pay || "skipped", has_idea: Boolean(idea.trim()) });
    onChange({ ...state, surveyDone: true });
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      track("share_click", { channel: "copy" });
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Copy your invite link:", shareUrl);
    }
  }

  return (
    <div className={`${styles.joined} ${themeClass}`}>
      <p className={styles.joinedTitle}>
        <span className={styles.tick}>
          <IconCheck size={16} />
        </span>
        You’re on the list.
      </p>
      <p className={styles.joinedSub}>
        We’ll email <strong>{state.email}</strong> as soon as early access opens.
      </p>

      {!state.surveyDone ? (
        <form className={styles.survey} onSubmit={sendSurvey}>
          <p className={styles.surveyLead}>Two quick questions. They shape what we build first.</p>
          <label className={styles.q} htmlFor={`${id}-idea`}>
            What idea would you check first?
          </label>
          <input
            id={`${id}-idea`}
            className={styles.textInput}
            value={idea}
            maxLength={500}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="e.g. An AI receptionist for dental clinics"
          />
          <fieldset className={styles.pay}>
            <legend className={styles.q}>
              Would you pay {site.pricing.currency}
              {site.pricing.foundingMonthly}/month for Pro?
            </legend>
            <div className={styles.chips}>
              {PAY_OPTIONS.map((o) => (
                <label key={o.value} className={`${styles.chip} ${pay === o.value ? styles.chipOn : ""}`}>
                  <input
                    type="radio"
                    name={`${id}-pay`}
                    value={o.value}
                    checked={pay === o.value}
                    onChange={() => setPay(o.value)}
                    className="visually-hidden"
                  />
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>
          <div className={styles.surveyActions}>
            <button type="submit" className="button button-small" disabled={sending}>
              {sending ? "Sending…" : "Send answers"}
            </button>
            {error && (
              <span className={styles.surveyError} role="status">
                {error}
              </span>
            )}
          </div>
        </form>
      ) : (
        <p className={styles.thanks}>Thanks. That genuinely helps.</p>
      )}

      {site.depositUrl && (
        <div className={styles.deposit}>
          <a
            className="button"
            href={site.depositUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("deposit_click")}
          >
            Reserve founding pricing
          </a>
          <span>
            Lock in {site.pricing.currency}
            {site.pricing.foundingMonthly}/mo with a refundable deposit.
          </span>
        </div>
      )}

      <div className={styles.share}>
        <span className={styles.shareLabel}>Know a founder who needs this?</span>
        <div className={styles.shareButtons}>
          <button type="button" className={styles.shareButton} onClick={copy}>
            {copied ? "Link copied" : "Copy invite link"}
          </button>
          <a
            className={styles.shareButton}
            href={`https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("share_click", { channel: "x" })}
          >
            Post on X
          </a>
          <a
            className={styles.shareButton}
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("share_click", { channel: "linkedin" })}
          >
            LinkedIn
          </a>
        </div>
      </div>

      {site.demoMode && <p className={styles.demo}>Preview build: signups aren’t saved here.</p>}

      <button type="button" className={styles.reset} onClick={() => onChange(null)}>
        Not you? Use another email
      </button>
    </div>
  );
}
