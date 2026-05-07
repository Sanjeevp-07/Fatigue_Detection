import React, { useState } from 'react';
import { Activity } from 'lucide-react';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

const C = {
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
  badgeBg: '#e8f3ff',
  badgeText: '#2563a8',
};

const StatCard = ({ label, value, sub, color }) => (
  <div style={{
    background: C.cardBg,
    borderRadius: 14,
    padding: '16px 20px',
    border: `1px solid ${C.border}`,
    boxShadow: '0 2px 8px rgba(58,123,213,0.06)',
    flex: 1,
  }}>
    <div style={{ fontSize: 11, color: C.muted, fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 8 }}>{label}</div>
    <div style={{ fontSize: 28, fontWeight: 700, color: color || C.accent, lineHeight: 1 }}>{value}</div>
    {sub && <div style={{ fontSize: 11, color: C.muted, marginTop: 6 }}>{sub}</div>}
  </div>
);

const SectionTitle = ({ children }) => (
  <div style={{
    fontSize: 11,
    fontWeight: 700,
    color: C.muted,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 16,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  }}>
    <div style={{ width: 3, height: 14, borderRadius: 2, background: C.accent }} />
    {children}
  </div>
);

const inputStyle = {
  width: '100%',
  padding: '10px 14px',
  background: C.pageBg,
  border: `1.5px solid ${C.border}`,
  borderRadius: 10,
  color: C.text,
  fontFamily: 'inherit',
  fontSize: 13,
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
  boxSizing: 'border-box',
};

const Label = ({ children, required }) => (
  <label style={{
    display: 'block',
    color: C.muted,
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 6,
  }}>
    {children}{required && <span style={{ color: C.danger, marginLeft: 3 }}>*</span>}
  </label>
);

const FatigueDetectionPage = () => {
  const [formData, setFormData] = useState({ name: '', age: '', gender: '', notes: '' });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [focusedField, setFocusedField] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (!selectedFile.name.endsWith('.csv')) {
        setError('Please upload a CSV file only');
        setFile(null);
        return;
      }
      setFile(selectedFile);
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);

    if (!formData.name || !formData.age || !formData.gender) {
      setError('Please fill in all required fields');
      return;
    }
    if (!file) {
      setError('Please upload a CSV file');
      return;
    }

    setLoading(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('age', formData.age);
      formDataToSend.append('gender', formData.gender);
      formDataToSend.append('notes', formData.notes);
      formDataToSend.append('file', file);

      const response = await fetch(`${BACKEND_URL}/analyze`, {
        method: 'POST',
        body: formDataToSend,
      });

      if (!response.ok) {
        let errorMessage = `Server error: ${response.status}`;
        try {
          const errorData = await response.json();
          errorMessage = errorData.error || errorMessage;
        } catch {
          errorMessage = `Server error: ${response.status} - ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      let errorMessage = err.message;
      if (err.message.includes('Failed to fetch') || err.message.includes('ERR_CONNECTION_REFUSED')) {
        errorMessage = `Cannot connect to Flask backend at ${BACKEND_URL}. Make sure Flask is running:\n\npython app.py`;
      }
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({ name: '', age: '', gender: '', notes: '' });
    setFile(null);
    setResult(null);
    setError('');
  };

  const getFocusStyle = (field) => focusedField === field
    ? { borderColor: C.accent, boxShadow: `0 0 0 3px ${C.accentLight}` }
    : {};

  return (
    <div style={{ padding: '28px 32px', overflowY: 'auto', background: C.pageBg, fontFamily: "'Nunito', 'Segoe UI', sans-serif", minHeight: '100vh' }}>

      {/* Top bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: C.text, margin: 0, letterSpacing: -0.3 }}>
            Fatigue Analysis
          </h1>
          <p style={{ fontSize: 12, color: C.muted, margin: '4px 0 0', letterSpacing: 0.3 }}>
            EEG-Based Cognitive State Detection
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            padding: '6px 14px',
            borderRadius: 20,
            background: C.badgeBg,
            border: `1px solid ${C.border}`,
            fontSize: 11,
            color: C.badgeText,
            fontWeight: 600,
          }}>
            🔗 {BACKEND_URL}
          </div>
          <div style={{
            width: 38,
            height: 38,
            borderRadius: '50%',
            background: C.accent,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 14,
            color: '#fff',
            fontWeight: 700,
            cursor: 'pointer',
          }}>
            JR
          </div>
        </div>
      </div>

      {/* Stat cards row */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 28 }}>
        <StatCard label="Total Analyses" value="248" sub="This month" color={C.accent} />
        <StatCard label="Fatigue Detected" value="91" sub="36.7% positive rate" color={C.warning} />
        <StatCard label="Avg Confidence" value="87%" sub="Across all tests" color={C.success} />
        <StatCard label="Today" value="12" sub="Analyses completed" color={C.accentMid} />
      </div>

      {/* Main content grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>

        {/* Left — Form card */}
        <div style={{
          background: C.cardBg,
          borderRadius: 18,
          border: `1px solid ${C.border}`,
          boxShadow: '0 2px 16px rgba(58,123,213,0.07)',
          overflow: 'hidden',
        }}>
          <div style={{
            padding: '20px 28px',
            borderBottom: `1px solid ${C.border}`,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            background: 'linear-gradient(135deg, #f0f7ff 0%, #ffffff 100%)',
          }}>
            <div style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              background: C.accentLight,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Activity size={20} color={C.accent} />
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.text }}>New EEG Analysis</div>
              <div style={{ fontSize: 11, color: C.muted }}>Fill in patient details and upload EEG data</div>
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ padding: 28 }}>
            <SectionTitle>Patient Information</SectionTitle>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div>
                <Label required>Full Name</Label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter patient name"
                  style={{ ...inputStyle, ...getFocusStyle('name') }}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                />
              </div>
              <div>
                <Label required>Age</Label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  required
                  min="1"
                  max="120"
                  placeholder="Patient age"
                  style={{ ...inputStyle, ...getFocusStyle('age') }}
                  onFocus={() => setFocusedField('age')}
                  onBlur={() => setFocusedField(null)}
                />
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <Label required>Gender</Label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleInputChange}
                required
                style={{ ...inputStyle, ...getFocusStyle('gender') }}
                onFocus={() => setFocusedField('gender')}
                onBlur={() => setFocusedField(null)}
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div style={{ marginBottom: 28 }}>
              <Label>Clinical Notes</Label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                rows="3"
                placeholder="Additional clinical observations (optional)"
                style={{
                  ...inputStyle,
                  ...getFocusStyle('notes'),
                  resize: 'vertical',
                  lineHeight: 1.6,
                }}
                onFocus={() => setFocusedField('notes')}
                onBlur={() => setFocusedField(null)}
              />
            </div>

            <SectionTitle>EEG Data Upload</SectionTitle>

            <label style={{ display: 'block', cursor: 'pointer', marginBottom: 24 }}>
              <input type="file" accept=".csv" onChange={handleFileChange} style={{ display: 'none' }} />
              <div style={{
                border: `2px dashed ${file ? C.accent : C.border}`,
                borderRadius: 14,
                padding: '28px 20px',
                textAlign: 'center',
                background: file ? C.accentLight : C.pageBg,
                transition: 'all 0.25s ease',
                cursor: 'pointer',
              }}>
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: file ? C.accent : C.border,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 14px',
                  transition: 'all 0.25s',
                }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"
                      stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                {file ? (
                  <>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.accent, marginBottom: 4 }}>{file.name}</div>
                    <div style={{ fontSize: 11, color: C.muted }}>Click to change file</div>
                  </>
                ) : (
                  <>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 4 }}>Upload EEG CSV file</div>
                    <div style={{ fontSize: 11, color: C.muted }}>Click to browse or drag and drop</div>
                  </>
                )}
              </div>
            </label>

            {error && (
              <div style={{
                marginBottom: 20,
                padding: '12px 16px',
                background: '#fef2f2',
                border: `1px solid #fecaca`,
                borderRadius: 10,
                color: C.danger,
                fontSize: 12,
                lineHeight: 1.6,
                whiteSpace: 'pre-line',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 8,
              }}>
                <span>⚠</span>
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '13px 28px',
                background: loading ? '#b0c8e8' : C.accent,
                border: 'none',
                borderRadius: 12,
                color: '#fff',
                fontFamily: 'inherit',
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: 0.5,
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.25s',
                boxShadow: loading ? 'none' : `0 4px 16px rgba(58,123,213,0.35)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              {loading ? (
                <>
                  <span style={{
                    display: 'inline-block',
                    width: 14,
                    height: 14,
                    border: '2px solid rgba(255,255,255,0.4)',
                    borderTopColor: '#fff',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite',
                  }} />
                  Analyzing Neural Patterns…
                </>
              ) : (
                <>▶ Analyze Fatigue State</>
              )}
            </button>

            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </form>

          {/* Results */}
          {result && (
            <div style={{
              borderTop: `1px solid ${C.border}`,
              padding: 28,
              background: 'linear-gradient(135deg, #f8fbff 0%, #ffffff 100%)',
            }}>
              <SectionTitle>Analysis Results</SectionTitle>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
                <div style={{
                  background: result.fatigue ? '#fff7ed' : '#f0fdf4',
                  border: `1.5px solid ${result.fatigue ? '#fed7aa' : '#bbf7d0'}`,
                  borderRadius: 14,
                  padding: '18px 20px',
                  textAlign: 'center',
                }}>
                  <div style={{ fontSize: 11, color: C.muted, fontWeight: 600, letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 10 }}>
                    Fatigue Detected
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: result.fatigue ? C.warning : C.success }}>
                    {result.fatigue ? 'YES' : 'NO'}
                  </div>
                  <div style={{ fontSize: 20, marginTop: 6 }}>{result.fatigue ? '⚠️' : '✅'}</div>
                </div>

                <div style={{
                  background: C.pageBg,
                  border: `1.5px solid ${C.border}`,
                  borderRadius: 14,
                  padding: '18px 20px',
                }}>
                  <div style={{ fontSize: 11, color: C.muted, fontWeight: 600, letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 10 }}>
                    Confidence
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: C.accent, marginBottom: 10 }}>
                    {result.confidence}%
                  </div>
                  <div style={{ width: '100%', height: 7, background: C.border, borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{
                      width: `${result.confidence}%`,
                      height: '100%',
                      background: `linear-gradient(90deg, ${C.accentMid}, ${C.accent})`,
                      borderRadius: 4,
                      transition: 'width 1s ease-out',
                    }} />
                  </div>
                </div>
              </div>

              {result.message && (
                <div style={{
                  background: C.pageBg,
                  border: `1px solid ${C.border}`,
                  borderRadius: 12,
                  padding: '14px 18px',
                  marginBottom: 16,
                }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: C.muted, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 }}>
                    Clinical Summary
                  </div>
                  <p style={{ fontSize: 12, color: C.text, lineHeight: 1.7, margin: 0 }}>{result.message}</p>
                </div>
              )}

              <button
                onClick={handleReset}
                style={{
                  width: '100%',
                  padding: '11px 22px',
                  background: 'transparent',
                  border: `1.5px solid ${C.border}`,
                  borderRadius: 10,
                  color: C.muted,
                  fontFamily: 'inherit',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.target.style.borderColor = C.accent; e.target.style.color = C.accent; }}
                onMouseLeave={e => { e.target.style.borderColor = C.border; e.target.style.color = C.muted; }}
              >
                ↻ New Analysis
              </button>
            </div>
          )}
        </div>

        {/* Right panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Patient preview card */}
          {formData.name && (
            <div style={{
              background: C.cardBg,
              borderRadius: 16,
              border: `1px solid ${C.border}`,
              padding: '18px 20px',
              boxShadow: '0 2px 10px rgba(58,123,213,0.06)',
            }}>
              <SectionTitle>Patient Preview</SectionTitle>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: C.accentLight,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 16,
                  fontWeight: 800,
                  color: C.accent,
                }}>
                  {formData.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: C.text }}>{formData.name}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>
                    {formData.age ? `${formData.age} yrs` : '—'} {formData.gender ? `· ${formData.gender}` : ''}
                  </div>
                </div>
              </div>
              {file && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 14px',
                  background: C.accentLight,
                  borderRadius: 10,
                  border: `1px solid ${C.border}`,
                }}>
                  <span style={{ fontSize: 18 }}>📊</span>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: C.accent }}>{file.name}</div>
                    <div style={{ fontSize: 10, color: C.muted }}>EEG data ready</div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Recent Analyses card */}
          <div style={{
            background: C.cardBg,
            borderRadius: 16,
            border: `1px solid ${C.border}`,
            padding: '18px 20px',
            boxShadow: '0 2px 10px rgba(58,123,213,0.06)',
          }}>
            <SectionTitle>Recent Analyses</SectionTitle>
            {[
              { name: 'Rahul Sharma', time: '09:15', status: 'Fatigue', color: C.warning },
              { name: 'Priya Mehta', time: '10:30', status: 'Normal', color: C.success },
              { name: 'Arjun Singh', time: '11:45', status: 'Fatigue', color: C.warning },
              { name: 'Sneha Patel', time: '13:00', status: 'Normal', color: C.success },
              { name: 'Vikram Nair', time: '14:20', status: 'Normal', color: C.success },
            ].map((item, i) => (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '9px 0',
                borderBottom: i < 4 ? `1px solid ${C.border}` : 'none',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    background: C.accentLight,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 11,
                    fontWeight: 700,
                    color: C.accent,
                  }}>
                    {item.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: C.text }}>{item.name}</div>
                    <div style={{ fontSize: 10, color: C.muted }}>{item.time}</div>
                  </div>
                </div>
                <span style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: item.color,
                  background: item.color === C.warning ? '#fff7ed' : '#f0fdf4',
                  padding: '3px 10px',
                  borderRadius: 20,
                  border: `1px solid ${item.color === C.warning ? '#fed7aa' : '#bbf7d0'}`,
                }}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>

          {/* Model Health Rate card */}
          <div style={{
            background: C.cardBg,
            borderRadius: 16,
            border: `1px solid ${C.border}`,
            padding: '18px 20px',
            boxShadow: '0 2px 10px rgba(58,123,213,0.06)',
          }}>
            <SectionTitle>Model Health Rate</SectionTitle>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 0' }}>
              <div style={{ position: 'relative', width: 100, height: 100 }}>
                <svg viewBox="0 0 100 100" width="100" height="100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke={C.border} strokeWidth="10" />
                  <circle
                    cx="50" cy="50" r="40" fill="none"
                    stroke={C.accent} strokeWidth="10"
                    strokeDasharray={`${2 * Math.PI * 40 * 0.87} ${2 * Math.PI * 40}`}
                    strokeDashoffset={2 * Math.PI * 40 * 0.25}
                    strokeLinecap="round"
                    transform="rotate(-90 50 50)"
                  />
                </svg>
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: C.accent }}>87%</div>
                  <div style={{ fontSize: 9, color: C.muted, textAlign: 'center' }}>Accuracy</div>
                </div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 12 }}>
              {[
                { label: 'Sensitivity', val: '91%', color: C.success },
                { label: 'Specificity', val: '83%', color: C.accentMid },
              ].map(m => (
                <div key={m.label} style={{
                  background: C.pageBg,
                  borderRadius: 10,
                  padding: '10px 12px',
                  textAlign: 'center',
                  border: `1px solid ${C.border}`,
                }}>
                  <div style={{ fontSize: 16, fontWeight: 800, color: m.color }}>{m.val}</div>
                  <div style={{ fontSize: 10, color: C.muted }}>{m.label}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FatigueDetectionPage;