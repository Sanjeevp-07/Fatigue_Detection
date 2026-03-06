import { useEffect, useRef } from "react";
import { BUFFER_SIZE } from "../constants/theme";

export default function EEGChart({ data, color, label, height = 120 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || data.length < 2) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;

    ctx.clearRect(0, 0, W, H);

    // Grid lines
    ctx.strokeStyle = "#0e2040";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = (H / 4) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    for (let i = 0; i <= 10; i++) {
      const x = (W / 10) * i;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }

    // Signal line
    const vals = data.slice(-BUFFER_SIZE);
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const range = max - min || 1;

    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.shadowColor = color;
    ctx.shadowBlur = 6;

    vals.forEach((v, i) => {
      const x = (i / (BUFFER_SIZE - 1)) * W;
      const y = H - ((v - min) / range) * (H - 16) - 8;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.stroke();
  }, [data, color]);

  return (
    <div style={{ position: "relative" }}>
      <div
        style={{
          position: "absolute",
          top: 6,
          left: 10,
          color,
          fontSize: 11,
          fontFamily: "'Space Mono', monospace",
          letterSpacing: 2,
          zIndex: 1,
          textShadow: `0 0 8px ${color}`,
        }}
      >
        {label}
      </div>
      <canvas
        ref={canvasRef}
        width={900}
        height={height}
        style={{
          width: "100%",
          height,
          display: "block",
          borderRadius: 4,
        }}
      />
    </div>
  );
}
