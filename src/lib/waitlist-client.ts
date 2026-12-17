"use client";

import { useEffect, useState } from "react";
import { getAttribution } from "./attribution";
import { site } from "./site";

export type JoinState = {
  email: string;
  refCode?: string;
  surveyDone?: boolean;
};

export type SubmitResult = { ok: true; refCode: string; demo?: boolean } | { ok: false; error: string };

const KEY = "cs_waitlist_v1";
const EVENT = "cs:waitlist";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function read(): JoinState | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as JoinState) : null;
  } catch {
    return null;
  }
}

/** Shared "already joined" state, synced across every form on the page and across tabs. */
export function useJoinState(): [JoinState | null, (next: JoinState | null) => void] {
  const [state, setState] = useState<JoinState | null>(null);

  useEffect(() => {
    const sync = () => setState(read());
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const update = (next: JoinState | null) => {
    try {
      if (next) localStorage.setItem(KEY, JSON.stringify(next));
      else localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
    setState(next);
    window.dispatchEvent(new Event(EVENT));
  };

  return [state, update];
}

type Payload = {
  type: "signup" | "survey";
  email: string;
  form?: string;
  idea?: string;
  wouldPay?: "yes" | "maybe" | "no" | "";
  company?: string; // honeypot
  elapsedMs?: number;
};

export async function submitWaitlist(payload: Payload): Promise<SubmitResult> {
  if (site.demoMode) {
    await new Promise((r) => setTimeout(r, 650));
    return { ok: true, refCode: "preview", demo: true };
  }
  try {
    const res = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, ...getAttribution() }),
    });
    const data = (await res.json().catch(() => null)) as SubmitResult | null;
    if (!res.ok || !data) {
      return { ok: false, error: (data && !data.ok && data.error) || "Something went wrong. Please try again." };
    }
    return data;
  } catch {
    return { ok: false, error: "You appear to be offline. Please try again." };
  }
}
