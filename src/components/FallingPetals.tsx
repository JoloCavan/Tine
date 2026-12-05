import React from "react";

interface PetalConfig {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  rotateStart: number;
  variant: "a" | "b";
}

const PETALS: PetalConfig[] = [
  { id: 1, left: "18%", size: 28, duration: "16s", delay: "-3s", opacity: 0.4, rotateStart: 18, variant: "a" },
  { id: 2, left: "29%", size: 24, duration: "20s", delay: "-11s", opacity: 0.32, rotateStart: -32, variant: "b" },
  { id: 3, left: "42%", size: 26, duration: "18s", delay: "-6s", opacity: 0.28, rotateStart: 45, variant: "a" },
  { id: 4, left: "64%", size: 30, duration: "17s", delay: "-8s", opacity: 0.38, rotateStart: 64, variant: "a" },
  { id: 5, left: "75%", size: 24, duration: "19s", delay: "-14s", opacity: 0.34, rotateStart: -48, variant: "b" },
  { id: 6, left: "83%", size: 28, duration: "15.5s", delay: "-2s", opacity: 0.38, rotateStart: 28, variant: "a" },
];

/**
 * Loose, soft-edged red rose petals drifting gently in the background without live blur filters.
 */
export function FallingPetals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[12] overflow-hidden select-none"
      style={{ contain: "strict" }}
    >
      {PETALS.map((petal) => (
        <div
          key={petal.id}
          className="animate-petal-fall absolute -top-16"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            opacity: petal.opacity,
            animationDuration: petal.duration,
            animationDelay: petal.delay,
          }}
        >
          <svg
            viewBox="0 0 40 40"
            className="h-full w-full"
            style={{ transform: `rotate(${petal.rotateStart}deg)` }}
          >
            <defs>
              <radialGradient
                id={`falling-petal-${petal.id}`}
                cx="44%"
                cy="42%"
                r="55%"
              >
                <stop offset="0%" stopColor="#EC5573" stopOpacity="0.92" />
                <stop offset="55%" stopColor="#BC1C3C" stopOpacity="0.7" />
                <stop offset="88%" stopColor="#8A0E24" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#6D081B" stopOpacity="0" />
              </radialGradient>
            </defs>
            {petal.variant === "a" ? (
              <path
                d="M20,3 C29,4 36,12 35,23 C34,32 25,38 16,36 C8,34 4,26 6,16 C8,8 13,3 20,3 Z"
                fill={`url(#falling-petal-${petal.id})`}
              />
            ) : (
              <path
                d="M17,4 C27,2 37,10 34,21 C31,31 23,37 14,35 C7,33 5,23 7,14 C9,7 12,5 17,4 Z"
                fill={`url(#falling-petal-${petal.id})`}
              />
            )}
          </svg>
        </div>
      ))}
    </div>
  );
}
