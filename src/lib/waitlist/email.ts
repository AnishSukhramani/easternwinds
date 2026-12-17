import type { WaitlistRecord } from "./types";

// Emails you each signup and survey answer through Resend (free plan: 100 emails a day).
//
// PRIVACY: the address you're notified at lives ONLY in the WAITLIST_NOTIFY_EMAIL environment
// variable on your host. Never write it into this repo. It has no NEXT_PUBLIC_ prefix, so Next.js
// never ships it to the browser; it's only read here, on the server, and is never returned in an
// API response or written to logs.
// Without a verified domain, Resend's test sender can only deliver to the email address
// your Resend account is registered with, so set WAITLIST_NOTIFY_EMAIL to that address.

export function emailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.WAITLIST_NOTIFY_EMAIL);
}

const escape = (v: string) =>
  v.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] as string);

export async function sendNotificationEmail(record: WaitlistRecord) {
  const isSurvey = record.type === "survey";
  // One unique word in every subject, so a single Gmail search finds them all.
  const tag = process.env.WAITLIST_SUBJECT_TAG || "EastwindWaitlist";
  const subject = isSurvey
    ? `${tag} · Answers from ${record.email}`
    : `${tag} · New signup: ${record.email}`;

  const rows: Array<[string, string]> = [
    ["Email", record.email],
    ["Idea", record.idea],
    ["Would pay $9/mo", record.wouldPay],
    ["Source", [record.utmSource, record.utmMedium, record.utmCampaign].filter(Boolean).join(" / ")],
    ["Referred by", record.referredBy],
    ["Referrer", record.referrer],
    ["Country", record.country],
    ["Form", record.form],
    ["Their invite code", record.refCode],
    ["Time (UTC)", record.createdAt],
  ];
  const filled = rows.filter(([, v]) => v);

  const html = `<table cellpadding="6" style="font-family:-apple-system,Segoe UI,sans-serif;font-size:14px;border-collapse:collapse">${filled
    .map(([k, v]) => `<tr><td style="color:#6e6e73;vertical-align:top">${k}</td><td>${escape(v)}</td></tr>`)
    .join("")}</table>`;
  const text = filled.map(([k, v]) => `${k}: ${v}`).join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.WAITLIST_FROM_EMAIL || "Waitlist <onboarding@resend.dev>",
      to: [process.env.WAITLIST_NOTIFY_EMAIL],
      reply_to: record.email,
      subject,
      html,
      text,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    // Resend's error text can echo the recipient address, so log the status and a redacted reason only.
    const reason = (await res.text().catch(() => "")).replace(/[^\s"'<>()]+@[^\s"'<>()]+/g, "[redacted]");
    throw new Error(`Resend responded ${res.status}: ${reason.slice(0, 300)}`);
  }
}
