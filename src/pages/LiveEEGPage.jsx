import { useState, useEffect, useRef, useCallback } from "react";
import EEGChart from "../components/EEGChart";
import StatPill from "../components/StatPill";
import { COLORS, SAMPLE_RATE, BUFFER_SIZE } from "../constants/theme";
import { generateEEGSample, extractFeatures } from "../utils/eegUtils";

export default function LiveEEGPage() {
  const [ch1, setCh1] = useState([]);
  const [ch2, setCh2] = useState([]);
  const [ch3, setCh3] = useState([]);
  const [connected, setConnected]   = useState(false);
  const [sampleRate, setSampleRate] = useState(0);
  const [stats, setStats]           = useState({ ch1: 0, ch2: 0, ch3: 0 });
  const [portReader, setPortReader] = useState(null);
  const [useSimulation, setUseSimulation] = useState(false);

  // ── Prediction state (was accidentally outside the component) ──────────────
  const [prediction, setPrediction]       = useState(null);
  const [predLoading, setPredLoading]     = useState(false);
  const [predError,   setPredError]       = useState(null);

  const tRef           = useRef(0);
  const simRef         = useRef(null);
  const sampleCountRef = useRef(0);
  const lastSecRef     = useRef(Date.now());

  // ── EEG data helpers ───────────────────────────────────────────────────────
  const pushSample = useCallback((s) => {
    setCh1((p) => [...p.slice(-BUFFER_SIZE), s.ch1]);
    setCh2((p) => [...p.slice(-BUFFER_SIZE), s.ch2]);
    setCh3((p) => [...p.slice(-BUFFER_SIZE), s.ch3]);
    setStats({
      ch1: Math.abs(s.ch1).toFixed(1),
      ch2: Math.abs(s.ch2).toFixed(1),
      ch3: Math.abs(s.ch3).toFixed(1),
    });
    sampleCountRef.current++;
    const now = Date.now();
    if (now - lastSecRef.current >= 1000) {
      setSampleRate(sampleCountRef.current);
      sampleCountRef.current = 0;
      lastSecRef.current     = now;
    }
  }, []);

  // ── Backend call ───────────────────────────────────────────────────────────
  // ── Backend call ───────────────────────────────────────────────────────────
const predLoadingRef = useRef(false);

const sendToBackend = useCallback(async (c1, c2, c3) => {
  if (predLoadingRef.current) return;
  const features = extractFeatures(c1, c2, c3);
  predLoadingRef.current = true;
  setPredLoading(true);
  setPredError(null);
  try {
    const res = await fetch("http://127.0.0.1:5000/predict", {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify({ input: features }),
    });
    if (!res.ok) throw new Error(`Server error ${res.status}`);
    const data = await res.json();
    setPrediction(data);
  } catch (err) {
    console.error("API Error:", err);
    setPredError("Could not reach backend — is Flask running on port 5000?");
  } finally {
    predLoadingRef.current = false;
    setPredLoading(false);
  }
}, []);

// ── Poll backend every 3 s ─────────────────────────────────────────────────
const ch1Ref = useRef(ch1);
const ch2Ref = useRef(ch2);
const ch3Ref = useRef(ch3);

useEffect(() => { ch1Ref.current = ch1; }, [ch1]);
useEffect(() => { ch2Ref.current = ch2; }, [ch2]);
useEffect(() => { ch3Ref.current = ch3; }, [ch3]);

useEffect(() => {
  const interval = setInterval(() => {
    if (ch1Ref.current.length > 10) {
      sendToBackend(ch1Ref.current, ch2Ref.current, ch3Ref.current);
    }
  }, 3000);
  return () => clearInterval(interval);
}, [sendToBackend]);
  // ── Simulation ─────────────────────────────────────────────────────────────
  const startSimulation = useCallback(() => {
    setUseSimulation(true);
    setConnected(true);
    simRef.current = setInterval(() => {
      tRef.current += 1 / SAMPLE_RATE;
      pushSample(generateEEGSample(tRef.current, "awake"));
    }, 1000 / SAMPLE_RATE);
  }, [pushSample]);

  const stopSimulation = useCallback(() => {
    clearInterval(simRef.current);
    setConnected(false);
    setUseSimulation(false);
  }, []);

  // ── Serial connection ──────────────────────────────────────────────────────
  const connectSerial = async () => {
    try {
      if (!navigator.serial) {
        alert("Web Serial API not supported. Use Chrome or Edge.\nStarting simulation instead.");
        startSimulation();
        return;
      }
      const port = await navigator.serial.requestPort();
      await port.open({ baudRate: 115200 });
      setConnected(true);
      const reader = port.readable.getReader();
      setPortReader({ reader, port });

      let buf = "";
      const read = async () => {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buf += new TextDecoder().decode(value);
          const lines = buf.split("\n");
          buf = lines.pop();
          for (const line of lines) {
            const parts = line.trim().split(",");
            if (parts.length === 4) {
              const [, c1, c2, c3] = parts.map(Number);
              if (!isNaN(c1)) pushSample({ ch1: c1, ch2: c2, ch3: c3 });
            }
          }
        }
      };
      read().catch(console.error);
    } catch (e) {
      console.error(e);
    }
  };

  const disconnect = async () => {
    if (portReader) {
      try {
        await portReader.reader.cancel();
        await portReader.port.close();
      } catch {}
      setPortReader(null);
    }
    stopSimulation();
    setConnected(false);
  };

  const channels = [
    { data: ch1, color: COLORS.ch1, label: "CH1 · Oz (Occipital)" },
    { data: ch2, color: COLORS.ch2, label: "CH2 · Left Temporal" },
    { data: ch3, color: COLORS.ch3, label: "CH3 · Right Temporal" },
  ];

  // ── Prediction card colours ────────────────────────────────────────────────
  const isFatigued  = prediction?.prediction === 1;
  const predColor   = isFatigued ? "#f87171" : "#22c55e";
  const predGlow    = isFatigued ? "rgba(248,113,113,0.25)" : "rgba(34,197,94,0.25)";

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div
      style={{
        minHeight: "100vh",
        background: `
          radial-gradient(circle at 10% 20%, rgba(99,102,241,0.15), transparent 40%),
          radial-gradient(circle at 90% 10%, rgba(236,72,153,0.12), transparent 40%),
          linear-gradient(135deg, #020617, #0f172a)`,
        padding: "40px",
      }}
    >
      {/* ── Status bar ── */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
          padding: "12px 18px",
          borderRadius: 12,
          background: "rgba(255,255,255,0.05)",
          border: `1px solid ${COLORS.border}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: connected ? "#22c55e" : "#64748b",
              boxShadow: connected ? "0 0 12px #22c55e" : "none",
              animation: connected ? "pulse 1.2s infinite" : "none",
            }}
          />
          <span style={{ color: "#fff", fontWeight: 600 }}>
            {connected ? "LIVE EEG STREAM" : "IDLE"}
          </span>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          <span style={{ color: COLORS.muted, fontSize: 12 }}>{sampleRate} Hz</span>
          <span style={{ color: COLORS.muted, fontSize: 12 }}>3 Channels</span>
        </div>
      </div>

      {/* ── Header card ── */}
      <div
        className="glass-card"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 32,
          padding: 20,
          borderRadius: 16,
        }}
      >
        <div>
          <h2
            style={{
              color: "#fff",
              fontFamily: "'Syne', sans-serif",
              fontSize: 28,
              fontWeight: 800,
              margin: 0,
            }}
          >
            Live EEG Monitor
          </h2>
          <p style={{ color: COLORS.muted, fontSize: 13, margin: "4px 0 0" }}>
            Real-time 3-channel brainwave visualization
          </p>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <StatPill label="SAMPLE RATE" value={sampleRate} color={COLORS.accent} unit="Hz" />
          <StatPill
            label="STATUS"
            value={connected ? "LIVE" : "IDLE"}
            color={connected ? COLORS.accent3 : COLORS.muted}
          />
        </div>
      </div>

      {/* ── Connection controls ── */}
      <div
        className="glass-card"
        style={{
          display: "flex",
          gap: 12,
          marginBottom: 24,
          flexWrap: "wrap",
          padding: 16,
          borderRadius: 16,
        }}
      >
        {!connected ? (
          <>
            <button
              onClick={connectSerial}
              style={{
                background: "linear-gradient(135deg, #6366f1, #ec4899)",
                color: "#fff",
                border: "none",
                padding: "12px 26px",
                borderRadius: 10,
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              ⚡ CONNECT ESP32 (USB Serial)
            </button>
            <button
              onClick={startSimulation}
              style={{
                background: "transparent",
                color: COLORS.accent3,
                border: `1px solid ${COLORS.accent3}44`,
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                letterSpacing: 2,
                padding: "10px 24px",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              ▶ DEMO MODE (Simulated)
            </button>
          </>
        ) : (
          <button
            onClick={disconnect}
            style={{
              background: "rgba(255,255,255,0.05)",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.1)",
              padding: "12px 26px",
              borderRadius: 10,
              cursor: "pointer",
            }}
          >
            ■ DISCONNECT
          </button>
        )}
        {useSimulation && (
          <div
            style={{
              background: "rgba(255,0,0,0.1)",
              color: "#f87171",
              border: "1px solid rgba(248,113,113,0.3)",
              padding: "12px 26px",
              borderRadius: 10,
            }}
          >
            ⚠ SIMULATION MODE — Connect real ESP32 for actual EEG data
          </div>
        )}
      </div>

      {/* ── Signal quality bar ── */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ color: COLORS.muted, fontSize: 11 }}>SIGNAL QUALITY</span>
          <span style={{ color: COLORS.accent, fontSize: 11 }}>
            {connected ? "GOOD" : "NO SIGNAL"}
          </span>
        </div>
        <div
          style={{ height: 6, borderRadius: 4, background: "#0e2040", overflow: "hidden" }}
        >
          <div
            style={{
              width: connected ? "80%" : "10%",
              height: "100%",
              background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.accent2})`,
              transition: "0.5s",
            }}
          />
        </div>
      </div>

      {/* ── Amplitude stats ── */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        <StatPill label="CH1 AMPLITUDE" value={stats.ch1} color={COLORS.ch1} unit="μV" />
        <StatPill label="CH2 AMPLITUDE" value={stats.ch2} color={COLORS.ch2} unit="μV" />
        <StatPill label="CH3 AMPLITUDE" value={stats.ch3} color={COLORS.ch3} unit="μV" />
      </div>

      {/* ── EEG charts ── */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {channels.map((ch) => (
          <div
            key={ch.label}
            className="glass-card"
            style={{
              border: `1px solid ${ch.color}33`,
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
              backgroundSize: "20px 20px",
              borderRadius: 16,
              padding: "14px 18px",
              overflow: "hidden",
              backdropFilter: "blur(14px)",
            }}
          >
            <EEGChart data={ch.data} color={ch.color} label={ch.label} height={130} />
          </div>
        ))}
      </div>

      {/* ── Time scale ── */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: 8,
          paddingLeft: 16,
          paddingRight: 16,
        }}
      >
        {[...Array(6)].map((_, i) => (
          <span
            key={i}
            style={{
              color: COLORS.muted,
              fontFamily: "'Space Mono', monospace",
              fontSize: 9,
            }}
          >
            -{(5 - i)}s
          </span>
        ))}
      </div>

      {/* ── Prediction card (was outside component before) ── */}
      {(prediction || predLoading || predError) && (
        <div
          style={{
            marginTop: 28,
            padding: "20px 28px",
            borderRadius: 16,
            background: prediction ? `${predGlow}` : "rgba(255,255,255,0.03)",
            border: `1px solid ${prediction ? predColor + "55" : COLORS.border}`,
            textAlign: "center",
            backdropFilter: "blur(14px)",
            transition: "all 0.5s ease",
          }}
        >
          {predLoading && !prediction && (
            <p style={{ color: COLORS.muted, fontSize: 13, margin: 0 }}>
              ⏳ Analysing EEG…
            </p>
          )}
          {predError && (
            <p style={{ color: "#f87171", fontSize: 13, margin: 0 }}>⚠ {predError}</p>
          )}
          {prediction && (
            <>
              <h3
                style={{
                  color: predColor,
                  fontSize: 22,
                  fontFamily: "'Space Mono', monospace",
                  fontWeight: 700,
                  margin: "0 0 8px",
                  textShadow: `0 0 16px ${predColor}`,
                }}
              >
                {isFatigued ? "😴 FATIGUED" : "⚡ ALERT"}
              </h3>
              <p style={{ color: COLORS.muted, fontSize: 13, margin: 0 }}>
                Confidence:{" "}
                <span style={{ color: predColor, fontWeight: 600 }}>
                  {(prediction.confidence * 100).toFixed(1)}%
                </span>
                {prediction.demo_mode && (
                  <span
                    style={{
                      marginLeft: 10,
                      fontSize: 10,
                      color: "#94a3b8",
                      fontFamily: "'Space Mono', monospace",
                      letterSpacing: 1,
                    }}
                  >
                    [DEMO MODE]
                  </span>
                )}
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
