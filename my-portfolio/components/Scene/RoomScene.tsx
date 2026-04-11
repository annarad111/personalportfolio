"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useMemo, useState } from "react";
import { OrbitControls } from "@react-three/drei";
import Laptop from "./Laptop";
import Desk from "./Desk";
import styles from "./roomscene.module.scss";
import CameraController from "./CameraController";
import Controller from "./Controller";
import Easel from "./Easel";
import Panel from "./Panel";
import Lamp from "./Lamp";
import FloatingParticles from "./FloatingParticles";
import Cat from "./Cat";
import Pomeranian from "./Pomeranian";

type FocusTarget = "none" | "laptop" | "easel" | "controller";
type PanelKey = "projects" | "art" | "games" | null;

type PanelData = {
  title: string;
  subtitle: string;
  list: string[];
  focus: Exclude<FocusTarget, "none">;
};

export default function RoomScene() {
  const [activePanel, setActivePanel] = useState<PanelKey>(null);
  const [activeFocus, setActiveFocus] = useState<FocusTarget>("none");

  const panelContent: Record<Exclude<PanelKey, null>, PanelData> = useMemo(
    () => ({
      projects: {
        title: "Projects",
        subtitle: "Some of the things I’ve built with React and creativity.",
        list: ["Project one", "Project two", "Project three"],
        focus: "laptop",
      },
      art: {
        title: "Art & Paintings",
        subtitle: "A small collection of my paintings and creative work.",
        list: [
          "Original paintings",
          "Handmade creative pieces",
          "Personal art experiments",
        ],
        focus: "easel",
      },
      games: {
        title: "Games & Inspirations",
        subtitle: "Games, worlds and interactive experiences that inspire me.",
        list: [
          "Visual storytelling",
          "Stylized worlds",
          "Playful interaction design",
        ],
        focus: "controller",
      },
    }),
    [],
  );

  const currentPanel = activePanel ? panelContent[activePanel] : null;

  const openPanel = (panel: Exclude<PanelKey, null>) => {
    setActivePanel(panel);
    setActiveFocus(panelContent[panel].focus);
  };

  const closePanel = () => {
    setActivePanel(null);
    setActiveFocus("none");
  };

  return (
    <div className={styles.container}>
      <Panel
        isOpen={!!currentPanel}
        title={currentPanel?.title ?? ""}
        subtitle={currentPanel?.subtitle ?? ""}
        list={currentPanel?.list ?? []}
        onClose={closePanel}
      />

      <Canvas camera={{ position: [4, 2, 6], fov: 40 }}>
        <CameraController activeFocus={activeFocus} />
        <OrbitControls
          target={[0, 0.4, 0]}
          enablePan={false}
          minDistance={3}
          maxDistance={9}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2.05}
          enabled={activeFocus === "none"}
        />

        <ambientLight intensity={0.95} color="#dacfac" />
        <pointLight position={[0, 5, 2]} intensity={1} />
        <pointLight
          position={[-0.7, 1.1, 0.4]}
          intensity={1.5}
          color="#ffcc88"
          distance={4}
        />
        <pointLight position={[-1.5, 2, 0]} intensity={1.2} />
        <pointLight position={[0.8, 1, 0.6]} intensity={0.5} color="#fff4e6" />
        <FloatingParticles />

        <Laptop onSelect={() => openPanel("projects")} />
        <Easel onSelect={() => openPanel("art")} />
        <Controller onSelect={() => openPanel("games")} />
        <Desk />
        <Lamp />
        <Cat />
        <Pomeranian />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
          <planeGeometry args={[10, 10]} />
          <meshStandardMaterial color="#796a42" />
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
