import { FallingPetals } from "@/components/FallingPetals";
import { LoveEnvelope } from "@/components/LoveEnvelope";
import { RoseBorders } from "@/components/RoseBorders";

export default function Home() {
  return (
    <main
      className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 42%, #B81D38 0%, #A11930 52%, #8B1527 100%)",
      }}
    >
      {/* Subtle warm radial glow behind the centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255, 214, 224, 0.14) 0%, rgba(184, 29, 56, 0) 60%)",
        }}
      />

      <FallingPetals />
      <RoseBorders />
      <LoveEnvelope />
    </main>
  );
}
