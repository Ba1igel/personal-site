import { useId, useState } from "react";

/** A shaded basketball (orange body, dark seams, light from the top left). */
export function Basketball({ size = 64, className = "" }: { size?: number; className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false" className={className}>
      <defs>
        <radialGradient id={`${id}-body`} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#ffb36b" />
          <stop offset="0.45" stopColor="#f47b20" />
          <stop offset="1" stopColor="#9a3d06" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill={`url(#${id}-body)`} />
      <g fill="none" stroke="#2b1404" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="32" cy="32" r="30" />
        <path d="M2 32h60M32 2v60" />
        <path d="M11 10.8c8.6 9.2 8.6 33.2 0 42.4M53 10.8c-8.6 9.2-8.6 33.2 0 42.4" />
      </g>
      <ellipse cx="22" cy="17" rx="9" ry="5" fill="#fff" opacity="0.18" transform="rotate(-30 22 17)" />
    </svg>
  );
}

/**
 * The ball drops in, bounces a few times losing height and comes to rest, as a
 * real one would (so it stops by itself: WCAG 2.2.2). Clicking it drops it
 * again. Decorative: hidden from screen readers, no keyboard stop.
 */
export function BouncingBall({ className = "" }: { className?: string }) {
  const [drop, setDrop] = useState(0);
  return (
    <div className={`bouncing-ball ${className}`} aria-hidden="true" onPointerDown={() => setDrop((n) => n + 1)}>
      <div key={drop} className="bb-stage">
        <div className="bb-shadow" />
        <div className="bb-height">
          <div className="bb-squash">
            <Basketball size={72} className="bb-spin" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Scroll progress along the bottom edge of the header: an orange line fills up
 * and a small ball rolls along it. Pure CSS (scroll-driven animations); hidden
 * in browsers that do not support them.
 */
export function ScrollBall() {
  return (
    <div className="scroll-track" aria-hidden="true">
      <div className="scroll-line" />
      <Basketball size={14} className="scroll-ball" />
    </div>
  );
}
