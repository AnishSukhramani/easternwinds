import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { WaitlistRecord } from "./types";

// Local fallback for development: appends one JSON line per event to .data/waitlist.jsonl.
// Never used on Vercel (its filesystem is read-only and wiped between requests).

export function fileStorageAllowed() {
  if (process.env.VERCEL) return false;
  return process.env.WAITLIST_FILE === "1" || process.env.NODE_ENV !== "production";
}

export async function appendToFile(record: WaitlistRecord) {
  const dir = path.join(process.cwd(), ".data");
  await mkdir(dir, { recursive: true });
  await appendFile(path.join(dir, "waitlist.jsonl"), JSON.stringify(record) + "\n", "utf8");
}
