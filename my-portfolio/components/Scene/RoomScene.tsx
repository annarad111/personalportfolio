"use client";

import { Canvas } from "@react-three/fiber";

export default function RoomScene() {
  return (
    <Canvas camera={{ position: [4, 2, 6], fov: 40 }}>
      <ambientLight intensity={0.6} color="#ffd1a3" />
      <pointLight position={[0, 5, 2]} intensity={1} />
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry />
        <meshStandardMaterial
          color="yellow"
          transparent
          roughness={0.1}
          metalness={0.1}
        />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3, 0.2, 2]} />
        <meshStandardMaterial color="#8b5a2b" />
      </mesh>
      <mesh position={[1.5, -0.5, 0.8]}>
        <boxGeometry args={[0.1, 1, 0.1]} />
        <meshStandardMaterial color="#5c3a1e" />
      </mesh>
      <mesh position={[-1.5, -0.5, 0.8]}>
        <boxGeometry args={[0.1, 1, 0.1]} />
        <meshStandardMaterial color="#5c3a1e" />
      </mesh>
      <mesh position={[-1.5, -0.5, -0.8]}>
        <boxGeometry args={[0.1, 1, 0.1]} />
        <meshStandardMaterial color="#5c3a1e" />
      </mesh>
      <mesh position={[1.5, -0.5, -0.8]}>
        <boxGeometry args={[0.1, 1, 0.1]} />
        <meshStandardMaterial color="#5c3a1e" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0, 1.5, -3]}>
        <planeGeometry args={[10, 5]} />
        <meshStandardMaterial color="#f5f5f5" />
      </mesh>
      <mesh position={[-5, 1.5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="red" />
      </mesh>
    </Canvas>
  );
}
