# Waitlist landing page

An Apple-style landing page to test the idea before building it. The page sells one promise
(**"Know if it'll work. Before you build it."**) to one audience (founders and builders), and
collects emails with full attribution so you can see which channels and messages actually convert.

- Next.js 16 (App Router), React 19, TypeScript, plain CSS modules. No UI framework.
- Apple design language: SF Pro typography scale, apple.com breakpoints (1068 / 734px), colours, pill buttons, translucent sticky nav that changes theme with each section, scroll-lit statement, reveal animations.
- Working waitlist with UTM and referral tracking, a two-question follow-up (idea + willingness to pay), share links and an optional founding deposit.

> The page has **no product name** yet: the wind mark stands alone. When you pick one, set `name` in `src/lib/site.ts`, and screen it (trademark, domain, app stores) before you launch.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

In development, signups are written to `.data/waitlist.jsonl`, so you can test the whole flow with no setup.

## Before you share the link

### 1. Deploy

Push the folder to a GitHub repo, then import it at [vercel.com/new](https://vercel.com/new). No build settings are needed. Or run `npx vercel` from this folder.

### 2. Connect waitlist storage (pick one)

Without storage the production form shows "The waitlist isn't open just yet", so **do this before sharing**.

**Option A: Notion (recommended, since you can sort and filter signups there)**

1. In Notion, create a full-page database called *Waitlist*. Rename its title column to **Email**.
2. Optional columns. Use these exact names; they fill in automatically when present:
   `Idea` (Text) · `Would pay` (Select) · `Source` (Select) · `Medium` (Select) · `Campaign` (Text) ·
   `Referred by` (Text) · `Ref code` (Text) · `Referrer` (Text) · `Form` (Select) · `Country` (Select) ·
   `Landing` (Text) · `Signed up` (Date)
3. Create an internal integration at [notion.so/profile/integrations](https://www.notion.so/profile/integrations) and copy its secret.
4. Open the database, click **•••** → **Connections**, and add your integration.
5. Copy the database ID: it's the 32-character string in the database URL, before `?v=`.
6. Set `NOTION_TOKEN` and `NOTION_DATABASE_ID`.

Repeat signups don't create duplicate rows; survey answers are added to the person's existing row.

**Option B: Google Sheets (or Zapier, Make, n8n, any JSON webhook)**

1. Create a Google Sheet, then **Extensions** → **Apps Script**, and paste:

   ```js
   function doPost(e) {
     const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
     const d = JSON.parse(e.postData.contents);
     const cols = ["createdAt", "type", "email", "idea", "wouldPay", "utmSource", "utmMedium",
       "utmCampaign", "referredBy", "refCode", "referrer", "form", "country", "landing"];
     if (sheet.getLastRow() === 0) sheet.appendRow(cols);
     sheet.appendRow(cols.map((c) => d[c] || ""));
     return ContentService.createTextOutput("ok");
   }
   ```

2. **Deploy** → **New deployment** → type **Web app** → *Execute as: Me* → *Who has access: Anyone* → **Deploy**.
3. Copy the web app URL into `WAITLIST_WEBHOOK_URL`.

Each signup is one row with `type = signup`. Survey answers arrive as a second row with `type = survey`.

### 3. Set environment variables

Copy `.env.example` to `.env.local` for local work, and add the same keys in Vercel → *Settings* → *Environment Variables*.

| Variable | Needed | What it does |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Your public URL, used for share links, social images and the sitemap |
| `NOTION_TOKEN` + `NOTION_DATABASE_ID` | One storage option | Store signups in Notion |
| `WAITLIST_WEBHOOK_URL` | One storage option | Send signups to a webhook (Sheets, Zapier…) |
| `WAITLIST_SALT` | Recommended | Any random string; makes referral codes unguessable |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Recommended | Shown in the footer and privacy page |
| `NEXT_PUBLIC_POSTHOG_KEY` | Optional | Visitor counts, funnels and conversion by channel |
| `NEXT_PUBLIC_DEPOSIT_URL` | Optional | A payment link (Stripe, Razorpay, Lemon Squeezy…) shown after signup as "Reserve founding pricing" |

You need visitor counts to calculate conversion rate, so add PostHog (or turn on Vercel Web Analytics) before you start driving traffic.

## What gets recorded for every signup

Email · form used (hero or bottom) · `utm_source` / `utm_medium` / `utm_campaign` / `utm_content` / `utm_term` ·
`?ref=` code of whoever referred them · external referrer · landing URL · country (on Vercel) · timestamp.
After joining, people see two optional questions: **"What idea would you test first?"** and **"Would you pay $9/month for Pro?"**
They also get a personal invite link (`/?ref=abc123`) to share.

Bots are filtered by a hidden honeypot field, an instant-submit check and per-IP rate limiting.

## Run the experiment

Tag every link you post so you can see which channel converts:

| Channel | Link suffix |
| --- | --- |
| X thread | `/?utm_source=x&utm_medium=social&utm_campaign=launch` |
| LinkedIn | `/?utm_source=linkedin&utm_medium=social&utm_campaign=launch` |
| YouTube | `/?utm_source=youtube&utm_medium=video&utm_campaign=launch` |
| Medium | `/?utm_source=medium&utm_medium=blog&utm_campaign=launch` |
| GitHub README | `/?utm_source=github&utm_medium=readme` |
| Reddit | `/?utm_source=reddit&utm_medium=community&utm_campaign=indiehackers` |
| DMs / cold email | `/?utm_source=outreach&utm_medium=dm` |

Go / no-go thresholds from the research, over 14 days:

- **Go:** 300+ signups, 15%+ visitor-to-signup overall (25%+ from your own audience), 40%+ answer the idea question, 10%+ say "Yes" to paying, and 25+ paid founding deposits.
- **Iterate:** 150–300 signups, or strong conversion with weak willingness to pay. Re-test the headline or price.
- **No-go:** fewer than 150 signups and under 5% conversion after 2,000+ targeted visitors, or zero deposits.

## Change things

| What | Where |
| --- | --- |
| Name, pricing, contact email | `src/lib/site.ts` |
| Hero layout and headline | `src/components/Hero.tsx` and `Hero.module.css` |
| Hero example (the idea, 64%, evidence lines) | `src/lib/demo-verdict.ts` |
| The app screen inside the hero phone | `src/components/PhoneApp.tsx` |
| The live ring animation and source chips | `src/components/VerdictStage.tsx` |
| "Built to tell you no" example verdict | `src/components/Verdicts.tsx` |
| Any section | `src/components/<Section>.tsx` and its `.module.css` |
| Design tokens and type scale | `src/app/globals.css` |
| Section order | `src/app/page.tsx` |

**Replace the example verdicts with a real, hand-run one** before launch. A real verdict with real linked sources is the strongest proof you can show.

## Fonts

On Apple devices the page renders in the real **SF Pro**, because it's the system font
(`-apple-system` / `BlinkMacSystemFont`), with Apple's automatic Text/Display optical sizing. On Windows,
Android and Linux it falls back to **Inter** with optical sizing, the closest openly licensed match.
SF Pro font files aren't bundled: Apple's licence only allows them for mock-ups of Apple-platform
interfaces, not for serving on a public website.

## Static preview

`npm run build:static` writes a static copy to `./out`. That copy has no API, and its waitlist runs in demo mode.
It's handy for sharing a design preview from any static host.

## Project structure

```
src/
  app/            layout, page, privacy page, API route, social image, icons, robots, sitemap
  components/     one file per section (+ CSS module)
  lib/            site config, attribution, analytics, waitlist client + storage adapters
scripts/          static preview build
```

## Get an email for every signup (simplest)

1. Sign up at resend.com (free plan: 100 emails a day) with the inbox you want notifications in.
2. Create an API key (Sending access is enough).
3. Add two environment variables where you deploy:
   - `RESEND_API_KEY` = the key
   - `WAITLIST_NOTIFY_EMAIL` = the same email address your Resend account uses. Only ever put it here, never in the code: the variable has no `NEXT_PUBLIC_` prefix, so it stays on the server and is never sent to visitors' browsers.
4. Redeploy, sign up once on the live page, and check your inbox (and spam, the first time).

Each signup arrives as "EastwindWaitlist · New signup: name@example.com" (search Gmail for `EastwindWaitlist` to see them all) with the source, country and referrer. Survey answers arrive as a second email. Hit reply to write to that person directly. Resend keeps logs for 30 days, so your inbox is the record: label or filter these emails so they don't get lost.

