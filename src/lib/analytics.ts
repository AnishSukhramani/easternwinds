// Optional PostHog analytics, loaded only when NEXT_PUBLIC_POSTHOG_KEY is set.
// Uses PostHog's standard loader (queue stub + array.js), so there's no npm dependency.

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    posthog?: any;
  }
}

const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY || "";
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

let started = false;

export function initAnalytics() {
  if (!KEY || started || typeof window === "undefined") return;
  started = true;

  const ph: any = window.posthog || [];
  if (ph.__SV) return;
  window.posthog = ph;
  ph._i = [];
  ph.init = function (key: string, config: Record<string, unknown>, name?: string) {
    const stubMethod = (target: any, method: string) => {
      target[method] = function (...args: unknown[]) {
        target.push([method, ...args]);
      };
    };
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.crossOrigin = "anonymous";
    script.async = true;
    script.src = String(config.api_host).replace(".i.posthog.com", "-assets.i.posthog.com") + "/static/array.js";
    document.head.appendChild(script);

    let target = ph;
    if (name !== undefined) target = ph[name] = [];
    else name = "posthog";
    target.people = target.people || [];
    "capture register register_once unregister identify alias reset get_distinct_id setPersonProperties opt_in_capturing opt_out_capturing"
      .split(" ")
      .forEach((m) => stubMethod(target, m));
    ph._i.push([key, config, name]);
  };
  ph.__SV = 1;

  window.posthog.init(KEY, {
    api_host: HOST,
    person_profiles: "identified_only",
    capture_pageview: true,
    capture_pageleave: true,
  });
}

export function track(event: string, props?: Record<string, unknown>) {
  if (!KEY || typeof window === "undefined") return;
  try {
    window.posthog?.capture?.(event, props);
  } catch {
    /* analytics must never break the page */
  }
}

export function identify(email: string, props?: Record<string, unknown>) {
  if (!KEY || typeof window === "undefined") return;
  try {
    window.posthog?.identify?.(email, { email, ...props });
  } catch {
    /* ignore */
  }
}
