"use client";

import { useState } from "react";

type ControllerProps = {
  position?: [number, number, number];
  onSelect?: () => void;
};

export default function Controller({
  position = [1.2, 0.3, -0.55],
  onSelect,
}: ControllerProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <group
      position={position}
      scale={hovered ? 1.08 : 1}
      rotation={hovered ? [0, -0.2, 0] : [0, -0.35, 0]}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "default";
      }}
      onClick={onSelect}
    >
      {/* center */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.55, 0.12, 0.28]} />
        <meshStandardMaterial color="#1f1f1f" />
      </mesh>

      {/* left grip */}
      <mesh position={[-0.32, -0.03, 0]}>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial color="#1f1f1f" />
      </mesh>

      {/* right grip */}
      <mesh position={[0.32, -0.03, 0]}>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial color="#1f1f1f" />
      </mesh>

      {/* left analog */}
      <mesh position={[-0.12, 0.08, 0.02]}>
        <cylinderGeometry args={[0.04, 0.04, 0.03, 24]} />
        <meshStandardMaterial color="#3a3a3a" />
      </mesh>

      {/* right analog */}
      <mesh position={[0.1, 0.02, 0.02]}>
        <cylinderGeometry args={[0.04, 0.04, 0.03, 24]} />
        <meshStandardMaterial color="#3a3a3a" />
      </mesh>

      {/* d-pad horizontal */}
      <mesh position={[-0.23, 0.04, 0.03]}>
        <boxGeometry args={[0.1, 0.02, 0.02]} />
        <meshStandardMaterial color="#2d2d2d" />
      </mesh>

      {/* d-pad vertical */}
      <mesh position={[-0.23, 0.04, 0.03]}>
        <boxGeometry args={[0.02, 0.1, 0.02]} />
        <meshStandardMaterial color="#2d2d2d" />
      </mesh>

      {/* buttons */}
      <mesh position={[0.26, 0.08, 0.03]}>
        <sphereGeometry args={[0.025, 16, 16]} />
        <meshStandardMaterial color="#7c3aed" />
      </mesh>

      <mesh position={[0.31, 0.04, 0.03]}>
        <sphereGeometry args={[0.025, 16, 16]} />
        <meshStandardMaterial color="#22c55e" />
      </mesh>

      <mesh position={[0.26, 0, 0.03]}>
        <sphereGeometry args={[0.025, 16, 16]} />
        <meshStandardMaterial color="#eab308" />
      </mesh>

      <mesh position={[0.21, 0.04, 0.03]}>
        <sphereGeometry args={[0.025, 16, 16]} />
        <meshStandardMaterial color="#ef4444" />
      </mesh>
    </group>
  );
}
