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
    title: "Neural Signal Processing",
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
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 40px" }}>
      {/* Hero */}
      <div style={{ textAlign: "center", marginBottom: 80 }}>
        <div
          style={{
            display: "inline-block",
            background: `${COLORS.accent}11`,
            border: `1px solid ${COLORS.accent}33`,
            borderRadius: 20,
            padding: "6px 20px",
            color: COLORS.accent,
            fontFamily: "'Space Mono', monospace",
            fontSize: 10,
            letterSpacing: 4,
            marginBottom: 24,
          }}
        >
          BIOMEDICAL SIGNAL PROCESSING · EEG FATIGUE DETECTION
        </div>

        <h1
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(36px, 6vw, 72px)",
            fontWeight: 800,
            color: "#fff",
            lineHeight: 1.1,
            margin: "0 0 20px",
            letterSpacing: -2,
          }}
        >
          Detect Cognitive Fatigue
          <br />
          <span
            style={{
              background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.accent2})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Before It Affects You
          </span>
        </h1>

        <p
          style={{
            color: COLORS.muted,
            fontSize: 16,
            lineHeight: 1.7,
            maxWidth: 600,
            margin: "0 auto 40px",
          }}
        >
          A low-cost, wearable EEG system that uses brainwave analysis to detect
          mental fatigue in real time — built for classrooms, workplaces, and
          anywhere cognitive performance matters.
        </p>

        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button
            onClick={() => navigate("/live")}
            style={{
              background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accent2})`,
              color: "#000",
              border: "none",
              fontFamily: "'Space Mono', monospace",
              fontSize: 11,
              letterSpacing: 2,
              padding: "12px 28px",
              borderRadius: 6,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            VIEW LIVE EEG →
          </button>
          <button
            onClick={() => navigate("/collect")}
            style={{
              border: `1px solid ${COLORS.border}`,
              background: "transparent",
              color: COLORS.text,
              fontFamily: "'Space Mono', monospace",
              fontSize: 11,
              letterSpacing: 2,
              padding: "12px 28px",
              borderRadius: 6,
              cursor: "pointer",
            }}
          >
            COLLECT DATA
          </button>
        </div>
      </div>

      {/* Hardware Pipeline */}
      <div style={{ marginBottom: 80 }}>
        <div
          style={{
            color: COLORS.muted,
            fontFamily: "'Space Mono', monospace",
            fontSize: 10,
            letterSpacing: 4,
            marginBottom: 24,
            textAlign: "center",
          }}
        >
          HARDWARE PIPELINE
        </div>
        <div
          style={{
            display: "flex",
            gap: 0,
            alignItems: "center",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {pipeline.map((p, i) => (
            <div key={p.step} style={{ display: "flex", alignItems: "center" }}>
              <div
                style={{
                  background: COLORS.card,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 8,
                  padding: "16px 20px",
                  textAlign: "center",
                  minWidth: 100,
                }}
              >
                <div
                  style={{
                    color: COLORS.accent,
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 9,
                    letterSpacing: 2,
                    marginBottom: 6,
                  }}
                >
                  {p.step}
                </div>
                <div
                  style={{
                    color: "#fff",
                    fontFamily: "'Syne', sans-serif",
                    fontSize: 14,
                    fontWeight: 700,
                  }}
                >
                  {p.label}
                </div>
                <div
                  style={{
                    color: COLORS.muted,
                    fontSize: 10,
                    marginTop: 4,
                    fontFamily: "monospace",
                  }}
                >
                  {p.sub}
                </div>
              </div>
              {i < pipeline.length - 1 && (
                <div
                  style={{
                    color: COLORS.accent,
                    fontSize: 18,
                    padding: "0 8px",
                    opacity: 0.5,
                  }}
                >
                  →
                </div>
              )}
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
            style={{
              background: COLORS.card,
              border: `1px solid ${f.color}22`,
              borderRadius: 12,
              padding: 28,
            }}
          >
            <div style={{ fontSize: 28, marginBottom: 12 }}>{f.icon}</div>
            <h3
              style={{
                color: "#fff",
                fontFamily: "'Syne', sans-serif",
                fontSize: 16,
                fontWeight: 700,
                margin: "0 0 10px",
              }}
            >
              {f.title}
            </h3>
            <p
              style={{
                color: COLORS.muted,
                fontSize: 13,
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              {f.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Why It Matters */}
      <div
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
  );
}
