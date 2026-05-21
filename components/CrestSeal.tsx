/** Circular wax-seal style mark — the registered "Epitome of Wealth" crest,
    rendered as type so it stays crisp at any size and on any background. */
export function CrestSeal({ size = 116 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      role="img"
      aria-label="Micromansions — Epitome of Wealth, since 2020"
    >
      <defs>
        <path
          id="seal-arc"
          d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
        />
        <linearGradient id="seal-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2ad3c" />
          <stop offset="1" stopColor="#ee6a2c" />
        </linearGradient>
      </defs>

      <circle cx="100" cy="100" r="92" fill="none" stroke="url(#seal-grad)" strokeWidth="1.4" />
      <circle
        cx="100"
        cy="100"
        r="84"
        fill="none"
        stroke="url(#seal-grad)"
        strokeWidth="1"
        strokeDasharray="1 5"
        strokeLinecap="round"
      />

      <text
        fill="url(#seal-grad)"
        fontFamily="var(--font-hedvig), serif"
        fontSize="13.5"
        letterSpacing="3.2"
      >
        <textPath href="#seal-arc" startOffset="0%">
          MICROMANSIONS · EPITOME OF WEALTH ·
        </textPath>
      </text>

      {/* infinity glyph */}
      <g transform="translate(100 96)" stroke="url(#seal-grad)" strokeWidth="6.5" fill="none" strokeLinecap="round">
        <path d="M-22 0a11 11 0 1 1 22 0 11 11 0 1 0 22 0 11 11 0 1 1 -22 0 11 11 0 1 0 -22 0Z" />
      </g>
      <text
        x="100"
        y="132"
        textAnchor="middle"
        fill="url(#seal-grad)"
        fontFamily="var(--font-hanken), sans-serif"
        fontSize="11"
        fontWeight="600"
        letterSpacing="2.5"
      >
        SINCE 2020
      </text>
    </svg>
  );
}
