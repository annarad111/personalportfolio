'use client';

type DeskProps = {
  position?: [number, number, number];
};

export default function Desk({
  position = [0, 0, -1],
}: DeskProps) {
  return (
    <group position={position}>
      {/* blat */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3, 0.2, 2]} />
        <meshStandardMaterial color="#8b5a2b" />
      </mesh>

      {/* picioare */}
      <mesh position={[1.4, -0.6, 0.8]}>
        <boxGeometry args={[0.12, 1, 0.12]} />
        <meshStandardMaterial color="#5c3a1e" />
      </mesh>

      <mesh position={[-1.4, -0.6, 0.8]}>
        <boxGeometry args={[0.12, 1, 0.12]} />
        <meshStandardMaterial color="#5c3a1e" />
      </mesh>

      <mesh position={[-1.4, -0.6, -0.8]}>
        <boxGeometry args={[0.12, 1, 0.12]} />
        <meshStandardMaterial color="#5c3a1e" />
      </mesh>

      <mesh position={[1.4, -0.6, -0.8]}>
        <boxGeometry args={[0.12, 1, 0.12]} />
        <meshStandardMaterial color="#5c3a1e" />
      </mesh>
    </group>
  );
}