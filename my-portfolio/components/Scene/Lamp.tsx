"use client";

type LampProps = {
  position?: [number, number, number];
};

export default function Lamp({
  position = [-0.9, 0.22, -0.35],
}: LampProps) {
  return (
    <group position={position} rotation={[0, 0.4, 0]}>
      {/* base */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.12, 0.14, 0.04, 24]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>

      {/* stand */}
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.4, 20]} />
        <meshStandardMaterial color="#3a3a3a" />
      </mesh>

      {/* top joint */}
      <mesh position={[0, 0.45, 0]}>
        <sphereGeometry args={[0.05, 20, 20]} />
        <meshStandardMaterial color="#3a3a3a" />
      </mesh>

      {/* lampshade */}
      <mesh position={[0.12, 0.55, 0]} rotation={[0, 0, 0.7]}>
        <coneGeometry args={[0.14, 0.24, 24]} />
        <meshStandardMaterial color="#d8c3a5" />
      </mesh>

      {/* bulb */}
      <mesh position={[0.18, 0.5, 0]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial emissive="#ffcc88" emissiveIntensity={1.5} color="#fff4cc" />
      </mesh>
    </group>
  );
}