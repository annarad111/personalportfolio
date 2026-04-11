"use client";
import { useState } from "react";

type LaptopProps = {
  position?: [number, number, number];
  onSelect?: () => void;
};

export default function Laptop({ position = [0, 0.16, -1.2], onSelect }: LaptopProps) {
  const [hovered, setHovered] = useState(false);
  console.log(onSelect);
  return (
    <group
      position={position}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "default";
      }}
      scale={hovered ? 1.05 : 1}
      onClick={onSelect}
    >
      {/* baza laptopului */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1, 0.06, 0.7]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

      {/* rama ecranului */}
      <mesh position={[0.1, 0.38, -0.3]} rotation={[-0.35, 0, 0]}>
        <boxGeometry args={[0.95, 0.65, 0.05]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

      {/* interior ecran */}
      <mesh position={[0.12, 0.38, -0.255]} rotation={[-0.35, 0, 0]}>
        <boxGeometry args={[0.82, 0.5, 0.01]} />
        <meshStandardMaterial color="#4b5563" />
      </mesh>
    </group>
  );
}
