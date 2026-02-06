import { VideoScreen } from "../screens/VideoScreen";
import { ImageScreen } from "../screens/ImageScreen";
import type { ScreenData } from "../types/campaign";

interface ScreenSlotProps {
  position: readonly [number, number, number];
  width: number;
  height: number;
  screenData: ScreenData | null;
  playing: boolean;
}

export function ScreenSlot({
  position,
  width,
  height,
  screenData,
  playing,
}: ScreenSlotProps) {
  return (
    <group position={[position[0], position[1], position[2]]}>
      {/* TV bezel / frame */}
      <mesh position={[0, 0, -0.02]}>
        <boxGeometry args={[width + 0.06, height + 0.06, 0.04]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

      {/* Screen surface */}
      {screenData == null ? (
        // Empty slot — dark placeholder
        <mesh>
          <planeGeometry args={[width, height]} />
          <meshStandardMaterial color="#222222" />
        </mesh>
      ) : screenData.type === "video" ? (
        <VideoScreen
          url={screenData.url}
          width={width}
          height={height}
          playing={playing}
        />
      ) : (
        <ImageScreen
          url={screenData.url}
          width={width}
          height={height}
        />
      )}
    </group>
  );
}
