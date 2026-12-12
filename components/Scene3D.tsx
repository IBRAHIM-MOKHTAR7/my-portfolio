"use client";

import dynamic from "next/dynamic";

const HeroCanvas = dynamic(() => import("./three/HeroCanvas"), {
  ssr: false,
  loading: () => null,
});

export default function Scene3D() {
  return (
    <div className="relative h-full w-full">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 55% 45%, var(--accent-glow) 0%, transparent 55%)",
        }}
      />
      <HeroCanvas />
    </div>
  );
}
