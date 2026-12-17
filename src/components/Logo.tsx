// The mark: three streaks of an east wind. "flat" for small sizes (nav, footer, favicon),
// "glow" for large hero moments. The product name is still to be decided, so the mark
// stands on its own for now.

export const MARK_PATHS = [
  "M78 210 C140 182 232 196 304 144 C268 214 150 224 78 210 Z",
  "M108 235 C176 211 262 222 328 184 C282 247 186 253 108 235 Z",
  "M146 260 C200 242 256 247 298 228 C262 271 204 275 146 260 Z",
];

type Props = { id: string; width?: number; variant?: "flat" | "glow"; title?: string };

export function Logo({ id, width = 28, variant = "flat", title }: Props) {
  const a11y = title ? { role: "img" as const, "aria-label": title } : { "aria-hidden": true as const };

  if (variant === "flat") {
    return (
      <svg width={width} height={(width * 146) / 266} viewBox="70 136 266 146" fill="currentColor" {...a11y}>
        {MARK_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    );
  }

  const grad = `${id}-g`;
  const soft = `${id}-s`;
  const wide = `${id}-w`;
  const shape = `${id}-p`;
  return (
    <svg width={width} height={(width * 210) / 330} viewBox="38 104 330 210" {...a11y}>
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.3" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="0.72" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.1" />
        </linearGradient>
        <filter id={soft} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id={wide} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
        <g id={shape}>
          {MARK_PATHS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </defs>
      <use href={`#${shape}`} fill={`url(#${grad})`} filter={`url(#${wide})`} opacity="0.45" />
      <use href={`#${shape}`} fill={`url(#${grad})`} filter={`url(#${soft})`} opacity="0.7" />
      <use href={`#${shape}`} fill={`url(#${grad})`} />
    </svg>
  );
}
