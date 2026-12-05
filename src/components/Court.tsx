/**
 * Basketball court seen from above (FIBA proportions, 28 × 15 m), drawn with
 * thin lines. Purely decorative: aria-hidden, no pointer events.
 */
export function CourtLines({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 150"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.6"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none ${className}`}
    >
      <rect x="1" y="1" width="278" height="148" rx="1" />
      <path d="M140 1v148" />
      <circle cx="140" cy="75" r="18" />
      <circle cx="140" cy="75" r="6" />
      {[0, 1].map((side) => (
        <g key={side} transform={side ? "matrix(-1 0 0 1 280 0)" : undefined}>
          {/* three-point line: 0.9 m corner lines, 6.75 m arc */}
          <path d="M1 9h28.9a67.5 67.5 0 0 1 0 132H1" />
          {/* paint (key) 5.8 × 4.9 m and free-throw circle */}
          <rect x="1" y="50.5" width="58" height="49" />
          <circle cx="59" cy="75" r="18" />
          {/* backboard and hoop */}
          <path d="M13 66v18" />
          <circle cx="15.75" cy="75" r="2.25" />
          {/* no-charge semicircle */}
          <path d="M15.75 62.5a12.5 12.5 0 0 1 0 25" />
        </g>
      ))}
    </svg>
  );
}
