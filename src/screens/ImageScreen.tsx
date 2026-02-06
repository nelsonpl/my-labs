import { useLoader } from "@react-three/fiber";
import * as THREE from "three";

interface ImageScreenProps {
  url: string;
  width: number;
  height: number;
}

export function ImageScreen({ url, width, height }: ImageScreenProps) {
  const texture = useLoader(THREE.TextureLoader, url);
  texture.colorSpace = THREE.SRGBColorSpace;

  return (
    <mesh>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}
