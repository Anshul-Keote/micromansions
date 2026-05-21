/** The Micromansions infinity mark — drawn as vector so it is always crisp
    and can never clip or pick up compression artifacts. Warm brand gradient,
    coral on the left fading to gold on the right. */
export function InfinityMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 5.4 24 13.2"
      className={className}
      role="img"
      aria-label="Micromansions"
    >
      <defs>
        <linearGradient
          id="mm-infinity"
          x1="0"
          y1="0"
          x2="24"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#e64e6e" />
          <stop offset="0.4" stopColor="#ef6a2c" />
          <stop offset="0.72" stopColor="#f2953c" />
          <stop offset="1" stopColor="#f6c258" />
        </linearGradient>
      </defs>
      <path
        fill="url(#mm-infinity)"
        d="M18.6 6.62c-3.2 0-5.17 2.08-6.6 3.88-1.43-1.8-3.4-3.88-6.6-3.88C2.42 6.62 0 9.04 0 12s2.42 5.38 5.4 5.38c3.2 0 5.17-2.08 6.6-3.88 1.43 1.8 3.4 3.88 6.6 3.88 2.98 0 5.4-2.42 5.4-5.38S21.58 6.62 18.6 6.62zM5.4 14.97c-1.4 0-2.6-1.18-2.6-2.97s1.2-2.97 2.6-2.97c1.94 0 3.32 1.78 4.43 3-1.11 1.22-2.49 2.94-4.43 2.94zm13.2 0c-1.94 0-3.32-1.78-4.43-3 1.11-1.22 2.49-2.94 4.43-2.94 1.4 0 2.6 1.18 2.6 2.97s-1.2 2.97-2.6 2.97z"
      />
    </svg>
  );
}
