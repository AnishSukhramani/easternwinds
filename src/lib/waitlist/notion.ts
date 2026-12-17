import type { WaitlistRecord } from "./types";

// Saves signups to a Notion database. The database only needs a title column
// (rename it "Email"). Any of these optional columns are filled in if they exist:
//   Idea (Text) · Would pay (Select) · Source (Select) · Medium (Select) · Campaign (Text)
//   Referred by (Text) · Ref code (Text) · Referrer (Text) · Form (Select) · Country (Select)
//   Landing (Text) · Signed up (Date)

const API = "https://api.notion.com/v1";
const VERSION = "2022-06-28";

type Schema = Record<string, { type: string }>;
let cache: { at: number; schema: Schema } | null = null;

export function notionConfigured() {
  return Boolean(process.env.NOTION_TOKEN && process.env.NOTION_DATABASE_ID);
}

async function notion(pathname: string, init: RequestInit = {}) {
  const res = await fetch(API + pathname, {
    ...init,
    headers: {
      Authorization: `Bearer ${process.env.NOTION_TOKEN}`,
      "Notion-Version": VERSION,
      "Content-Type": "application/json",
    },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Notion ${pathname} → ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return res.json();
}

function dbId() {
  return String(process.env.NOTION_DATABASE_ID).replace(/-/g, "").trim();
}

async function getSchema(): Promise<Schema> {
  if (cache && Date.now() - cache.at < 5 * 60_000) return cache.schema;
  const data = await notion(`/databases/${dbId()}`, { method: "GET" });
  cache = { at: Date.now(), schema: data.properties as Schema };
  return cache.schema;
}

function titleKey(schema: Schema) {
  const key = Object.keys(schema).find((k) => schema[k].type === "title");
  if (!key) throw new Error("Notion database has no title column");
  return key;
}

function buildProperties(schema: Schema, r: WaitlistRecord, includeTitle: boolean) {
  const props: Record<string, unknown> = {};
  if (includeTitle) props[titleKey(schema)] = { title: [{ text: { content: r.email } }] };

  const set = (name: string, value: string) => {
    const column = schema[name];
    if (!column || !value) return;
    const v = value.slice(0, 1900);
    switch (column.type) {
      case "rich_text":
        props[name] = { rich_text: [{ text: { content: v } }] };
        break;
      case "select":
        props[name] = { select: { name: v.replace(/,/g, " ").slice(0, 100) } };
        break;
      case "email":
        props[name] = { email: v };
        break;
      case "url":
        if (/^https?:\/\//.test(v)) props[name] = { url: v };
        break;
      case "date":
        props[name] = { date: { start: v } };
        break;
    }
  };

  if (r.type === "signup") {
    set("Source", r.utmSource || (r.referrer ? safeHost(r.referrer) : "direct"));
    set("Medium", r.utmMedium);
    set("Campaign", r.utmCampaign);
    set("Referred by", r.referredBy);
    set("Ref code", r.refCode);
    set("Referrer", r.referrer);
    set("Form", r.form);
    set("Country", r.country);
    set("Landing", r.landing);
    set("Signed up", r.createdAt);
  }
  set("Idea", r.idea);
  set("Would pay", r.wouldPay);
  return props;
}

function safeHost(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return "referral";
  }
}

async function findByEmail(schema: Schema, email: string): Promise<string | null> {
  const data = await notion(`/databases/${dbId()}/query`, {
    method: "POST",
    body: JSON.stringify({ filter: { property: titleKey(schema), title: { equals: email } }, page_size: 1 }),
  });
  return data.results?.[0]?.id ?? null;
}

export async function saveToNotion(record: WaitlistRecord) {
  const schema = await getSchema();
  const existing = await findByEmail(schema, record.email);

  if (existing) {
    // Signed up before: only add survey answers, never duplicate the row.
    if (record.type === "survey") {
      await notion(`/pages/${existing}`, {
        method: "PATCH",
        body: JSON.stringify({ properties: buildProperties(schema, record, false) }),
      });
    }
    return;
  }

  await notion(`/pages`, {
    method: "POST",
    body: JSON.stringify({ parent: { database_id: dbId() }, properties: buildProperties(schema, record, true) }),
  });
}
