import { MARK_PATHS } from "@/components/Logo";

/** Flat wind mark as plain SVG, for generated images (favicon, app icon, Open Graph). */
export function MarkSvg({ width, color = "#ffffff" }: { width: number; color?: string }) {
  return (
    <svg width={width} height={Math.round((width * 146) / 266)} viewBox="70 136 266 146">
      {MARK_PATHS.map((d) => (
        <path key={d} d={d} fill={color} />
      ))}
    </svg>
  );
}
