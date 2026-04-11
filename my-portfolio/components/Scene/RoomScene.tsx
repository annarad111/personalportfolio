"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useState } from "react";
import Laptop from "./Laptop";
import Desk from "./Desk";
import styles from "./roomscene.module.scss";
import CameraController from "./CameraController";
import Easel from "./Easel";

export default function RoomScene() {
  const [isLaptopOpen, setIsLaptopOpen] = useState(false);
  const [isArtOpen, setIsArtOpen] = useState(false);
  const [activeFocus, setActiveFocus] = useState<"none" | "laptop" | "easel">("none");

  return (
    <div className={styles.container}>
      {isLaptopOpen && (
        <div className={styles.overlay}>
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <h2>Projects</h2>
              <button
                className={styles.closeButton}
                onClick={() => {setIsLaptopOpen(false), setActiveFocus("none")}}
              >
                ×
              </button>
            </div>

            <div className={styles.panelContent}>
              <p>Some of the things I’ve built with React and creativity.</p>

              <ul>
                <li>Project one</li>
                <li>Project two</li>
                <li>Project three</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {isArtOpen && (
        <div className={styles.overlay}>
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <h2>Art & Paintings</h2>
              <button
                className={styles.closeButton}
                onClick={() => {setIsArtOpen(false), setActiveFocus("none")}}
              >
                ×
              </button>
            </div>

            <div className={styles.panelContent}>
              <p>A small collection of my paintings and creative work.</p>

              <ul>
                <li>Original paintings</li>
                <li>Handmade creative pieces</li>
                <li>Personal art experiments</li>
              </ul>
            </div>
          </div>
        </div>
      )}
      <Canvas camera={{ position: [4, 2, 6], fov: 40 }}>
        <CameraController activeFocus={activeFocus} />
        <ambientLight intensity={0.95} color="#dacfac" />
        <pointLight position={[0, 5, 2]} intensity={1} />
        <Laptop
          onSelect={() => {
            (setIsLaptopOpen(true), setIsArtOpen(false), setActiveFocus("laptop"));
          }}
        />
        <Desk />
        <pointLight position={[-1.5, 2, 0]} intensity={1.2} />
        <Easel
          onSelect={() => {
            (setIsLaptopOpen(false), setIsArtOpen(true), setActiveFocus("easel"));
          }}
        />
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
          <meshStandardMaterial color="#f5f5f5" />
        </mesh>
      </Canvas>
    </div>
  );
}
