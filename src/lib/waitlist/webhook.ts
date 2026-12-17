import type { WaitlistRecord } from "./types";

// Works with Google Sheets (Apps Script web app), Zapier, Make, n8n, Pipedream, etc.

export function webhookConfigured() {
  return Boolean(process.env.WAITLIST_WEBHOOK_URL);
}

export async function sendToWebhook(record: WaitlistRecord) {
  const res = await fetch(process.env.WAITLIST_WEBHOOK_URL as string, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(record),
    redirect: "follow",
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
}
