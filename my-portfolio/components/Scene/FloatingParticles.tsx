"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function FloatingParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const particlesCount = 140;
    const positionsArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount; i++) {
      positionsArray[i * 3] = (Math.random() - 0.5) * 8; // x
      positionsArray[i * 3 + 1] = Math.random() * 4; // y
      positionsArray[i * 3 + 2] = (Math.random() - 0.5) * 8; // z
    }

    return positionsArray;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.03;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        opacity={0.6}
        color="#f8e7c7"
        transparent
        sizeAttenuation
      />
    </points>
  );
}
