import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";
import { MarkSvg } from "@/lib/mark";
import { arcPath } from "@/lib/geometry";

export const alt = "Know if anyone wants it. Before you build it.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default async function OpengraphImage() {
  const dir = join(process.cwd(), "node_modules", "@fontsource", "inter", "files");
  const [semibold, regular] = await Promise.all([
    readFile(join(dir, "inter-latin-600-normal.woff")),
    readFile(join(dir, "inter-latin-400-normal.woff")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#000",
          color: "#f5f5f7",
          fontFamily: "Inter",
          backgroundImage:
            "radial-gradient(circle at 82% 42%, rgba(48,209,88,0.20), rgba(0,0,0,0) 34%), radial-gradient(circle at 68% 70%, rgba(255,130,40,0.16), rgba(0,0,0,0) 30%)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 720, paddingLeft: 84 }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 30, fontWeight: 600 }}>
            <MarkSvg width={84} />
            {site.name ? <span style={{ marginLeft: 16 }}>{site.name}</span> : null}
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 36, fontSize: 70, fontWeight: 600, lineHeight: 1.05, letterSpacing: "-0.02em" }}>
            <span>Know if anyone wants it.</span>
            <span style={{ color: "#8fb0ff" }}>Before you build it.</span>
          </div>
          <div style={{ display: "flex", marginTop: 30, fontSize: 27, fontWeight: 400, color: "#a1a1a6", lineHeight: 1.35, maxWidth: 560 }}>
            An honest, sourced answer on your idea, from real conversations, reviews and market data.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 480, position: "relative" }}>
          <svg width={380} height={380} viewBox="0 0 380 380">
            <defs>
              <linearGradient id="rf" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#64d2ff" />
                <stop offset="1" stopColor="#30d158" />
              </linearGradient>
              <linearGradient id="ra" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#ff9f0a" />
                <stop offset="1" stopColor="#ff375f" />
              </linearGradient>
            </defs>
            <circle cx="190" cy="190" r="162" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="34" />
            <path d={arcPath(190, 190, 162, -90 + 9, -90 + 0.64 * 360 - 9)} fill="none" stroke="url(#rf)" strokeWidth="34" strokeLinecap="round" />
            <path d={arcPath(190, 190, 162, -90 + 0.64 * 360 + 9, 270 - 9)} fill="none" stroke="url(#ra)" strokeWidth="34" strokeLinecap="round" />
          </svg>
          <div style={{ position: "absolute", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "flex-start", fontSize: 104, fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1 }}>
              64<span style={{ fontSize: 46, color: "#86868b", marginTop: 8, marginLeft: 4 }}>%</span>
            </div>
            <div style={{ display: "flex", marginTop: 8, fontSize: 22, color: "#86868b" }}>of the evidence supports it</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: semibold, weight: 600, style: "normal" },
        { name: "Inter", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}
