/* Inline icon set — stroke icons sized by the parent's font-size. */
import type { SVGProps } from "react";

const base = {
  width: "1em",
  height: "1em",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function ArrowRight(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

export function ArrowUpRight(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function Check(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="m20 6-11 11-5-5" />
    </svg>
  );
}

export function Close(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M6 6 18 18M18 6 6 18" />
    </svg>
  );
}

export function Phone(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M4.5 5.5C4.5 4.7 5.2 4 6 4h2.3c.6 0 1.2.4 1.4 1l1 3c.2.6 0 1.2-.4 1.6L9.8 12a12 12 0 0 0 5 5l1.4-1.5c.4-.4 1-.6 1.6-.4l3 1c.6.2 1 .8 1 1.4V20c0 .8-.7 1.5-1.5 1.5A16 16 0 0 1 4.5 5.5Z" />
    </svg>
  );
}

export function Mail(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function WhatsApp(p: SVGProps<SVGSVGElement>) {
  return (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2Zm5.9 14.1c-.25.7-1.45 1.3-2 1.4-.5.1-1.2.15-1.9-.1-.45-.15-1-.35-1.8-.7-3.1-1.35-5.1-4.5-5.3-4.7-.15-.2-1.25-1.65-1.25-3.15s.8-2.25 1.05-2.55c.3-.3.6-.35.8-.35h.6c.2 0 .45-.05.7.55.25.6.85 2.1.95 2.25.1.15.15.35.05.55-.1.2-.15.35-.3.5l-.45.55c-.15.15-.3.3-.15.6.15.3.7 1.15 1.5 1.85 1.05.9 1.9 1.2 2.2 1.35.3.15.45.1.6-.05.15-.2.7-.8.9-1.1.2-.3.4-.25.65-.15s1.65.8 1.95.95c.3.15.5.2.55.35.1.15.1.7-.15 1.4Z" />
    </svg>
  );
}

export function Leaf(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 3c1 2 2 4.18 2 8a7 7 0 0 1-7 7Z" />
      <path d="M2 21c3-3 5.5-5 9-7" />
    </svg>
  );
}

export function Ruler(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="m16 2 6 6L8 22l-6-6Z" />
      <path d="M7.5 10.5 9 12M11 7l1.5 1.5M14.5 3.5 16 5M4 13.5 5.5 15" />
    </svg>
  );
}

export function Clock(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function Shield(p: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...p}>
      <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
