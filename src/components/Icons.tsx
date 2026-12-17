// Small original line icons (SF Symbols can't be used on the web under Apple's licence).

type P = { size?: number; className?: string };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export const IconCheck = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M5 12.5l4.2 4.2L19 7" />
  </svg>
);

export const IconX = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M7 7l10 10M17 7L7 17" />
  </svg>
);

export const IconMinus = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M7 12h10" />
  </svg>
);

export const IconChevron = ({ size = 14, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export const IconSpark = ({ size = 16, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.5 2.5M15.2 15.2l2.5 2.5M6.3 17.7l2.5-2.5M15.2 8.8l2.5-2.5" />
  </svg>
);

export const IconWrite = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z" />
    <path d="M13.5 6.5l4 4" />
  </svg>
);

export const IconDebate = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M4 8h11l-3-3M20 16H9l3 3" />
  </svg>
);

export const IconRing = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M12 4a8 8 0 1 1-7.4 5" />
    <path d="M12 8v4l2.5 2.5" />
  </svg>
);

export const IconGlobe = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.1 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.1-3.6-8.5S9.6 5.8 12 3.5z" />
  </svg>
);

export const IconLink = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
    <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </svg>
);

export const IconBell = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16z" />
    <path d="M10 20.5a2.2 2.2 0 0 0 4 0" />
  </svg>
);

export const IconWarn = ({ size = 16, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M12 4l9 16H3l9-16z" />
    <path d="M12 10v4M12 17.2v.1" />
  </svg>
);

export const IconArrowUp = ({ size = 14, className }: P) => (
  <svg {...base(size)} className={className}>
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
);
