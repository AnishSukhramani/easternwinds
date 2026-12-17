import type { NextConfig } from "next";

// `npm run build:static` sets STATIC_EXPORT=1 to produce a static preview in /out
// (no API route, waitlist runs in demo mode). Normal builds deploy as a full app.
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(isStatic
    ? { output: "export" as const, trailingSlash: true, images: { unoptimized: true } }
    : {}),
};

export default nextConfig;
