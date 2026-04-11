"use client";

import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

type CameraControllerProps = {
  activeFocus: "none" | "laptop" | "easel";
};

export default function CameraControllerProps({
  activeFocus,
}: CameraControllerProps) {
  const { camera } = useThree();

  const defaultPosition = new THREE.Vector3(4, 2, 6);
  const laptopPosition = new THREE.Vector3(2, 1.4, 3);
  const easelPosition = new THREE.Vector3(-1.8, 1.5, 3.2);

  const defaultLookAt = new THREE.Vector3(0, 0, 0);
  const laptopLookAt = new THREE.Vector3(0, 0.2, -0.2);
  const easelLookAt = new THREE.Vector3(-1.5, 0.5, -0.7);

  useFrame(() => {
    let targetPosition = defaultPosition;
    let targetLookAt = defaultLookAt;

    if (activeFocus === "laptop") {
      targetPosition = laptopPosition;
      targetLookAt = laptopLookAt;
    }

    if (activeFocus === "easel") {
      targetPosition = easelPosition;
      targetLookAt = easelLookAt;
    }

    camera.position.lerp(targetPosition, 0.05);
    camera.lookAt(targetLookAt);
  });

  return null;
}
