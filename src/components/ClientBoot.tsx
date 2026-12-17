"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";
import { initAnalytics } from "@/lib/analytics";

/** One-time client setup: attribution, analytics and scroll reveals. Renders nothing. */
export function ClientBoot() {
  useEffect(() => {
    captureAttribution();
    initAnalytics();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove("is-pending");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.01 },
    );

    // Only hide what's below the fold; anything already on screen stays put.
    const fold = window.innerHeight * 0.9;
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top < fold) return;
      el.classList.add("is-pending");
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
