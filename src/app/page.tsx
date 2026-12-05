import { FallingPetals } from "@/components/FallingPetals";
import { LoveEnvelope } from "@/components/LoveEnvelope";
import { RoseBorders } from "@/components/RoseBorders";

export default function Home() {
  return (
    <main
      className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 48%, #B81D38 0%, #99162D 52%, #8B1527 100%)",
      }}
    >
      {/* Subtle warm radial glow behind the centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255, 214, 224, 0.1) 0%, rgba(184, 29, 56, 0) 58%)",
        }}
      />

      <RoseBorders />
      <FallingPetals />
      <LoveEnvelope />
    </main>
  );
}
