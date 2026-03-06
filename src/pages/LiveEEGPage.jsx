import { useState, useEffect, useRef, useCallback } from "react";
import EEGChart from "../components/EEGChart";
import StatPill from "../components/StatPill";
import { COLORS, SAMPLE_RATE, BUFFER_SIZE } from "../constants/theme";
import { generateEEGSample } from "../utils/eegUtils";

export default function LiveEEGPage() {
  const [ch1, setCh1] = useState([]);
  const [ch2, setCh2] = useState([]);
  const [ch3, setCh3] = useState([]);
  const [connected, setConnected] = useState(false);
  const [sampleRate, setSampleRate] = useState(0);
  const [stats, setStats] = useState({ ch1: 0, ch2: 0, ch3: 0 });
  const [portReader, setPortReader] = useState(null);
  const [useSimulation, setUseSimulation] = useState(false);

  const tRef = useRef(0);
  const simRef = useRef(null);
  const sampleCountRef = useRef(0);
  const lastSecRef = useRef(Date.now());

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
      lastSecRef.current = now;
    }
  }, []);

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

  const connectSerial = async () => {
    try {
      if (!navigator.serial) {
        alert(
          "Web Serial API not supported. Use Chrome or Edge.\nStarting simulation instead."
        );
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

  useEffect(() => () => clearInterval(simRef.current), []);

  const channels = [
    { data: ch1, color: COLORS.ch1, label: "CH1 · Oz (Occipital)" },
    { data: ch2, color: COLORS.ch2, label: "CH2 · Left Temporal" },
    { data: ch3, color: COLORS.ch3, label: "CH3 · Right Temporal" },
  ];

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 40px" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 32,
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
          <StatPill
            label="SAMPLE RATE"
            value={sampleRate}
            color={COLORS.accent}
            unit="Hz"
          />
          <StatPill
            label="STATUS"
            value={connected ? "LIVE" : "IDLE"}
            color={connected ? COLORS.accent3 : COLORS.muted}
          />
        </div>
      </div>

      {/* Connection Controls */}
      <div style={{ display: "flex", gap: 12, marginBottom: 32, flexWrap: "wrap" }}>
        {!connected ? (
          <>
            <button
              onClick={connectSerial}
              style={{
                background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accent2})`,
                color: "#000",
                border: "none",
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                letterSpacing: 2,
                padding: "10px 24px",
                borderRadius: 6,
                cursor: "pointer",
                fontWeight: 700,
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
              background: "transparent",
              color: COLORS.danger,
              border: `1px solid ${COLORS.danger}44`,
              fontFamily: "'Space Mono', monospace",
              fontSize: 11,
              letterSpacing: 2,
              padding: "10px 24px",
              borderRadius: 6,
              cursor: "pointer",
            }}
          >
            ■ DISCONNECT
          </button>
        )}
        {useSimulation && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              color: COLORS.warn,
              fontFamily: "'Space Mono', monospace",
              fontSize: 10,
              letterSpacing: 2,
            }}
          >
            ⚠ SIMULATION MODE — Connect real ESP32 for actual EEG data
          </div>
        )}
      </div>

      {/* Channel Amplitude Stats */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        <StatPill label="CH1 AMPLITUDE" value={stats.ch1} color={COLORS.ch1} unit="μV" />
        <StatPill label="CH2 AMPLITUDE" value={stats.ch2} color={COLORS.ch2} unit="μV" />
        <StatPill label="CH3 AMPLITUDE" value={stats.ch3} color={COLORS.ch3} unit="μV" />
      </div>

      {/* EEG Charts */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {channels.map((ch) => (
          <div
            key={ch.label}
            style={{
              background: COLORS.card,
              border: `1px solid ${ch.color}22`,
              borderRadius: 10,
              padding: "12px 16px",
              overflow: "hidden",
            }}
          >
            <EEGChart
              data={ch.data}
              color={ch.color}
              label={ch.label}
              height={130}
            />
          </div>
        ))}
      </div>

      {/* Time scale */}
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
    </div>
  );
}
