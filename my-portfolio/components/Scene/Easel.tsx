"use client";

import { useTexture } from "@react-three/drei";
import { useState } from "react";

type EaselProps = {
  position?: [number, number, number];
  onSelect?: () => void;
};

export default function Easel({
  position = [-3, -0.05, -0.9],
  onSelect,
}: EaselProps) {
  const paintingTexture = useTexture("/images/painting.jpg");
  const [hovered, setHovered] = useState(false);

  return (
    <group
      position={position}
      scale={hovered ? 1.3 : 1.25}
      rotation={[0, 0.7, 0]}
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
      {/* left front leg */}
      <mesh position={[-0.42, -0.15, 0]} rotation={[0, 0, -0.13]}>
        <boxGeometry args={[0.08, 2.8, 0.05]} />
        <meshStandardMaterial color="#d8b679" />
      </mesh>

      {/* right front leg */}
      <mesh position={[0.42, -0.15, 0]} rotation={[0, 0, 0.14]}>
        <boxGeometry args={[0.08, 2.8, 0.05]} />
        <meshStandardMaterial color="#d8b679" />
      </mesh>

      {/* center back leg / mast */}
      <mesh position={[0.1, 0, -0.24]} rotation={[0, 1, 0.1]}>
        <boxGeometry args={[0.08, 3.1, 0.05]} />
        <meshStandardMaterial color="#d8b679" />
      </mesh>

      {/* lower horizontal support */}
      <mesh position={[0, -0.95, -0.02]}>
        <boxGeometry args={[1, 0.08, 0.08]} />
        <meshStandardMaterial color="#d8b679" />
      </mesh>

      {/* middle canvas shelf */}
      <mesh position={[0, -0.1, 0.12]}>
        <boxGeometry args={[1.05, 0.05, 0.08]} />
        <meshStandardMaterial color="#deb97b" />
      </mesh>

      {/* middle shelf block */}
      <mesh position={[0, -0.18, 0.02]}>
        <boxGeometry args={[0.28, 0.12, 0.12]} />
        <meshStandardMaterial color="#d2ae71" />
      </mesh>

      {/* top holder */}
      <mesh position={[0, 0.95, 0.04]}>
        <boxGeometry args={[0.42, 0.12, 0.12]} />
        <meshStandardMaterial color="#deb97b" />
      </mesh>

      {/* painting board / back */}
      <mesh position={[0, 0.4, 0.09]} rotation={[-0.04, 0, 0]}>
        <boxGeometry args={[0.78, 1.05, 0.03]} />
        <meshStandardMaterial color="#f4efe7" />
      </mesh>

      {/* painting image */}
      <mesh position={[0, 0.4, 0.11]} rotation={[-0.04, 0, 0]}>
        <planeGeometry args={[0.72, 0.98]} />
        <meshStandardMaterial map={paintingTexture} />
      </mesh>
    </group>
  );
}
