import { useNavigate } from "react-router-dom";
import { COLORS } from "../constants/theme";

const features = [
  {
    icon: "⚡",
    title: "Real-Time Acquisition",
    desc: "3-channel EEG captured at 250 Hz via ADS1115 ADCs and ESP32, streamed live over USB serial.",
    color: COLORS.ch1,
  },
  {
    icon: "🧠",
    title: "fatigue detection",
    desc: "Hardware-level differential amplification (AD620) and software high-pass filtering remove DC drift and motion artifacts.",
    color: COLORS.ch2,
  },
  {
    icon: "📊",
    title: "Fatigue Classification",
    desc: "ML model trained on alpha-band power ratios from pre/post-lecture EEG sessions of 50 students.",
    color: COLORS.ch3,
  },
  {
    icon: "🎯",
    title: "Non-Invasive & Wearable",
    desc: "Dry electrode design targeting Oz (occipital), left & right temporal sites — no gel, no clinic needed.",
    color: COLORS.warn,
  },
];

const pipeline = [
  { step: "01", label: "Electrodes", sub: "3 dry EEG channels" },
  { step: "02", label: "AD620", sub: "Instrumentation amp" },
  { step: "03", label: "TL072", sub: "Active filter stage" },
  { step: "04", label: "ADS1115", sub: "16-bit ADC × 2" },
  { step: "05", label: "ESP32", sub: "250 Hz sampling" },
  { step: "06", label: "ML Model", sub: "Fatigue detection" },
];

export default function HomePage() {
  const navigate = useNavigate();

 return (
      <div
       style={{
       minHeight: "100vh",
       background: `
             radial-gradient(circle at top, #1e293b, #020617 70%),
             linear-gradient(180deg, #020617, #020617)`
    }}
  >
    <div
      style={{
        maxWidth: 1100,
        margin: "0 auto",
        padding: "60px 40px",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Hero */}
      {/* Hero - Redesigned */}
<div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: 40,
    alignItems: "center",
    marginBottom: 100,
  }}
>
  {/* LEFT SIDE */}
  <div>
    <div
      style={{
        background: `${COLORS.accent}15`,
        border: `1px solid ${COLORS.accent}40`,
        display: "inline-block",
        padding: "6px 18px",
        borderRadius: 30,
        fontSize: 11,
        letterSpacing: 2,
        color: COLORS.accent,
        marginBottom: 20,
      }}
    >
      EEG FATIGUE DETECTION SYSTEM
    </div>

    <h1
      style={{
        fontSize: "clamp(40px, 5vw, 64px)",
        textShadow: "0 0 25px rgba(99,102,241,0.25)",
        fontWeight: 800,
        lineHeight: 1.1,
        marginBottom: 20,
      }}
    >
      Smarter Way to Detect
      <br />
      <span
        style={{
          background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.accent2})`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Mental Fatigue
      </span>
    </h1>

    <p
      style={{
        color: COLORS.muted,
        fontSize: 15,
        lineHeight: 1.7,
        marginBottom: 30,
        maxWidth: 500,
      }}
    >
      Monitor brain activity in real time using a low-cost wearable EEG system.
      Designed for students, professionals, and high-performance environments.
    </p>

    <div style={{ display: "flex", gap: 15 }}>
      <button
        onClick={() => navigate("/live")}
        style={{
          background: COLORS.accent,
          color: "#000",
          boxShadow: `0 10px 30px ${COLORS.accent}55`,
          transition: "all 0.3s ease",
          color: "#000",
          border: "none",
          padding: "14px 28px",
          borderRadius: 8,
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        Live Monitoring →
      </button>

      <button
        onClick={() => navigate("/collect")}
        style={{
          border: `1px solid ${COLORS.border}`,
          background: "transparent",
          color: COLORS.text,
          padding: "14px 28px",
          borderRadius: 8,
          cursor: "pointer",
        }}
      >
        Collect Data
      </button>
    </div>
  </div>

  {/* RIGHT SIDE (Visual Box) */}
  <div
    style={{
      height: 320,
      borderRadius: 20,
      background: `
         linear-gradient(135deg, ${COLORS.accent}20, ${COLORS.accent2}20)`,
         backdropFilter: "blur(10px)",
      border: `1px solid ${COLORS.border}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 14,
      color: COLORS.muted,
    }}
  >
    EEG Visualization Area
  </div>
</div>

      {/* Hardware Pipeline */}
      {/* Hardware Pipeline - Redesigned */}
<div style={{ marginBottom: 100 }}>
  <div
    style={{
      textAlign: "center",
      marginBottom: 40,
      color: COLORS.muted,
      fontSize: 12,
      letterSpacing: 3,
    }}
  >
    SYSTEM PIPELINE
  </div>

  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      position: "relative",
      flexWrap: "wrap",
      gap: 20,
    }}
  >
    {/* Line */}
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: 0,
        right: 0,
        height: 2,
        background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.accent2})`,
        opacity: 0.5,
        zIndex: 0,
      }}
    />

    {pipeline.map((p) => (
      <div
        key={p.step}
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          flex: 1,
          minWidth: 120,
        }}
      >
        {/* Circle */}
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            margin: "0 auto 10px",
            background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accent2})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 12,
            fontWeight: "bold",
            color: "#000",
            boxShadow: `0 0 15px ${COLORS.accent}`,
          }}
        >
          {p.step}
        </div>

        {/* Label */}
        <div
          style={{
            color: "#fff",
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          {p.label}
        </div>

        {/* Sub */}
        <div
          style={{
            color: COLORS.muted,
            fontSize: 11,
            marginTop: 4,
          }}
        >
          {p.sub}
        </div>
      </div>
    ))}
  </div>
</div>
      {/* Feature Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 20,
          marginBottom: 80,
        }}
      >
       {features.map((f) => (
  <div
    key={f.title}
    className="card-hover"
    style={{
      background: COLORS.card,
      border: `1px solid ${COLORS.border}`,
      transition: "all 0.3s ease",
      backdropFilter: "blur(12px)",
      borderRadius: 16,
      padding: 30,
      position: "relative",
      overflow: "hidden",
    }}
  >
    {/* Glow effect */}
    <div
      style={{
        position: "absolute",
        top: -50,
        right: -50,
        width: 120,
        height: 120,
        background: f.color,
        opacity: 0.15,
        filter: "blur(60px)",
      }}
    />

    <div style={{ fontSize: 32, marginBottom: 16 }}>{f.icon}</div>

    <h3
      style={{
        color: "#fff",
        fontSize: 17,
        fontWeight: 700,
        marginBottom: 10,
      }}
    >
      {f.title}
    </h3>

    <p
      style={{
        color: COLORS.muted,
        fontSize: 13,
        lineHeight: 1.7,
      }}
    >
      {f.desc}
    </p>
  </div>
))}
      </div>

      {/* Why It Matters */}
      <div
       className="card-hover"
       style={{
      background: `linear-gradient(135deg, ${COLORS.accent}0a, ${COLORS.accent2}0a)`,
          border: `1px solid ${COLORS.accent}22`,
          borderRadius: 16,
          padding: 48,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 48,
        }}
      >
        <div>
          <div
            style={{
              color: COLORS.accent,
              fontFamily: "'Space Mono', monospace",
              fontSize: 10,
              letterSpacing: 4,
              marginBottom: 16,
            }}
          >
            THE PROBLEM
          </div>
          <h2
            style={{
              color: "#fff",
              fontFamily: "'Syne', sans-serif",
              fontSize: 26,
              fontWeight: 800,
              margin: "0 0 16px",
              lineHeight: 1.2,
            }}
          >
            Mental Fatigue Goes Undetected
          </h2>
          <p style={{ color: COLORS.muted, fontSize: 14, lineHeight: 1.7, margin: 0 }}>
            Students and professionals routinely operate in cognitively impaired
            states without realizing it. Subjective self-reports are inaccurate
            and fatigue creeps in gradually — making objective, real-time
            detection essential for safety and performance.
          </p>
        </div>
        <div>
          <div
            style={{
              color: COLORS.accent3,
              fontFamily: "'Space Mono', monospace",
              fontSize: 10,
              letterSpacing: 4,
              marginBottom: 16,
            }}
          >
            OUR APPROACH
          </div>
          <h2
            style={{
              color: "#fff",
              fontFamily: "'Syne', sans-serif",
              fontSize: 26,
              fontWeight: 800,
              margin: "0 0 16px",
              lineHeight: 1.2,
            }}
          >
            EEG Alpha-Band as Biomarker
          </h2>
          <p style={{ color: COLORS.muted, fontSize: 14, lineHeight: 1.7, margin: 0 }}>
            Alpha wave (8–13 Hz) power increases significantly with fatigue —
            especially over occipital and temporal regions. We capture this
            signature using a custom 3-channel EEG headset and classify fatigue
            states using a lightweight ML model trained on 50 students.
          </p>
        </div>
      </div>
    </div>
    </div>
  );
}
