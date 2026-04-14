import { COLORS } from "../constants/theme";

export default function BrainAvatar({ recording, sessionType }) {
  const color =
    sessionType === "post" ? COLORS.warn : COLORS.accent;

  return (
    <div
      style={{
        width: 180,
        height: 180,
        borderRadius: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto",
        position: "relative",

        background: "rgba(255,255,255,0.04)",
        backdropFilter: "blur(20px)",
        border: `1px solid ${COLORS.border}`,

        boxShadow: recording
          ? `0 0 40px ${color}55`
          : `0 0 20px rgba(255,255,255,0.08)`,
      }}
    >
      {/* Glow */}
     <div
  style={{
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: "50%",
    background: `radial-gradient(circle, ${color}55, transparent 70%)`,
    filter: "blur(50px)",
    opacity: recording ? 0.5 : 0.2,
  }}
/>

      {/* Brain Icon */}
      {/* Brain Image */}
<div
  style={{
    fontSize: 70,
    zIndex: 1,
    transform: recording ? "scale(1.1)" : "scale(1)",
    transition: "all 0.4s ease",
    animation: recording ? "pulse 1.5s infinite" : "none",
    filter: recording
      ? `drop-shadow(0 0 25px ${color})`
      : "grayscale(0.4) opacity(0.7)",
  }}
>
  🧠
</div>
      {/* Status */}
      <div
        style={{
          position: "absolute",
          bottom: 10,
          fontSize: 10,
          letterSpacing: 2,
          color: COLORS.muted,
        }}
      >
        {recording ? "SCANNING" : "IDLE"}
      </div>
    </div>
  );
}