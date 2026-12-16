import type { IconName } from "../jobs.config";

/** The line icons of the approved design. */
const PATHS: Record<IconName, React.ReactNode> = {
  money: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M6.5 9.5v5M17.5 9.5v5" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7.5" width="18" height="12" rx="2" />
      <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3 12.5h18" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  chart: <path d="M4 20V10M10 20V4M16 20v-7M21 20H3" />,
  document: (
    <>
      <rect x="5" y="3.5" width="14" height="17" rx="2" />
      <path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4" />
    </>
  ),
  chat: (
    <>
      <path d="M4 5h16v11H9.5L5 20v-4H4z" />
      <path d="M8.5 9h7M8.5 12h4.5" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8.5" r="3.5" />
      <path d="M3 19.5c.5-3.5 3-5 6-5s5.5 1.5 6 5M16 5.5a3.5 3.5 0 0 1 0 6M18 15c1.8.7 2.8 2.2 3 4.5" />
    </>
  ),
  book: <path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5v13" />,
};

function Svg({
  size,
  width,
  className,
  children,
}: {
  size: number;
  width: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className ?? ""}`}
    >
      {children}
    </svg>
  );
}

export function JobIcon({ name, size = 24, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <Svg size={size} width={1.9} className={className}>
      {PATHS[name]}
    </Svg>
  );
}

export function CheckIcon({ className }: { className?: string }) {
  return (
    <Svg size={22} width={2.4} className={className}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Svg>
  );
}

/** Points forward, which on an Arabic page is leftwards. */
export function ForwardIcon() {
  return (
    <Svg size={20} width={2.4}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </Svg>
  );
}
