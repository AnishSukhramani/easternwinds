// One place to rename the product, change pricing or contact details.
// Screen any name (trademark + domain) before launch.

export const site = {
  // Name still to be decided. While it is empty, the wind mark stands alone everywhere.
  name: "",
  tagline: "Know if anyone wants it. Before you build it.",
  description:
    "Describe your idea. Get an honest, sourced answer from real conversations, reviews and market data, before you spend months building it.",
  // Falls back to the address Netlify (URL) or Vercel (VERCEL_PROJECT_PRODUCTION_URL) provides at build time.
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
    "http://localhost:3000"
  ).replace(/\/$/, ""),
  // Optional. When empty, the page sends people to your X profile instead of an email address.
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  maker: {
    name: "Anish Sukhramani",
    url: "https://anishsukhramani.com/",
    x: "https://x.com/AnishSukhramani",
    xHandle: "@AnishSukhramani",
    linkedin: "https://www.linkedin.com/in/anishsukhramani/",
    github: "https://github.com/AnishSukhramani",
  },
  depositUrl: process.env.NEXT_PUBLIC_DEPOSIT_URL || "",
  demoMode: process.env.NEXT_PUBLIC_DEMO_MODE === "1",
  year: 2026,
  pricing: {
    currency: "$",
    proMonthly: 12,
    foundingMonthly: 9,
    freeVerdicts: 3,
  },
} as const;

// In page order. `core` links stay visible on tablets; the rest move into the menu there.
export const navLinks = [
  { href: "/#why", label: "Why", core: false },
  { href: "/#how", label: "How it works", core: true },
  { href: "/#verdicts", label: "Example", core: true },
  { href: "/#signals", label: "Tracking", core: true },
  { href: "/#crowds", label: "Test audience", core: true },
  { href: "/#compare", label: "Compare", core: false },
  { href: "/#use-cases", label: "Use cases", core: false },
  { href: "/#pricing", label: "Pricing", core: true },
  { href: "/#faq", label: "FAQ", core: false },
  { href: "/#contact", label: "Contact", core: true },
] as const;
