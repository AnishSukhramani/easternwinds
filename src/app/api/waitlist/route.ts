import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { storageConfigured, storeRecord, type WaitlistRecord } from "@/lib/waitlist";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 10;
const hits = new Map<string, number[]>();

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function clean(value: unknown, max = 200) {
  return typeof value === "string" ? value.replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max) : "";
}

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 10_000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const email = clean(body.email, 254).toLowerCase();
  if (!EMAIL_RE.test(email)) return json({ ok: false, error: "Please enter a valid email address." }, 400);

  const refCode = createHash("sha256")
    .update(email + (process.env.WAITLIST_SALT || "countersignal"))
    .digest("hex")
    .slice(0, 8);

  // Bots: a filled honeypot or an instant submit gets a quiet "success".
  const elapsed = Number(body.elapsedMs);
  if (clean(body.company) || (Number.isFinite(elapsed) && elapsed > 0 && elapsed < 800)) {
    return json({ ok: true, refCode });
  }

  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "local";
  if (rateLimited(ip)) return json({ ok: false, error: "Too many attempts. Please try again in a few minutes." }, 429);

  if (!storageConfigured()) {
    console.error("[waitlist] No storage configured. Set RESEND_API_KEY + WAITLIST_NOTIFY_EMAIL (or Notion / a webhook).");
    return json({ ok: false, error: "The waitlist isn’t open just yet. Please try again soon." }, 503);
  }

  const wouldPay = clean(body.wouldPay, 10);
  const record: WaitlistRecord = {
    type: body.type === "survey" ? "survey" : "signup",
    email,
    refCode,
    form: clean(body.form, 40),
    idea: clean(body.idea, 600),
    wouldPay: ["yes", "maybe", "no"].includes(wouldPay) ? wouldPay : "",
    utmSource: clean(body.utm_source, 120),
    utmMedium: clean(body.utm_medium, 120),
    utmCampaign: clean(body.utm_campaign, 120),
    utmContent: clean(body.utm_content, 120),
    utmTerm: clean(body.utm_term, 120),
    referredBy: clean(body.ref, 16),
    referrer: clean(body.referrer, 300),
    landing: clean(body.landing, 300),
    country: clean(request.headers.get("x-vercel-ip-country"), 8),
    createdAt: new Date().toISOString(),
  };

  try {
    await storeRecord(record);
  } catch (error) {
    console.error("[waitlist] store failed:", error);
    return json({ ok: false, error: "Something went wrong on our side. Please try again." }, 502);
  }

  return json({ ok: true, refCode });
}
