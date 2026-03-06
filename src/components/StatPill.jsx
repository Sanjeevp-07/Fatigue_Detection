export default function StatPill({ label, value, color, unit = "" }) {
  return (
    <div
      style={{
        background: "#050d1e",
        border: `1px solid ${color}33`,
        borderRadius: 8,
        padding: "8px 16px",
        minWidth: 100,
        textAlign: "center",
      }}
    >
      <div
        style={{
          color: "#4a6480",
          fontSize: 9,
          letterSpacing: 2,
          fontFamily: "'Space Mono', monospace",
          marginBottom: 4,
        }}
      >
        {label}
      </div>
      <div
        style={{
          color,
          fontSize: 20,
          fontFamily: "'Space Mono', monospace",
          fontWeight: 700,
          textShadow: `0 0 12px ${color}`,
        }}
      >
        {value}
        <span style={{ fontSize: 11, marginLeft: 2 }}>{unit}</span>
      </div>
    </div>
  );
}
