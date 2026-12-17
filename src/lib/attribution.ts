// Remembers where a visitor came from (UTM tags, ?ref= code, referrer) so every
// signup can be traced back to the channel that produced it.

const KEY = "cs_attr_v1";
const FIELDS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "ref"] as const;

export type Attribution = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  ref: string;
  referrer: string;
  landing: string;
};

const empty: Attribution = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_content: "",
  utm_term: "",
  ref: "",
  referrer: "",
  landing: "",
};

function fromUrl(): Partial<Attribution> {
  const params = new URLSearchParams(window.location.search);
  const out: Partial<Attribution> = {};
  for (const f of FIELDS) {
    const v = params.get(f);
    if (v) out[f] = v.slice(0, 120);
  }
  return out;
}

/** Call once on load. Keeps the first touch, but a new tagged visit (UTM or ref) replaces it. */
export function captureAttribution() {
  try {
    const current = fromUrl();
    const tagged = Object.keys(current).length > 0;
    const stored = localStorage.getItem(KEY);
    if (stored && !tagged) return;
    let referrer = "";
    try {
      if (document.referrer && new URL(document.referrer).host !== window.location.host) referrer = document.referrer.slice(0, 300);
    } catch {
      /* ignore */
    }
    const data: Attribution = {
      ...empty,
      ...current,
      referrer,
      landing: (window.location.pathname + window.location.search).slice(0, 300),
    };
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* storage can be unavailable (private mode) */
  }
}

export function getAttribution(): Attribution {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...empty, ...(JSON.parse(raw) as Partial<Attribution>) };
  } catch {
    /* ignore */
  }
  if (typeof window === "undefined") return empty;
  return { ...empty, ...fromUrl(), landing: window.location.pathname };
}
