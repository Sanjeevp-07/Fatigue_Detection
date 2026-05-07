import React from "react";
import { useNavigate } from "react-router-dom";

const C = {
  sidebarBg: '#1a4f8a',
  pageBg: '#eef4fb',
  cardBg: '#ffffff',
  accent: '#3a7bd5',
  accentLight: '#d6e8fb',
  accentMid: '#5b9cf6',
  success: '#4caf8c',
  warning: '#f5a623',
  danger: '#e05c5c',
  text: '#1e2a3b',
  muted: '#7a8fa6',
  border: '#d4e3f5',
  sidebarText: '#b8d0ee',
  sidebarActive: '#ffffff',
  badgeBg: '#e8f3ff',
  badgeText: '#2563a8',
};

const features = [
  {
    icon: '⚡',
    title: 'Real-Time Acquisition',
    desc: '3-channel EEG captured at 250 Hz via ADS1115 ADCs and ESP32, streamed live over USB serial.',
    color: C.accent,
    bg: '#eef4fb',
  },
  {
    icon: '🧠',
    title: 'Fatigue Detection',
    desc: 'Hardware-level differential amplification (AD620) and software high-pass filtering remove DC drift and motion artifacts.',
    color: C.success,
    bg: '#f0fdf4',
  },
  {
    icon: '📊',
    title: 'Fatigue Classification',
    desc: 'ML model trained on alpha-band power ratios from pre/post-lecture EEG sessions of 50 students.',
    color: C.warning,
    bg: '#fff7ed',
  },
  {
    icon: '🎯',
    title: 'Non-Invasive & Wearable',
    desc: 'Dry electrode design targeting Oz (occipital), left & right temporal sites — no gel, no clinic needed.',
    color: '#9b59b6',
    bg: '#faf5ff',
  },
];

const pipeline = [
  { step: '01', label: 'Electrodes', sub: '3 dry channels', icon: '🔌' },
  { step: '02', label: 'AD620', sub: 'Instrumentation amp', icon: '🔧' },
  { step: '03', label: 'TL072', sub: 'Active filter', icon: '🎛️' },
  { step: '04', label: 'ADS1115', sub: '16-bit ADC × 2', icon: '💾' },
  { step: '05', label: 'ESP32', sub: '250 Hz sampling', icon: '📡' },
  { step: '06', label: 'ML Model', sub: 'Fatigue detection', icon: '🤖' },
];

const SectionLabel = ({ children, color }) => (
  <div style={{
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '5px 14px',
    borderRadius: 20,
    background: color ? `${color}18` : C.accentLight,
    border: `1px solid ${color ? `${color}35` : C.border}`,
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: 1.5,
    color: color || C.accent,
    textTransform: 'uppercase',
    marginBottom: 14,
  }}>
    {children}
  </div>
);

const StatPill = ({ label, value, color }) => (
  <div style={{
    background: C.cardBg,
    border: `1px solid ${C.border}`,
    borderRadius: 12,
    padding: '14px 20px',
    boxShadow: '0 2px 8px rgba(58,123,213,0.06)',
    flex: 1,
    minWidth: 120,
    textAlign: 'center',
  }}>
    <div style={{ fontSize: 22, fontWeight: 800, color: color || C.accent, marginBottom: 4 }}>{value}</div>
    <div style={{ fontSize: 11, color: C.muted, fontWeight: 500 }}>{label}</div>
  </div>
);

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '100vh',
      background: C.pageBg,
      fontFamily: "'Nunito', 'Segoe UI', sans-serif",
      overflowY: 'auto',
    }}>
      <div style={{ maxWidth: 1080, margin: '0 auto', padding: '36px 40px 60px' }}>

        {/* ── Top bar ── */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 36 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: C.text, margin: 0, letterSpacing: -0.3 }}>
              NeuroScan EEG Platform
            </h1>
            <p style={{ fontSize: 12, color: C.muted, margin: '4px 0 0' }}>
              Real-time cognitive fatigue detection system
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              onClick={() => navigate('/live')}
              style={{
                padding: '9px 20px',
                borderRadius: 10,
                background: C.accent,
                border: 'none',
                color: '#fff',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(58,123,213,0.3)',
                fontFamily: 'inherit',
              }}
            >
              ▶ Live Monitor
            </button>
            <button
              onClick={() => navigate('/collect')}
              style={{
                padding: '9px 20px',
                borderRadius: 10,
                background: C.cardBg,
                border: `1.5px solid ${C.border}`,
                color: C.text,
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              Collect Data
            </button>
          </div>
        </div>

        {/* ── Hero section ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 24,
          marginBottom: 28,
          alignItems: 'stretch',
        }}>
          {/* Hero left */}
          <div style={{
            background: C.cardBg,
            borderRadius: 20,
            border: `1px solid ${C.border}`,
            padding: '36px 36px 32px',
            boxShadow: '0 2px 16px rgba(58,123,213,0.07)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}>
            <div>
              <SectionLabel>EEG Fatigue Detection System</SectionLabel>
              <h2 style={{
                fontSize: 32,
                fontWeight: 800,
                color: C.text,
                lineHeight: 1.2,
                margin: '0 0 16px',
              }}>
                Smarter Way to Detect{' '}
                <span style={{ color: C.accent }}>Mental Fatigue</span>
              </h2>
              <p style={{
                fontSize: 13,
                color: C.muted,
                lineHeight: 1.8,
                margin: '0 0 28px',
              }}>
                Monitor brain activity in real time using a low-cost wearable EEG system.
                Designed for students, professionals, and high-performance environments.
              </p>
            </div>

            {/* Stat pills */}
            <div style={{ display: 'flex', gap: 12 }}>
              <StatPill label="Students Tested" value="50+" color={C.accent} />
              <StatPill label="EEG Channels" value="3" color={C.success} />
              <StatPill label="Sample Rate" value="250Hz" color={C.warning} />
            </div>
          </div>

          {/* Hero right — EEG visual */}
          <div style={{
            background: C.cardBg,
            borderRadius: 20,
            border: `1px solid ${C.border}`,
            boxShadow: '0 2px 16px rgba(58,123,213,0.07)',
            overflow: 'hidden',
            position: 'relative',
            minHeight: 280,
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{
              padding: '16px 20px',
              borderBottom: `1px solid ${C.border}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.text }}>EEG Signal Preview</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {['CH1', 'CH2', 'CH3'].map((ch, i) => (
                  <span key={ch} style={{
                    fontSize: 10,
                    fontWeight: 700,
                    padding: '3px 9px',
                    borderRadius: 20,
                    background: [C.accentLight, '#f0fdf4', '#fff7ed'][i],
                    color: [C.accent, C.success, C.warning][i],
                    border: `1px solid ${[C.border, '#bbf7d0', '#fed7aa'][i]}`,
                  }}>{ch}</span>
                ))}
              </div>
            </div>

            {/* Fake EEG waveform SVG */}
            <div style={{ flex: 1, padding: '12px 0', display: 'flex', flexDirection: 'column', justifyContent: 'space-around' }}>
              {[
                { color: C.accent, d: 'M0,30 C20,10 40,50 60,30 C80,10 100,50 120,30 C140,10 160,50 180,30 C200,10 220,50 240,30 C260,10 280,50 300,30 C320,10 340,50 360,28 C380,8 400,48 420,28 C440,6 460,46 480,26', label: 'Occipital (Oz)' },
                { color: C.success, d: 'M0,25 C15,15 30,35 50,25 C70,15 90,38 110,22 C130,8 150,42 170,25 C190,12 210,38 230,22 C250,8 270,40 290,24 C310,10 330,42 350,24 C370,8 390,42 410,22 C430,10 450,40 480,24', label: 'Left Temporal' },
                { color: C.warning, d: 'M0,28 C18,18 35,38 55,26 C75,14 95,40 115,26 C135,14 155,40 175,26 C195,12 215,40 235,24 C255,10 275,38 295,24 C315,12 335,40 355,26 C375,14 395,38 415,24 C435,10 455,36 480,22', label: 'Right Temporal' },
              ].map((ch, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', padding: '0 20px', gap: 12 }}>
                  <div style={{ fontSize: 9, color: C.muted, width: 90, flexShrink: 0, fontWeight: 600 }}>{ch.label}</div>
                  <svg viewBox="0 0 480 50" style={{ flex: 1, height: 44 }}>
                    <path d={ch.d} fill="none" stroke={ch.color} strokeWidth="2" opacity="0.85" />
                    <path d={ch.d} fill={`${ch.color}12`} stroke="none" />
                  </svg>
                </div>
              ))}
            </div>

            <div style={{
              padding: '10px 20px',
              borderTop: `1px solid ${C.border}`,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: C.success, animation: 'pulse 1.5s infinite' }} />
              <span style={{ fontSize: 10, color: C.muted, fontWeight: 600 }}>Live streaming · 250 Hz</span>
              <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>
            </div>
          </div>
        </div>

        {/* ── Pipeline ── */}
        <div style={{
          background: C.cardBg,
          borderRadius: 18,
          border: `1px solid ${C.border}`,
          padding: '28px 32px',
          boxShadow: '0 2px 12px rgba(58,123,213,0.06)',
          marginBottom: 24,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
            <div>
              <SectionLabel>System Pipeline</SectionLabel>
              <div style={{ fontSize: 16, fontWeight: 700, color: C.text }}>Hardware → ML Signal Flow</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 0, position: 'relative' }}>
            {pipeline.map((p, i) => (
              <React.Fragment key={p.step}>
                <div style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 8,
                }}>
                  <div style={{
                    width: 46,
                    height: 46,
                    borderRadius: '50%',
                    background: i === pipeline.length - 1 ? C.accent : C.accentLight,
                    border: `2px solid ${i === pipeline.length - 1 ? C.accent : C.border}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 20,
                    boxShadow: i === pipeline.length - 1 ? '0 4px 14px rgba(58,123,213,0.35)' : 'none',
                  }}>
                    {p.icon}
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: C.text }}>{p.label}</div>
                    <div style={{ fontSize: 10, color: C.muted, marginTop: 2 }}>{p.sub}</div>
                  </div>
                </div>
                {i < pipeline.length - 1 && (
                  <div style={{
                    width: 32,
                    height: 2,
                    background: `linear-gradient(90deg, ${C.accentLight}, ${C.border})`,
                    flexShrink: 0,
                    marginBottom: 30,
                  }} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* ── Feature Cards ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16,
          marginBottom: 24,
        }}>
          {features.map((f) => (
            <div key={f.title} style={{
              background: C.cardBg,
              border: `1px solid ${C.border}`,
              borderRadius: 16,
              padding: '22px 22px 20px',
              boxShadow: '0 2px 10px rgba(58,123,213,0.05)',
              transition: 'box-shadow 0.2s, transform 0.2s',
              cursor: 'default',
              position: 'relative',
              overflow: 'hidden',
            }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 6px 24px rgba(58,123,213,0.14)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 10px rgba(58,123,213,0.05)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div style={{
                position: 'absolute',
                top: -30,
                right: -30,
                width: 90,
                height: 90,
                borderRadius: '50%',
                background: f.bg,
                zIndex: 0,
              }} />
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  background: f.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 20,
                  marginBottom: 14,
                  border: `1px solid ${C.border}`,
                }}>
                  {f.icon}
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 8 }}>{f.title}</div>
                <p style={{ fontSize: 12, color: C.muted, lineHeight: 1.7, margin: 0 }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Why It Matters ── */}
        <div style={{
          background: C.cardBg,
          borderRadius: 18,
          border: `1px solid ${C.border}`,
          boxShadow: '0 2px 12px rgba(58,123,213,0.06)',
          overflow: 'hidden',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 0,
          }}>
            {[
              {
                tag: 'The Problem',
                tagColor: C.danger,
                title: 'Mental Fatigue Goes Undetected',
                body: 'Students and professionals routinely operate in cognitively impaired states without realizing it. Subjective self-reports are inaccurate — fatigue creeps in gradually, making objective real-time detection essential for safety and performance.',
                bg: '#fff8f8',
                border: '#fecaca',
              },
              {
                tag: 'Our Approach',
                tagColor: C.success,
                title: 'EEG Alpha-Band as Biomarker',
                body: 'Alpha wave (8–13 Hz) power increases significantly with fatigue — especially over occipital and temporal regions. We capture this signature using a custom 3-channel EEG headset and classify fatigue states using a lightweight ML model.',
                bg: '#f8fff8',
                border: '#bbf7d0',
              },
            ].map((block, i) => (
              <div key={i} style={{
                padding: '32px 36px',
                background: block.bg,
                borderRight: i === 0 ? `1px solid ${C.border}` : 'none',
              }}>
                <SectionLabel color={block.tagColor}>{block.tag}</SectionLabel>
                <div style={{ fontSize: 18, fontWeight: 800, color: C.text, margin: '0 0 14px', lineHeight: 1.3 }}>
                  {block.title}
                </div>
                <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.8, margin: 0 }}>
                  {block.body}
                </p>
              </div>
            ))}
          </div>

          <div style={{
            padding: '18px 36px',
            borderTop: `1px solid ${C.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: C.accentLight,
          }}>
            <span style={{ fontSize: 12, color: C.accent, fontWeight: 600 }}>
              Ready to run your first analysis?
            </span>
            <button
              onClick={() => navigate('/fatigue')}
              style={{
                padding: '9px 22px',
                borderRadius: 10,
                background: C.accent,
                border: 'none',
                color: '#fff',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'inherit',
                boxShadow: '0 4px 14px rgba(58,123,213,0.3)',
              }}
            >
              Start Fatigue Analysis →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}