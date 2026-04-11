"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

type CameraControllerProps = {
  activeFocus: "none" | "laptop" | "easel" | "controller";
};

export default function CameraController({
  activeFocus,
}: CameraControllerProps) {
  const { camera } = useThree();
  const currentLookAt = useRef(new THREE.Vector3(0, 0.2, 0));

  const laptopPosition = new THREE.Vector3(2.1, 1.35, 3.1);
  const easelPosition = new THREE.Vector3(-2.2, 1.5, 3.6);
  const controllerPosition = new THREE.Vector3(2.8, 1.2, 3.1);

  const laptopLookAt = new THREE.Vector3(0.1, 0.2, -0.2);
  const easelLookAt = new THREE.Vector3(-1.5, 0.5, -0.7);
  const controllerLookAt = new THREE.Vector3(1.6, 0.2, -0.55);

  useFrame(() => {
    if (activeFocus === "none") return;

    let targetPosition = laptopPosition;
    let targetLookAt = laptopLookAt;

    if (activeFocus === "easel") {
      targetPosition = easelPosition;
      targetLookAt = easelLookAt;
    }

    if (activeFocus === "controller") {
      targetPosition = controllerPosition;
      targetLookAt = controllerLookAt;
    }

    camera.position.lerp(targetPosition, 0.05);
    currentLookAt.current.lerp(targetLookAt, 0.05);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}