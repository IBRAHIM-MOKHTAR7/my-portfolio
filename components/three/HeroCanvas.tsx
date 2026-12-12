"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useReducedMotion } from "motion/react";
import type { Group, Mesh } from "three";

const ACCENT_COLOR = "#34d399";
const ACCENT_DARK = "#10b981";

function Sculpture({ reduceMotion }: { reduceMotion: boolean }) {
  const tiltRef = useRef<Group>(null);

  const spinRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (spinRef.current && !reduceMotion) {
      spinRef.current.rotation.y += delta * 0.25;
      spinRef.current.rotation.x += delta * 0.08;
    }

    if (tiltRef.current) {
      const targetRotX = -state.pointer.y * 0.2;
      const targetRotY = state.pointer.x * 0.3;
      tiltRef.current.rotation.x +=
        (targetRotX - tiltRef.current.rotation.x) * 0.04;
      tiltRef.current.rotation.y +=
        (targetRotY - tiltRef.current.rotation.y) * 0.04;
    }
  });

  return (
    <group ref={tiltRef}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.6}>
        <mesh ref={spinRef}>
          <icosahedronGeometry args={[1.2, 0]} />
          <meshStandardMaterial
            color={ACCENT_COLOR}
            metalness={0.45}
            roughness={0.2}
          />
        </mesh>

        <mesh scale={1.45}>
          <icosahedronGeometry args={[1.2, 1]} />
          <meshBasicMaterial
            color={ACCENT_COLOR}
            wireframe
            transparent
            opacity={0.15}
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroCanvas() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <Canvas
      camera={{ position: [0, 0, 4.2], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 2, 4]} intensity={2.5} />
      <directionalLight
        position={[-3, -1, 2]}
        intensity={1}
        color={ACCENT_DARK}
      />
      <Sculpture reduceMotion={reduceMotion} />
    </Canvas>
  );
}
