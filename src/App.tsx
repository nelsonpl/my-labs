import { Suspense, useCallback, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useParams } from "react-router-dom";
import { useCampaign } from "./hooks/useCampaign";
import { StoreTemplate } from "./store/StoreTemplate";
import { CameraController } from "./camera/CameraController";
import { VIEWPOINTS } from "./camera/viewpoints";
import { ControlPanel } from "./controls/ControlPanel";

function PreviewScene() {
  const { campaignId = "demo" } = useParams<{ campaignId: string }>();
  const { campaign, loading, error } = useCampaign(campaignId);
  const [activeViewpointId, setActiveViewpointId] = useState(VIEWPOINTS[0].id);
  const [playing, setPlaying] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  const activeViewpoint =
    VIEWPOINTS.find((v) => v.id === activeViewpointId) ?? VIEWPOINTS[0];

  const handleReload = useCallback(() => {
    setReloadKey((k) => k + 1);
  }, []);

  const handlePlayPause = useCallback(() => {
    setPlaying((p) => !p);
  }, []);

  if (loading) {
    return <LoadingOverlay message="Carregando campanha..." />;
  }

  if (error) {
    return <LoadingOverlay message={`Erro: ${error}`} />;
  }

  if (!campaign) {
    return <LoadingOverlay message="Nenhuma campanha encontrada" />;
  }

  return (
    <div style={{ width: "100vw", height: "100vh", background: "#000" }}>
      <Canvas
        key={reloadKey}
        camera={{
          fov: 60,
          near: 0.1,
          far: 100,
          position: activeViewpoint.position,
        }}
        gl={{ antialias: true, toneMapping: 0 }}
      >
        <ambientLight intensity={0.4} />
        <CameraController viewpoint={activeViewpoint} />
        <Suspense fallback={null}>
          <StoreTemplate screens={campaign.screens} playing={playing} />
        </Suspense>
      </Canvas>

      <ControlPanel
        viewpoints={VIEWPOINTS}
        activeViewpointId={activeViewpointId}
        onViewpointChange={setActiveViewpointId}
        playing={playing}
        onPlayPause={handlePlayPause}
        onReload={handleReload}
      />
    </div>
  );
}

function LoadingOverlay({ message }: { message: string }) {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#111",
        color: "#ccc",
        fontFamily: "sans-serif",
        fontSize: 18,
      }}
    >
      {message}
    </div>
  );
}

export default PreviewScene;
