"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type PomeranianProps = {
  position?: [number, number, number];
};

export default function Pomeranian({
  position = [3, -1, 0.6],
}: PomeranianProps) {
  const groupRef = useRef<THREE.Group>(null);
useFrame((state) => {
  if (!groupRef.current) return;
  const t = state.clock.elapsedTime;
  groupRef.current.position.y = position[1] + Math.sin(t * 2.4) * 0.008;
});
  return (
    <group ref={groupRef} position={position} scale={[0.8, 0.8, 0.8]}>
      {/* body */}
      <mesh position={[0, 0.15, 0]}>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* head */}
      <mesh position={[0.2, 0.25, 0]}>
        <sphereGeometry args={[0.14, 24, 24]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* ears */}
      <mesh position={[0.25, 0.4, 0.08]}>
        <coneGeometry args={[0.05, 0.12, 6]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      <mesh position={[0.25, 0.4, -0.08]}>
        <coneGeometry args={[0.05, 0.12, 6]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* eyes */}
      <mesh position={[0.32, 0.28, 0.05]}>
        <sphereGeometry args={[0.015, 12, 12]} />
        <meshStandardMaterial color="black" />
      </mesh>

      <mesh position={[0.32, 0.28, -0.05]}>
        <sphereGeometry args={[0.015, 12, 12]} />
        <meshStandardMaterial color="black" />
      </mesh>

      {/* nose */}
      <mesh position={[0.36, 0.23, 0]}>
        <sphereGeometry args={[0.012, 12, 12]} />
        <meshStandardMaterial color="#333" />
      </mesh>

      {/* fluffy tail */}
      <mesh position={[-0.2, 0.28, 0]} rotation={[0, 0, 1]}>
        <sphereGeometry args={[0.12, 20, 20]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* paws */}
      <mesh position={[0.08, 0.02, 0.08]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      <mesh position={[0.08, 0.02, -0.08]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      <mesh position={[-0.05, 0.02, 0.08]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      <mesh position={[-0.05, 0.02, -0.08]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}
