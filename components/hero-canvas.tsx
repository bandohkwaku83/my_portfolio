"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";

function Orb() {
  const ref = useRef<Mesh>(null);
  const t = useRef(0);

  useFrame((_, delta) => {
    if (!ref.current) return;
    t.current += delta;
    ref.current.rotation.y = t.current * 0.25;
    ref.current.rotation.x = t.current * 0.1;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.8} floatIntensity={0.8}>
      <Sphere ref={ref} args={[1.2, 32, 32]} scale={1.1}>
        <MeshDistortMaterial
          color="#C5D6EF"
          attach="material"
          distort={0.35}
          speed={1.8}
          roughness={0.08}
          metalness={0.4}
          opacity={0.8}
          transparent
        />
      </Sphere>
    </Float>
  );
}

export function HeroCanvas() {
  return (
    <div className="pointer-events-none absolute inset-0 opacity-90">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4], fov: 52 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 3, 3]} intensity={1.4} />
        <Orb />
      </Canvas>
    </div>
  );
}
