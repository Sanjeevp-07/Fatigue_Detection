import React, { useState } from 'react';
import { Activity } from 'lucide-react';

// Backend URL - defaults to localhost:5000
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

// Import your theme colors if they exist, otherwise use these defaults
const COLORS = {
  accent: '#00d4ff',
  accent2: '#7c3aed',
  accent3: '#10b981',
  text: '#e2e8f0',
  muted: '#94a3b8',
  border: 'rgba(255,255,255,0.1)',
};

const FatigueDetectionPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    notes: ''
  });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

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

      // Direct backend call
      const apiUrl = `${BACKEND_URL}/analyze`;
      console.log('🔵 Sending request to:', apiUrl);
      console.log('🔵 Backend URL:', BACKEND_URL);
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        body: formDataToSend,
      });

      console.log('🔵 Response status:', response.status);

      // Check if response is ok before trying to parse JSON
      if (!response.ok) {
        let errorMessage = `Server error: ${response.status}`;
        try {
          const errorData = await response.json();
          errorMessage = errorData.error || errorMessage;
        } catch (jsonError) {
          errorMessage = `Server error: ${response.status} - ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      // Parse successful response
      const data = await response.json();
      console.log('✅ Analysis result:', data);
      setResult(data);
    } catch (err) {
      console.error('❌ Analysis error:', err);
      
      // Provide more specific error messages
      let errorMessage = err.message;
      if (err.message.includes('Failed to fetch') || err.message.includes('ERR_CONNECTION_REFUSED')) {
        errorMessage = `Cannot connect to Flask backend at ${BACKEND_URL}. Make sure Flask is running:\n\npython app.py`;
      } else if (err.message.includes('404')) {
        errorMessage = `Backend endpoint not found. Make sure Flask backend is running with the /analyze endpoint.`;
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

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    background: 'rgba(15, 23, 42, 0.8)',
    border: `1px solid ${COLORS.border}`,
    borderRadius: 6,
    color: COLORS.text,
    fontFamily: "'Space Mono', monospace",
    fontSize: 13,
    outline: 'none',
    transition: 'all 0.3s ease',
  };

  return (
    <div style={{ 
      padding: '40px 60px',
      maxWidth: '1200px',
      margin: '0 auto',
    }}>
      {/* Backend Status Indicator */}
      <div style={{
        marginBottom: 20,
        padding: '10px 15px',
        background: 'rgba(15, 23, 42, 0.6)',
        border: `1px solid ${COLORS.border}`,
        borderRadius: 6,
        fontSize: 11,
        fontFamily: "'Space Mono', monospace",
        color: COLORS.muted,
      }}>
        🔗 Backend: <span style={{ color: COLORS.accent }}>{BACKEND_URL}</span>
      </div>

      {/* Page Header */}
      <div style={{ 
        marginBottom: 40,
        borderBottom: `1px solid ${COLORS.border}`,
        paddingBottom: 20,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 15, marginBottom: 10 }}>
          <Activity 
            size={32} 
            color={COLORS.accent}
            style={{ 
              filter: `drop-shadow(0 0 8px ${COLORS.accent})`,
            }}
          />
          <h1 style={{
            color: COLORS.accent,
            fontFamily: "'Space Mono', monospace",
            fontSize: 28,
            letterSpacing: 3,
            margin: 0,
            textTransform: 'uppercase',
          }}>
            FATIGUE ANALYSIS
          </h1>
        </div>
        <p style={{
          color: COLORS.muted,
          fontFamily: "'Space Mono', monospace",
          fontSize: 12,
          letterSpacing: 1,
          margin: 0,
        }}>
          EEG-BASED COGNITIVE STATE DETECTION SYSTEM
        </p>
      </div>

      {/* Main Card */}
      <div style={{
        background: 'rgba(15, 23, 42, 0.6)',
        backdropFilter: 'blur(12px)',
        border: `1px solid ${COLORS.border}`,
        borderRadius: 12,
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
      }}>
        <form onSubmit={handleSubmit} style={{ padding: 40 }}>
          {/* Patient Information Section */}
          <div style={{ marginBottom: 35 }}>
            <h2 style={{
              color: COLORS.accent,
              fontFamily: "'Space Mono', monospace",
              fontSize: 14,
              letterSpacing: 2,
              marginBottom: 25,
              textTransform: 'uppercase',
            }}>
              PATIENT INFORMATION
            </h2>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: 20,
              marginBottom: 20,
            }}>
              <div>
                <label style={{
                  display: 'block',
                  color: COLORS.muted,
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 11,
                  letterSpacing: 1,
                  marginBottom: 8,
                  textTransform: 'uppercase',
                }}>
                  Full Name <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  style={inputStyle}
                  onFocus={(e) => e.target.style.borderColor = COLORS.accent}
                  onBlur={(e) => e.target.style.borderColor = COLORS.border}
                  placeholder="Enter patient name"
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  color: COLORS.muted,
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 11,
                  letterSpacing: 1,
                  marginBottom: 8,
                  textTransform: 'uppercase',
                }}>
                  Age <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  required
                  min="1"
                  max="120"
                  style={inputStyle}
                  onFocus={(e) => e.target.style.borderColor = COLORS.accent}
                  onBlur={(e) => e.target.style.borderColor = COLORS.border}
                  placeholder="Age"
                />
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{
                display: 'block',
                color: COLORS.muted,
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                letterSpacing: 1,
                marginBottom: 8,
                textTransform: 'uppercase',
              }}>
                Gender <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleInputChange}
                required
                style={inputStyle}
                onFocus={(e) => e.target.style.borderColor = COLORS.accent}
                onBlur={(e) => e.target.style.borderColor = COLORS.border}
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label style={{
                display: 'block',
                color: COLORS.muted,
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                letterSpacing: 1,
                marginBottom: 8,
                textTransform: 'uppercase',
              }}>
                Clinical Notes
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                rows="4"
                style={{
                  ...inputStyle,
                  resize: 'vertical',
                }}
                onFocus={(e) => e.target.style.borderColor = COLORS.accent}
                onBlur={(e) => e.target.style.borderColor = COLORS.border}
                placeholder="Additional observations or notes (optional)"
              />
            </div>
          </div>

          {/* File Upload Section */}
          <div style={{ marginBottom: 35 }}>
            <h2 style={{
              color: COLORS.accent,
              fontFamily: "'Space Mono', monospace",
              fontSize: 14,
              letterSpacing: 2,
              marginBottom: 20,
              textTransform: 'uppercase',
            }}>
              EEG DATA UPLOAD
            </h2>
            
            <label style={{ display: 'block', cursor: 'pointer' }}>
              <input
                type="file"
                accept=".csv"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
              <div style={{
                border: `2px dashed ${file ? COLORS.accent : COLORS.border}`,
                borderRadius: 8,
                padding: 30,
                textAlign: 'center',
                background: 'rgba(15, 23, 42, 0.4)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = COLORS.accent}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = file ? COLORS.accent : COLORS.border}
              >
                <svg 
                  width="48" 
                  height="48" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  style={{ 
                    margin: '0 auto 15px',
                    opacity: 0.6,
                  }}
                >
                  <path 
                    d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" 
                    stroke={file ? COLORS.accent : COLORS.muted}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {file ? (
                  <>
                    <p style={{
                      color: COLORS.accent,
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 13,
                      margin: '0 0 5px 0',
                      fontWeight: 600,
                    }}>
                      {file.name}
                    </p>
                    <p style={{
                      color: COLORS.muted,
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 10,
                      margin: 0,
                      letterSpacing: 1,
                    }}>
                      CLICK TO CHANGE FILE
                    </p>
                  </>
                ) : (
                  <>
                    <p style={{
                      color: COLORS.text,
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 13,
                      margin: '0 0 5px 0',
                      fontWeight: 600,
                    }}>
                      UPLOAD EEG CSV FILE
                    </p>
                    <p style={{
                      color: COLORS.muted,
                      fontFamily: "'Space Mono', monospace",
                      fontSize: 10,
                      margin: 0,
                      letterSpacing: 1,
                    }}>
                      CLICK TO BROWSE OR DRAG AND DROP
                    </p>
                  </>
                )}
              </div>
            </label>
          </div>

          {/* Error Message */}
          {error && (
            <div style={{
              marginBottom: 25,
              padding: 15,
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: 6,
              color: '#fca5a5',
              fontFamily: "'Space Mono', monospace",
              fontSize: 12,
              whiteSpace: 'pre-line',
            }}>
              ⚠ {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '16px 32px',
              background: loading ? '#4b5563' : `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accent2})`,
              border: 'none',
              borderRadius: 6,
              color: '#fff',
              fontFamily: "'Space Mono', monospace",
              fontSize: 13,
              letterSpacing: 2,
              textTransform: 'uppercase',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: loading ? 'none' : `0 0 20px ${COLORS.accent}44`,
              fontWeight: 600,
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = `0 0 30px ${COLORS.accent}66`;
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = loading ? 'none' : `0 0 20px ${COLORS.accent}44`;
            }}
          >
            {loading ? '⟳ ANALYZING NEURAL PATTERNS...' : '▶ ANALYZE FATIGUE STATE'}
          </button>
        </form>

        {/* Results Section */}
        {result && (
          <div style={{
            borderTop: `1px solid ${COLORS.border}`,
            padding: 40,
            background: 'rgba(15, 23, 42, 0.4)',
          }}>
            <h2 style={{
              color: COLORS.accent,
              fontFamily: "'Space Mono', monospace",
              fontSize: 16,
              letterSpacing: 2,
              marginBottom: 30,
              textTransform: 'uppercase',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}>
              {result.fatigue ? '⚠' : '✓'} ANALYSIS RESULTS
            </h2>

            <div style={{ display: 'grid', gap: 20 }}>
              {/* Fatigue Status */}
              <div style={{
                background: 'rgba(15, 23, 42, 0.6)',
                border: `1px solid ${COLORS.border}`,
                borderRadius: 8,
                padding: 20,
              }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                  <span style={{
                    color: COLORS.muted,
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 11,
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                  }}>
                    Fatigue Detected
                  </span>
                  <span style={{
                    color: result.fatigue ? '#f59e0b' : COLORS.accent3,
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 24,
                    fontWeight: 700,
                    letterSpacing: 2,
                  }}>
                    {result.fatigue ? 'YES' : 'NO'}
                  </span>
                </div>
              </div>

              {/* Confidence Level */}
              <div style={{
                background: 'rgba(15, 23, 42, 0.6)',
                border: `1px solid ${COLORS.border}`,
                borderRadius: 8,
                padding: 20,
              }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 15,
                }}>
                  <span style={{
                    color: COLORS.muted,
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 11,
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                  }}>
                    Confidence Level
                  </span>
                  <span style={{
                    color: COLORS.accent,
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 24,
                    fontWeight: 700,
                    letterSpacing: 2,
                  }}>
                    {result.confidence}%
                  </span>
                </div>
                <div style={{
                  width: '100%',
                  height: 8,
                  background: 'rgba(0, 0, 0, 0.3)',
                  borderRadius: 4,
                  overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${result.confidence}%`,
                    height: '100%',
                    background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.accent2})`,
                    borderRadius: 4,
                    transition: 'width 1s ease-out',
                    boxShadow: `0 0 10px ${COLORS.accent}`,
                  }} />
                </div>
              </div>

              {/* Message */}
              {result.message && (
                <div style={{
                  background: 'rgba(15, 23, 42, 0.6)',
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 8,
                  padding: 20,
                }}>
                  <p style={{
                    color: COLORS.text,
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 12,
                    lineHeight: 1.8,
                    margin: 0,
                  }}>
                    {result.message}
                  </p>
                </div>
              )}

              {/* Reset Button */}
              <button
                onClick={handleReset}
                style={{
                  width: '100%',
                  padding: '14px 28px',
                  background: 'rgba(71, 85, 105, 0.3)',
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 6,
                  color: COLORS.text,
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 12,
                  letterSpacing: 2,
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(71, 85, 105, 0.5)';
                  e.target.style.borderColor = COLORS.accent;
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(71, 85, 105, 0.3)';
                  e.target.style.borderColor = COLORS.border;
                }}
              >
                ↻ NEW ANALYSIS
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FatigueDetectionPage;