import { ScreenSlot } from "./ScreenSlot";
import type { ScreenData } from "../types/campaign";

// Store dimensions (meters, realistic fast-food scale)
const STORE_WIDTH = 12;
const STORE_DEPTH = 10;
const STORE_HEIGHT = 3.5;
const WALL_THICKNESS = 0.15;
const COUNTER_HEIGHT = 1.1;
const COUNTER_DEPTH = 0.7;

// Screen positions: above the counter on the back wall
// 55" TV ≈ 1.22m x 0.69m
const SCREEN_WIDTH = 1.22;
const SCREEN_HEIGHT = 0.69;
const SCREEN_Y = 2.4; // center height above floor
const SCREEN_Z = -(STORE_DEPTH / 2) + WALL_THICKNESS + 0.02; // just in front of back wall

const SCREEN_SLOTS = [
  { slotId: "screen-1", position: [-2, SCREEN_Y, SCREEN_Z] as const },
  { slotId: "screen-2", position: [0, SCREEN_Y, SCREEN_Z] as const },
  { slotId: "screen-3", position: [2, SCREEN_Y, SCREEN_Z] as const },
];

interface StoreTemplateProps {
  screens: ScreenData[];
  playing: boolean;
}

export function StoreTemplate({ screens, playing }: StoreTemplateProps) {
  const screenMap = new Map(screens.map((s) => [s.id, s]));

  return (
    <group>
      {/* Floor */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[STORE_WIDTH, STORE_DEPTH]} />
        <meshStandardMaterial color="#c4a882" />
      </mesh>

      {/* Ceiling */}
      <mesh
        rotation-x={Math.PI / 2}
        position={[0, STORE_HEIGHT, 0]}
        receiveShadow
      >
        <planeGeometry args={[STORE_WIDTH, STORE_DEPTH]} />
        <meshStandardMaterial color="#f5f0e8" />
      </mesh>

      {/* Back wall (behind counter, where screens are) */}
      <mesh position={[0, STORE_HEIGHT / 2, -STORE_DEPTH / 2]}>
        <boxGeometry
          args={[STORE_WIDTH, STORE_HEIGHT, WALL_THICKNESS]}
        />
        <meshStandardMaterial color="#8b1a1a" />
      </mesh>

      {/* Left wall */}
      <mesh position={[-STORE_WIDTH / 2, STORE_HEIGHT / 2, 0]}>
        <boxGeometry
          args={[WALL_THICKNESS, STORE_HEIGHT, STORE_DEPTH]}
        />
        <meshStandardMaterial color="#d4c5a9" />
      </mesh>

      {/* Right wall */}
      <mesh position={[STORE_WIDTH / 2, STORE_HEIGHT / 2, 0]}>
        <boxGeometry
          args={[WALL_THICKNESS, STORE_HEIGHT, STORE_DEPTH]}
        />
        <meshStandardMaterial color="#d4c5a9" />
      </mesh>

      {/* Counter */}
      <mesh position={[0, COUNTER_HEIGHT / 2, -STORE_DEPTH / 2 + 1.5]}>
        <boxGeometry
          args={[STORE_WIDTH * 0.7, COUNTER_HEIGHT, COUNTER_DEPTH]}
        />
        <meshStandardMaterial color="#5c3a21" />
      </mesh>

      {/* Counter top surface */}
      <mesh position={[0, COUNTER_HEIGHT, -STORE_DEPTH / 2 + 1.5]}>
        <boxGeometry
          args={[STORE_WIDTH * 0.7 + 0.1, 0.04, COUNTER_DEPTH + 0.1]}
        />
        <meshStandardMaterial color="#8b7355" />
      </mesh>

      {/* Menu board backing (dark strip behind screens) */}
      <mesh position={[0, SCREEN_Y, SCREEN_Z - 0.01]}>
        <boxGeometry args={[7, 1.2, 0.05]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Screen slots */}
      {SCREEN_SLOTS.map((slot) => {
        const screenData = screenMap.get(slot.slotId);
        return (
          <ScreenSlot
            key={slot.slotId}
            position={slot.position}
            width={SCREEN_WIDTH}
            height={SCREEN_HEIGHT}
            screenData={screenData ?? null}
            playing={playing}
          />
        );
      })}

      {/* Simple ambient details: ceiling lights */}
      {[-3, 0, 3].map((x) => (
        <group key={x}>
          <mesh position={[x, STORE_HEIGHT - 0.05, 0]}>
            <boxGeometry args={[0.6, 0.05, 0.3]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#ffffff"
              emissiveIntensity={0.3}
            />
          </mesh>
          <pointLight
            position={[x, STORE_HEIGHT - 0.1, 0]}
            intensity={0.8}
            distance={6}
            color="#fff5e6"
          />
        </group>
      ))}
    </group>
  );
}
