/* Minimal stroke icons (feather-style) — replaces emojis for a cleaner look. */

const base = {
  width: 28,
  height: 28,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export const IconScissors = (p: { size?: number }) => (
  <svg {...base} width={p.size ?? 28} height={p.size ?? 28}>
    <circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" />
    <line x1="20" y1="4" x2="8.12" y2="15.88" />
    <line x1="14.47" y1="14.48" x2="20" y2="20" />
    <line x1="8.12" y1="8.12" x2="12" y2="12" />
  </svg>
);

export const IconRazor = (p: { size?: number }) => (
  <svg {...base} width={p.size ?? 28} height={p.size ?? 28}>
    <path d="M18 2l4 4-9 9-4-4 9-9z" />
    <path d="M9 11l-6.5 6.5a2.1 2.1 0 0 0 3 3L12 14" />
  </svg>
);

export const IconCalendar = (p: { size?: number }) => (
  <svg {...base} width={p.size ?? 28} height={p.size ?? 28}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

export const IconMapPin = (p: { size?: number }) => (
  <svg {...base} width={p.size ?? 22} height={p.size ?? 22}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const IconPhone = (p: { size?: number }) => (
  <svg {...base} width={p.size ?? 22} height={p.size ?? 22}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export const IconMail = (p: { size?: number }) => (
  <svg {...base} width={p.size ?? 22} height={p.size ?? 22}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M22 6l-10 7L2 6" />
  </svg>
);

export const IconClock = (p: { size?: number }) => (
  <svg {...base} width={p.size ?? 22} height={p.size ?? 22}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

export const IconCheck = (p: { size?: number }) => (
  <svg {...base} width={p.size ?? 44} height={p.size ?? 44}>
    <circle cx="12" cy="12" r="10" />
    <path d="M8 12.5l2.5 2.5L16 9.5" />
  </svg>
);

export const IconAward = (p: { size?: number }) => (
  <svg {...base} width={p.size ?? 28} height={p.size ?? 28}>
    <circle cx="12" cy="8" r="6" />
    <path d="M15.5 13.5L17 22l-5-3-5 3 1.5-8.5" />
  </svg>
);

export const IconChair = (p: { size?: number }) => (
  <svg {...base} width={p.size ?? 28} height={p.size ?? 28}>
    <path d="M6 19v2M18 19v2" />
    <path d="M5 11V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5" />
    <path d="M3 11h18v5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-5z" />
  </svg>
);

export const IconStar = (p: { size?: number }) => (
  <svg {...base} width={p.size ?? 28} height={p.size ?? 28}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);
