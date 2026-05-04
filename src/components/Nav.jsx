import { Link, useLocation } from "react-router-dom";
import { COLORS } from "../constants/theme";

const links = [
  { label: "HOME", path: "/" },
  { label: "LIVE EEG", path: "/live" },
  { label: "DATA COLLECT", path: "/collect" },
  { label: "ANALYZE", path: "/analyze" },
];

export default function Nav() {
  const { pathname } = useLocation();

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        gap: 0,
        padding: "0 60px",
        height: 70,
        background: "rgba(4, 8, 15, 0.7)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
        borderBottom: `1px solid ${COLORS.border}`,
        position: "sticky",
        top: 0,
        zIndex: 100,
        backdropFilter: "blur(12px)",
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginRight: 40,
          textDecoration: "none",
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            border: `2px solid ${COLORS.accent}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 0 20px ${COLORS.accent}, 0 0 40px ${COLORS.accent}55`,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M2 12 Q5 6 8 12 Q11 18 14 12 Q17 6 20 12 Q22 15 24 12"
              stroke={COLORS.accent}
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </div>
        <span
          style={{
            color: COLORS.accent,
            fontFamily: "'Space Mono', monospace",
            fontSize: 14,
            textTransform: "uppercase",
            letterSpacing: 3,
            fontWeight: 700,
          }}
        >
          NEUROSCAN
        </span>
      </div>

      {/* Nav Links */}
      {links.map((l) => (
        <Link
          key={l.path}
          to={l.path}
          onMouseEnter={(e) => (e.target.style.color = COLORS.accent)}
          onMouseLeave={(e) =>
            (e.target.style.color =
              pathname === l.path ? COLORS.accent : COLORS.muted)
          }
          style={{
            background: "none",
            border: "none",
            borderBottom:
              pathname === l.path
                ? `2px solid ${COLORS.accent}`
                : "2px solid transparent",
            color: pathname === l.path ? COLORS.accent : COLORS.muted,
            fontFamily: "'Space Mono', monospace",
            fontSize: 12,
            letterSpacing: 2,
            cursor: "pointer",
            padding: "0 20px",
            height: 60,
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
            transition: "all 0.3s ease",
          }}
        >
          {l.label}
        </Link>
      ))}

      {/* Status Indicator */}
      <div
        style={{
          marginLeft: "auto",
          display: "flex",
          gap: 8,
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: COLORS.accent3,
            boxShadow: `0 0 10px ${COLORS.accent3}, 0 0 20px ${COLORS.accent3}`,
            animation: "pulse 2s infinite",
          }}
        />
        <span
          style={{
            color: COLORS.accent3,
            fontFamily: "'Space Mono', monospace",
            fontSize: 9,
            letterSpacing: 2,
          }}
        >
          SYSTEM ONLINE
        </span>
      </div>
    </nav>
  );
}