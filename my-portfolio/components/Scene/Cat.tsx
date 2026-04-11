"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type CatProps = {
  position?: [number, number, number];
};

export default function Cat({ position = [-3, -1, 0.65] }: CatProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = position[1] + Math.sin(t * 2) * 0.01;
  });
  return (
    <group
      ref={groupRef}
      position={position}
      rotation={[0, -0.6, 0]}
      scale={[0.9, 0.9, 0.9]}
    >
      {/* body */}
      <mesh position={[0, 0.16, 0]}>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

      {/* head */}
      <mesh position={[0.16, 0.28, 0]}>
        <sphereGeometry args={[0.12, 24, 24]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

      {/* left ear */}
      <mesh position={[0.11, 0.4, 0.06]} rotation={[0, 0, 0.2]}>
        <coneGeometry args={[0.04, 0.1, 4]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

      {/* right ear */}
      <mesh position={[0.11, 0.4, -0.06]} rotation={[0, 0, 0.2]}>
        <coneGeometry args={[0.04, 0.1, 4]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

      {/* tail */}
      <mesh position={[-0.18, 0.28, 0]} rotation={[0, 0, 1]}>
        <cylinderGeometry args={[0.02, 0.02, 0.28, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

      {/* eyes */}
      <mesh position={[0.26, 0.3, 0.04]}>
        <sphereGeometry args={[0.018, 12, 12]} />
        <meshStandardMaterial
          color="#ffd84d"
          emissive="#ffd84d"
          emissiveIntensity={0.5}
        />
      </mesh>

      <mesh position={[0.26, 0.3, -0.04]}>
        <sphereGeometry args={[0.018, 12, 12]} />
        <meshStandardMaterial
          color="#ffd84d"
          emissive="#ffd84d"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* paws */}
      <mesh position={[0.08, 0.02, 0.08]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

      <mesh position={[0.08, 0.02, -0.08]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

      <mesh position={[-0.08, 0.02, 0.08]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

      <mesh position={[-0.08, 0.02, -0.08]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
    </group>
  );
}
