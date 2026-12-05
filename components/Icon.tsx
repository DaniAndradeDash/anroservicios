import type { ReactNode, SVGProps } from "react";

export type IconName =
  | "arrowRight"
  | "arrowUpRight"
  | "arrowDown"
  | "check"
  | "phone"
  | "whatsapp"
  | "mapPin"
  | "clock"
  | "shield"
  | "truck"
  | "wrench"
  | "car"
  | "tag"
  | "rent"
  | "breaker"
  | "trowel"
  | "generator"
  | "vibrator"
  | "laser"
  | "tools"
  | "bolt"
  | "menu"
  | "close"
  | "chevronDown"
  | "plus";

const strokePaths: Record<Exclude<IconName, "whatsapp">, ReactNode> = {
  arrowRight: (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  arrowUpRight: (
    <>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </>
  ),
  arrowDown: (
    <>
      <path d="M12 4v15" />
      <path d="m6 13 6 6 6-6" />
    </>
  ),
  check: <path d="m20 6-11 11-5-5" />,
  phone: (
    <path d="M21.5 16.9v2.6a2.1 2.1 0 0 1-2.3 2.1 19.6 19.6 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.6 19.6 0 0 1 1.5 3.9 2.1 2.1 0 0 1 3.6 1.6h2.6a2.1 2.1 0 0 1 2.1 1.8c.1 1 .4 2 .7 2.9a2.1 2.1 0 0 1-.5 2.2L7.3 9.7a16 16 0 0 0 6 6l1.2-1.2a2.1 2.1 0 0 1 2.2-.5c.9.3 1.9.6 2.9.7a2.1 2.1 0 0 1 1.9 2.2Z" />
  ),
  mapPin: (
    <>
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  truck: (
    <>
      <path d="M2 5h12v11H2z" />
      <path d="M14 9h4l4 4v3h-8" />
      <circle cx="6.5" cy="18.5" r="2" />
      <circle cx="18" cy="18.5" r="2" />
    </>
  ),
  wrench: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-8 8l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 8-8l-3.8 3.8Z" />
  ),
  car: (
    <>
      <path d="M5 17H3a1 1 0 0 1-1-1v-4c0-1 .7-1.8 1.6-2L7 9l2-3h8l2 3 3.4 1c.9.2 1.6 1 1.6 2v4a1 1 0 0 1-1 1h-2" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
      <path d="M9 17h6M7 9h10" />
    </>
  ),
  tag: (
    <>
      <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8Z" />
      <circle cx="7" cy="7" r="1.4" />
    </>
  ),
  rent: (
    <>
      <path d="M21 8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
    </>
  ),
  breaker: (
    <>
      <rect x="9" y="2" width="6" height="10" rx="1.5" />
      <path d="M6 6h3M15 6h3M6 6v4M18 6v4" />
      <path d="M12 12v5M9 20h6M12 17v5" />
      <path d="m4 13-2 2M20 13l2 2" />
    </>
  ),
  trowel: (
    <>
      <circle cx="11" cy="13" r="8" />
      <circle cx="11" cy="13" r="2.4" />
      <path d="M11 5v3M19 13h3M11 21v-1.5" />
      <path d="m17.7 7.2 2.3-2.4" />
    </>
  ),
  generator: (
    <>
      <rect x="3" y="7" width="18" height="11" rx="2" />
      <path d="M7 7V5h5v2M16 7V5h2v2M7 21v-3M17 21v-3" />
      <path d="m11 10-3 4h4l-1 3 4-5h-4l1-2" />
    </>
  ),
  vibrator: (
    <>
      <rect x="2" y="8" width="10" height="8" rx="2" />
      <path d="M12 12h4m4 0h2" />
      <rect x="18" y="9" width="4" height="6" rx="2" />
      <path d="M4 16v3h6M7 8V5" />
    </>
  ),
  laser: (
    <>
      <path d="M4 20h16M12 4v10" />
      <path d="m12 4 7 6M12 4 5 10" />
      <circle cx="12" cy="16" r="2" />
      <path d="M4 6h2M18 6h2" />
    </>
  ),
  tools: (
    <>
      <rect x="2" y="7" width="20" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 13h20" />
      <path d="M10 13v2h4v-2" />
    </>
  ),
  bolt: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  plus: <path d="M12 5v14M5 12h14" />,
};

export function Icon({
  name,
  size = 20,
  strokeWidth = 1.7,
  ...props
}: { name: IconName; size?: number; strokeWidth?: number } & Omit<SVGProps<SVGSVGElement>, "name">) {
  if (name === "whatsapp") {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        {...props}
      >
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.01 24l6.31-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.17-3.48-8.41" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {strokePaths[name]}
    </svg>
  );
}
