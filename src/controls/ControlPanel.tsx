import type { Viewpoint } from "../camera/viewpoints";

interface ControlPanelProps {
  viewpoints: Viewpoint[];
  activeViewpointId: string;
  onViewpointChange: (id: string) => void;
  playing: boolean;
  onPlayPause: () => void;
  onReload: () => void;
}

export function ControlPanel({
  viewpoints,
  activeViewpointId,
  onViewpointChange,
  playing,
  onPlayPause,
  onReload,
}: ControlPanelProps) {
  return (
    <div style={panelStyle}>
      <div style={sectionStyle}>
        <span style={labelStyle}>Camera</span>
        <div style={buttonGroupStyle}>
          {viewpoints.map((vp) => (
            <button
              key={vp.id}
              onClick={() => onViewpointChange(vp.id)}
              style={{
                ...buttonStyle,
                ...(vp.id === activeViewpointId ? activeButtonStyle : {}),
              }}
            >
              {vp.label}
            </button>
          ))}
        </div>
      </div>

      <div style={sectionStyle}>
        <span style={labelStyle}>Playback</span>
        <div style={buttonGroupStyle}>
          <button onClick={onPlayPause} style={buttonStyle}>
            {playing ? "Pause" : "Play"}
          </button>
          <button onClick={onReload} style={buttonStyle}>
            Reload
          </button>
        </div>
      </div>
    </div>
  );
}

const panelStyle: React.CSSProperties = {
  position: "absolute",
  bottom: 24,
  left: "50%",
  transform: "translateX(-50%)",
  display: "flex",
  gap: 24,
  background: "rgba(0, 0, 0, 0.75)",
  backdropFilter: "blur(8px)",
  borderRadius: 12,
  padding: "12px 20px",
  zIndex: 10,
};

const sectionStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 6,
};

const labelStyle: React.CSSProperties = {
  color: "#999",
  fontSize: 11,
  textTransform: "uppercase",
  letterSpacing: 1,
};

const buttonGroupStyle: React.CSSProperties = {
  display: "flex",
  gap: 6,
};

const buttonStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.1)",
  color: "#fff",
  border: "1px solid rgba(255, 255, 255, 0.2)",
  borderRadius: 6,
  padding: "6px 12px",
  cursor: "pointer",
  fontSize: 13,
  fontFamily: "inherit",
  transition: "background 0.15s",
};

const activeButtonStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.3)",
  borderColor: "rgba(255, 255, 255, 0.5)",
};
