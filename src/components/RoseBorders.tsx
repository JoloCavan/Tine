import React from "react";

/**
 * Photorealistic cascading red rose borders anchored to the left and right edges,
 * seamlessly masked into the warm crimson background and isolated on a GPU layer.
 */
export function RoseBorders() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden select-none"
      style={{ contain: "strict", transform: "translateZ(0)" }}
    >
      {/* Left cascading rose border */}
      <div
        className="absolute top-0 bottom-0 left-0 w-[200px] bg-no-repeat sm:w-[290px] md:w-[360px] lg:w-[min(37vw,66vh)]"
        style={{
          backgroundImage: "url('/images/rose-frame.jpg')",
          backgroundSize: "auto 100%",
          backgroundPosition: "left center",
          WebkitMaskImage:
            "linear-gradient(to right, rgba(0,0,0,1) 62%, rgba(0,0,0,0) 100%)",
          maskImage:
            "linear-gradient(to right, rgba(0,0,0,1) 62%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Right cascading rose border */}
      <div
        className="absolute top-0 right-0 bottom-0 w-[200px] bg-no-repeat sm:w-[290px] md:w-[360px] lg:w-[min(37vw,66vh)]"
        style={{
          backgroundImage: "url('/images/rose-frame.jpg')",
          backgroundSize: "auto 100%",
          backgroundPosition: "right center",
          WebkitMaskImage:
            "linear-gradient(to left, rgba(0,0,0,1) 62%, rgba(0,0,0,0) 100%)",
          maskImage:
            "linear-gradient(to left, rgba(0,0,0,1) 62%, rgba(0,0,0,0) 100%)",
        }}
      />
    </div>
  );
}
