import { useThree, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import type { Viewpoint } from "./viewpoints";

interface CameraControllerProps {
  viewpoint: Viewpoint;
}

const LERP_SPEED = 3;

export function CameraController({ viewpoint }: CameraControllerProps) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(...viewpoint.position));
  const targetLookAt = useRef(new THREE.Vector3(...viewpoint.lookAt));
  const currentLookAt = useRef(new THREE.Vector3(...viewpoint.lookAt));

  // Update targets when viewpoint changes
  targetPos.current.set(...viewpoint.position);
  targetLookAt.current.set(...viewpoint.lookAt);

  useFrame((_, delta) => {
    const t = 1 - Math.exp(-LERP_SPEED * delta);

    camera.position.lerp(targetPos.current, t);
    currentLookAt.current.lerp(targetLookAt.current, t);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}
