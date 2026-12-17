import type { WaitlistRecord } from "./types";
import { notionConfigured, saveToNotion } from "./notion";
import { webhookConfigured, sendToWebhook } from "./webhook";
import { fileStorageAllowed, appendToFile } from "./file";
import { emailConfigured, sendNotificationEmail } from "./email";

export type { WaitlistRecord };

export function storageConfigured() {
  return emailConfigured() || notionConfigured() || webhookConfigured() || fileStorageAllowed();
}

/** Sends the record to every configured destination. Succeeds if at least one accepts it. */
export async function storeRecord(record: WaitlistRecord) {
  const tasks: Promise<unknown>[] = [];
  if (emailConfigured()) tasks.push(sendNotificationEmail(record));
  if (notionConfigured()) tasks.push(saveToNotion(record));
  if (webhookConfigured()) tasks.push(sendToWebhook(record));
  if (tasks.length === 0 && fileStorageAllowed()) tasks.push(appendToFile(record));
  if (tasks.length === 0) throw new Error("No waitlist storage configured");

  const results = await Promise.allSettled(tasks);
  const failures = results.filter((r): r is PromiseRejectedResult => r.status === "rejected");
  failures.forEach((f) => console.error("[waitlist] destination failed:", f.reason));
  if (failures.length === results.length) throw failures[0].reason;
}
