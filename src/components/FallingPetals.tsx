import React from "react";

interface PetalConfig {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  blurClass: string;
  opacity: number;
  rotateStart: number;
  variant: "a" | "b";
}

const PETALS: PetalConfig[] = [
  { id: 1, left: "14%", size: 28, duration: "15s", delay: "-2s", blurClass: "blur-[1.5px]", opacity: 0.45, rotateStart: 18, variant: "a" },
  { id: 2, left: "26%", size: 22, duration: "19s", delay: "-9s", blurClass: "blur-[2.5px]", opacity: 0.34, rotateStart: -32, variant: "b" },
  { id: 3, left: "38%", size: 32, duration: "17s", delay: "-5s", blurClass: "blur-[2px]", opacity: 0.38, rotateStart: 45, variant: "a" },
  { id: 4, left: "48%", size: 20, duration: "21s", delay: "-13s", blurClass: "blur-[2.5px]", opacity: 0.28, rotateStart: -15, variant: "b" },
  { id: 5, left: "62%", size: 30, duration: "16s", delay: "-7s", blurClass: "blur-[1.5px]", opacity: 0.42, rotateStart: 64, variant: "a" },
  { id: 6, left: "74%", size: 24, duration: "18s", delay: "-11s", blurClass: "blur-[2px]", opacity: 0.36, rotateStart: -48, variant: "b" },
  { id: 7, left: "85%", size: 28, duration: "14.5s", delay: "-3s", blurClass: "blur-[1.5px]", opacity: 0.44, rotateStart: 28, variant: "a" },
  { id: 8, left: "19%", size: 18, duration: "22s", delay: "-16s", blurClass: "blur-[3px]", opacity: 0.28, rotateStart: 95, variant: "b" },
  { id: 9, left: "80%", size: 20, duration: "20s", delay: "-14s", blurClass: "blur-[2.5px]", opacity: 0.32, rotateStart: -70, variant: "a" },
  { id: 10, left: "54%", size: 26, duration: "16.5s", delay: "-1s", blurClass: "blur-[2px]", opacity: 0.35, rotateStart: 12, variant: "b" },
];

/**
 * Loose, soft-focused red rose petals drifting gently through the crimson background.
 */
export function FallingPetals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden select-none"
    >
      {PETALS.map((petal) => (
        <div
          key={petal.id}
          className={`animate-petal-fall absolute -top-16 ${petal.blurClass}`}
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
                cx="35%"
                cy="30%"
                r="72%"
              >
                <stop offset="0%" stopColor="#EC5573" />
                <stop offset="55%" stopColor="#BC1C3C" />
                <stop offset="100%" stopColor="#6D081B" />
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

