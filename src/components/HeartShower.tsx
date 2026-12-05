"use client";

import React from "react";

interface HeartParticle {
  id: number;
  left: string;
  size: number;
  color: string;
  opacity: number;
  fallDuration: string;
  fallDelay: string;
  swayDuration: string;
  swayFrom: string;
  swayTo: string;
  rotFrom: string;
  rotTo: string;
}

const HEART_COLORS = [
  "#FF9EB5", // soft pink
  "#F9B8C8", // blush pink
  "#D92542", // crimson
  "#F2C97D", // warm gold
  "#F47B99", // rose pink
  "#B81D38", // deep crimson
  "#F7DCA1", // champagne gold
  "#E63E5B", // bright crimson
  "#E5B55C", // antique gold
];

/**
 * Deterministic pseudo-random helper in [0, 1) so particle spread is organic and consistent.
 */
function seededValue(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const HEART_COUNT = 40;

const HEARTS: HeartParticle[] = Array.from({ length: HEART_COUNT }, (_, i) => {
  const r1 = seededValue(i + 1);
  const r2 = seededValue(i + 101);
  const r3 = seededValue(i + 201);
  const r4 = seededValue(i + 301);
  const r5 = seededValue(i + 401);
  const r6 = seededValue(i + 501);

  const baseLeft = ((i + 0.5) / HEART_COUNT) * 94 + 2;
  const jitter = (r1 - 0.5) * 4.5;
  const left = Math.min(98, Math.max(2, baseLeft + jitter));

  const size = Math.round(12 + r2 * 12);
  const depthNorm = (size - 12) / 12;
  const opacity = Number((0.46 + depthNorm * 0.36 + r3 * 0.14).toFixed(2));

  const fallDuration = `${(3.0 + r4 * 1.9).toFixed(2)}s`;
  const fallDelay = `${(r5 * 1.25).toFixed(2)}s`;
  const swayDuration = `${(1.5 + r6 * 0.9).toFixed(2)}s`;

  const swayAmp = 14 + Math.round(r6 * 22);
  const dir = i % 2 === 0 ? 1 : -1;

  return {
    id: i,
    left: `${left.toFixed(1)}%`,
    size,
    color: HEART_COLORS[i % HEART_COLORS.length],
    opacity,
    fallDuration,
    fallDelay,
    swayDuration,
    swayFrom: `${-dir * swayAmp}px`,
    swayTo: `${dir * swayAmp}px`,
    rotFrom: `${-dir * Math.round(12 + r1 * 14)}deg`,
    rotTo: `${dir * Math.round(14 + r3 * 18)}deg`,
  };
});

export interface HeartShowerProps {
  active: boolean;
  showerId: number;
}

/**
 * Celebratory GPU-composited shower of soft pink, crimson, and gold hearts
 * drifting across the screen when the sealed envelope is clicked.
 */
export function HeartShower({ active, showerId }: HeartShowerProps) {
  if (!active || showerId === 0) {
    return null;
  }

  return (
    <div
      key={showerId}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden select-none"
      style={{ contain: "strict" }}
    >
      {HEARTS.map((heart) => (
        <div
          key={heart.id}
          className="animate-heart-fall absolute -top-8"
          style={
            {
              left: heart.left,
              width: `${heart.size}px`,
              height: `${heart.size}px`,
              opacity: 0,
              animationDuration: heart.fallDuration,
              animationDelay: heart.fallDelay,
              "--heart-opacity": heart.opacity,
            } as React.CSSProperties
          }
        >
          <div
            className="animate-heart-sway h-full w-full"
            style={
              {
                animationDuration: heart.swayDuration,
                "--sway-from": heart.swayFrom,
                "--sway-to": heart.swayTo,
                "--rot-from": heart.rotFrom,
                "--rot-to": heart.rotTo,
              } as React.CSSProperties
            }
          >
            <svg viewBox="0 0 24 24" fill={heart.color} className="h-full w-full">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
}
