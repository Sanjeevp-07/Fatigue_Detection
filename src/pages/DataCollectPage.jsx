import { useState, useEffect, useRef } from "react";
import StatPill from "../components/StatPill";
import { COLORS, SAMPLE_RATE, TARGET_DURATION } from "../constants/theme";
import { generateEEGSample, formatTime, exportSessionCSV } from "../utils/eegUtils";
import BrainAvatar from "../components/Brainavatar";

export default function DataCollectPage() {
  const [sessions, setSessions] = useState([]);
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [studentId, setStudentId] = useState("");
  const [sessionType, setSessionType] = useState("pre");

  const bufferRef = useRef([]);
  const simRef = useRef(null);
  const timerRef = useRef(null);
  const tRef = useRef(0);
  const activeSessionRef = useRef(null);

  const startRecording = () => {
    if (!studentId.trim()) {
      alert("Please enter a Student ID before recording.");
      return;
    }
    bufferRef.current = [];
    tRef.current = 0;
    setRecording(true);
    setElapsed(0);
    activeSessionRef.current = { studentId, sessionType, startTime: new Date().toISOString() };

    // Simulate 250Hz EEG data
    simRef.current = setInterval(() => {
      tRef.current += 1 / SAMPLE_RATE;
      const s = generateEEGSample(tRef.current, sessionType === "post" ? "fatigue" : "awake");
      bufferRef.current.push([
        tRef.current.toFixed(4),
        s.ch1.toFixed(3),
        s.ch2.toFixed(3),
        s.ch3.toFixed(3),
      ]);
    }, 1000 / SAMPLE_RATE);

    // 1-second timer for UI
    timerRef.current = setInterval(() => {
      setElapsed((e) => {
        const next = e + 1;
        if (next >= TARGET_DURATION) {
          finishRecording();
          return TARGET_DURATION;
        }
        return next;
      });
    }, 1000);
  };

  const finishRecording = () => {
    clearInterval(simRef.current);
    clearInterval(timerRef.current);
    setRecording(false);

    const session = activeSessionRef.current;
    if (!session) return;

    const data = [...bufferRef.current];
    setSessions((prev) => [
      ...prev,
      {
        id: Date.now(),
        studentId: session.studentId,
        sessionType: session.sessionType,
        startTime: session.startTime,
        samples: data.length,
        duration: data.length / SAMPLE_RATE,
        data,
      },
    ]);
    bufferRef.current = [];
    activeSessionRef.current = null;
  };

  const stopEarly = () => {
    finishRecording();
  };

  const exportAll = () => {
    sessions.forEach(exportSessionCSV);
  };

  useEffect(() => {
    return () => {
      clearInterval(simRef.current);
      clearInterval(timerRef.current);
    };
  }, []);

  const progress = Math.min((elapsed / TARGET_DURATION) * 100, 100);

  const uniqueStudents = new Set(sessions.map((s) => s.studentId)).size;
  const preSessions = sessions.filter((s) => s.sessionType === "pre").length;
  const postSessions = sessions.filter((s) => s.sessionType === "post").length;

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 40px" }}>
      {/* Header */}
      <div style={{ marginBottom: 40 }}>
        <h2
          style={{
            color: "#fff",
            fontFamily: "'Syne', sans-serif",
            fontSize: 28,
            fontWeight: 800,
            margin: 0,
          }}
        >
          EEG Data Collection
        </h2>
        <p style={{ color: COLORS.muted, fontSize: 13, margin: "4px 0 0" }}>
          Collect 15-minute sessions for ML training — pre-lecture (alert) &
          post-lecture (fatigued)
        </p>
      </div>
      <div style={{ marginBottom: 40 }}>
        
      <BrainAvatar
          recording={recording}
          sessionType={sessionType}
  />
</div>
<div style={{
  textAlign: "center",
  marginTop: 12,
  marginBottom: 10,
  color: COLORS.muted,
  fontSize: 13,
  letterSpacing: 1
}}>
  {recording
    ? "Analyzing Brain Signals..."
    : "System Ready — Waiting to Start"}
</div>


      <div style={{ display: "grid", gridTemplateColumns: "360px 1fr",
                    alignItems: "start", gap: 24 }}>
        {/* ── Left Panel: Controls ── */}
        <div style={{ display: "flex", flexDirection: "column",position: "sticky",
                      top: 90, gap: 16 }}>
          {/* Session Config Card */}
          <div
            style={{
              background: COLORS.card,
              backdropFilter: "blur(10px)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
              border: `1px solid ${COLORS.border}`,
              borderRadius: 12,
              padding: 24,
            }}
          >
            <div
              style={{
                color: COLORS.accent,
                fontFamily: "'Space Mono', monospace",
                fontSize: 10,
                letterSpacing: 3,
                marginBottom: 20,
              }}
            >
              SESSION CONFIG
            </div>

            {/* Student ID Input */}
            <div style={{ marginBottom: 16 }}>
              <label
                style={{
                  color: COLORS.muted,
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 10,
                  letterSpacing: 2,
                  display: "block",
                  marginBottom: 8,
                }}
              >
                STUDENT ID
              </label>
              <input
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                placeholder="e.g. STU_001"
                disabled={recording}
                style={{
                  width: "100%",
                  background: "#050d1e",
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 6,
                  padding: "10px 14px",
                  color: "#fff",
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 13,
                  boxSizing: "border-box",
                  outline: "none",
                  opacity: recording ? 0.5 : 1,
                }}
              />
            </div>

            {/* Session Type Toggle */}
            <div style={{ marginBottom: 20 }}>
              <label
                style={{
                  color: COLORS.muted,
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 10,
                  letterSpacing: 2,
                  display: "block",
                  marginBottom: 8,
                }}
              >
                SESSION TYPE
              </label>
              <div style={{ display: "flex", gap: 8 }}>
                {[
                  { v: "pre", label: "Pre-Lecture", color: COLORS.ch3 },
                  { v: "post", label: "Post-Lecture", color: COLORS.ch2 },
                ].map((opt) => (
                  <button
                    key={opt.v}
                    onClick={() => !recording && setSessionType(opt.v)}
                    style={{
                      flex: 1,
                      padding: "10px 8px",
                      borderRadius: 6,
                      border: `1px solid ${
                        sessionType === opt.v ? opt.color : COLORS.border
                      }`,
                      background:
                        sessionType === opt.v ? `${opt.color}15` : "transparent",
                      color:
                        sessionType === opt.v ? opt.color : COLORS.muted,
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 10,
                      letterSpacing: 1,
                      cursor: recording ? "default" : "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Progress Bar (while recording) */}
            {recording && (
              <div style={{ marginBottom: 20 }}>
                <div
                  style={{
                    display: "flex",
                    background: `
                            linear-gradient(
                            90deg,
                            ${COLORS.accent},
                            ${COLORS.accent2},
                            ${COLORS.accent}
)
`,
backgroundSize: "200% 100%",
animation: "flow 3s linear infinite",
                    justifyContent: "space-between",
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      color: COLORS.muted,
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 10,
                      letterSpacing: 2,
                    }}
                  >
                    RECORDING
                  </span>
                  <span
                    style={{
                      color: COLORS.accent,
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 13,
                    }}
                  >
                    {formatTime(elapsed)} / 15:00
                  </span>
                </div>
                <div
                  style={{
                    height: 6,
                    background: "#0e2040",
                    borderRadius: 3,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${progress}%`,
                      background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.accent2})`,
                      borderRadius: 3,
                      transition: "width 1s linear",
                    }}
                  />
                </div>
                <div
                  style={{
                    color: COLORS.muted,
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 9,
                    marginTop: 6,
                    letterSpacing: 1,
                  }}
                >
                  ~{bufferRef.current.length.toLocaleString()} samples captured
                </div>
              </div>
            )}

            {/* Start / Stop Button */}
            {!recording ? (
              <button
                onClick={startRecording}
                style={{
                  width: "100%",
                  background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accent2})`,
                  transition: "all 0.3s ease",
                  boxShadow: `0 8px 25px ${COLORS.accent}55`,
                  color: "#000",
                  border: "none",
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 11,
                  letterSpacing: 2,
                  padding: "13px",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontWeight: 700,
                }}
              >
                ● START 15-MIN SESSION
              </button>
            ) : (
              <button
                onClick={stopEarly}
                style={{
                  width: "100%",
                  background: "transparent",
                  color: COLORS.warn,
                  border: `1px solid ${COLORS.warn}`,
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 11,
                  letterSpacing: 2,
                  padding: "13px",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                ■ STOP EARLY & SAVE
              </button>
            )}
          </div>

          {/* Protocol Info Card */}
          <div
            style={{
              background: COLORS.card,
              backdropFilter: "blur(10px)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
              border: `1px solid ${COLORS.border}`,
              borderRadius: 12,
              padding: 24,
            }}
          >
            <div
              style={{
                color: COLORS.warn,
                fontFamily: "'Space Mono', monospace",
                fontSize: 10,
                letterSpacing: 3,
                marginBottom: 16,
              }}
            >
              COLLECTION PROTOCOL
            </div>
            {[
              ["50 students", "Subject pool size"],
              ["2 sessions/student", "Pre + post lecture"],
              ["15 min each", "Eyes closed, relaxed"],
              ["250 Hz", "Sampling rate"],
              ["225,000 samples", "Per session"],
            ].map(([val, desc]) => (
              <div
                key={val}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 10,
                  borderBottom: `1px solid ${COLORS.border}`,
                  paddingBottom: 10,
                }}
              >
                <span
                  style={{
                    color: "#fff",
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 12,
                  }}
                >
                  {val}
                </span>
                <span style={{ color: COLORS.muted, fontSize: 12 }}>{desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right Panel: Sessions Table ── */}
        <div
          style={{
            background: COLORS.card,
            backdropFilter: "blur(10px)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
            border: `1px solid ${COLORS.border}`,
            borderRadius: 12,
            padding: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 24,
            }}
          >
            <div
              style={{
                color: COLORS.accent,
                fontFamily: "'Space Mono', monospace",
                fontSize: 10,
                letterSpacing: 3,
              }}
            >
              RECORDED SESSIONS ({sessions.length})
            </div>
            {sessions.length > 0 && (
              <button
                onClick={exportAll}
                style={{
                  background: "transparent",
                  boxShadow: recording
                            ? `0 0 20px ${COLORS.accent}, 0 0 40px ${COLORS.accent}55`
                            : "none",
                  color: COLORS.accent3,
                  border: `1px solid ${COLORS.accent3}44`,
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 10,
                  letterSpacing: 2,
                  padding: "7px 16px",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                ↓ EXPORT ALL CSV
              </button>
            )}
          </div>

          {sessions.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "60px 20px",
                color: COLORS.muted,
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                letterSpacing: 2,
                border: `1px dashed ${COLORS.border}`,
                borderRadius: 8,
              }}
            >
              NO SESSIONS RECORDED YET
              <br />
              <span
                style={{ fontSize: 9, opacity: 0.6, marginTop: 8, display: "block" }}
              >
                Configure subject and start recording
              </span>
            </div>
          ) : (
            <div>
              {/* Table Header */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 80px 110px 60px",
                  gap: 8,
                  padding: "8px 12px",
                  borderBottom: `1px solid ${COLORS.border}`,
                  marginBottom: 4,
                }}
              >
                {["STUDENT", "TYPE", "DURATION", "SAMPLES", ""].map((h) => (
                  <span
                    key={h}
                    style={{
                      color: COLORS.muted,
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 9,
                      letterSpacing: 2,
                    }}
                  >
                    {h}
                  </span>
                ))}
              </div>

              {/* Table Rows */}
              {sessions.map((s) => (
                <div
                  key={s.id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 80px 110px 60px",
                    gap: 8,
                    padding: "12px",
                    borderLeft: `3px solid ${
                    s.sessionType === "pre" ? COLORS.ch3 : COLORS.ch2
}`,
                    borderRadius: 6,
                    marginBottom: 4,
                    background: "#050d1e",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      color: "#fff",
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 12,
                    }}
                  >
                    {s.studentId}
                  </span>
                  <span
                    style={{
                      color: s.sessionType === "pre" ? COLORS.ch3 : COLORS.ch2,
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 10,
                      letterSpacing: 1,
                    }}
                  >
                    {s.sessionType === "pre" ? "PRE-LECTURE" : "POST-LECTURE"}
                  </span>
                  <span
                    style={{
                      color: COLORS.text,
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 11,
                    }}
                  >
                    {formatTime(Math.floor(s.duration))}
                  </span>
                  <span
                    style={{
                      color: COLORS.muted,
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 11,
                    }}
                  >
                    {s.samples.toLocaleString()}
                  </span>
                  <button
                    onClick={() => exportSessionCSV(s)}
                    style={{
                      background: "transparent",
                      color: COLORS.accent,
                      border: `1px solid ${COLORS.accent}44`,
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 9,
                      padding: "5px 8px",
                      borderRadius: 4,
                      cursor: "pointer",
                      letterSpacing: 1,
                    }}
                  >
                    ↓ CSV
                  </button>
                </div>
              ))}

              {/* Summary Stats */}
              <div
                style={{
                  marginTop: 20,
                  padding: 16,
                  background: `${COLORS.accent}08`,
                  border: `1px solid ${COLORS.accent}22`,
                  borderRadius: 8,
                  display: "flex",
                  gap: 24,
                  flexWrap: "wrap",
                }}
              >
                {[
                  { label: "TOTAL SESSIONS", val: sessions.length },
                  { label: "UNIQUE STUDENTS", val: uniqueStudents },
                  { label: "PRE-LECTURE", val: preSessions },
                  { label: "POST-LECTURE", val: postSessions },
                ].map((stat) => (
                  <div key={stat.label} style={{ textAlign: "center" }}>
                    <div
                      style={{
                        color: COLORS.accent,
                        fontFamily: "'Space Mono', monospace",
                        fontSize: 20,
                        fontWeight: 700,
                      }}
                    >
                      {stat.val}
                    </div>
                    <div
                      style={{
                        color: COLORS.muted,
                        fontFamily: "'Space Mono', monospace",
                        fontSize: 8,
                        letterSpacing: 2,
                        marginTop: 2,
                      }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
