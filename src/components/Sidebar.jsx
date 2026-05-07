import { useNavigate, useLocation } from "react-router-dom";
import { Activity } from "lucide-react";

const C = {
  sidebarBg: '#1a4f8a',
  accent: '#3a7bd5',
  accentLight: '#d6e8fb',
  accentMid: '#5b9cf6',
  text: '#1e2a3b',
  muted: '#7a8fa6',
  border: '#d4e3f5',
  sidebarText: '#b8d0ee',
  sidebarActive: '#ffffff',
};

const navItems = [
  { icon: '👤', label: 'Profile',    path: '/'          },
  { icon: '🔖', label: 'Bookmarks', path: '/bookmarks'  },
  { icon: '📊', label: 'Dashboard', path: '/analyze'    },
  { icon: '🩺', label: 'Doctors',   path: '/doctors'    },
  { icon: '📅', label: 'Calendar',  path: '/calendar'   },
  { icon: '💊', label: 'Pharmacy',  path: '/pharmacy'   },
  { icon: '📁', label: 'Documents', path: '/documents'  },
  { icon: '⚙️', label: 'Settings', path: '/settings'   },
];

export default function Sidebar() {
  const navigate  = useNavigate();
  const location  = useLocation();

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <aside style={{
      width: 200,
      minWidth: 200,
      background: C.sidebarBg,
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      padding: '28px 0',
      boxShadow: '2px 0 12px rgba(26,79,138,0.15)',
      position: 'sticky',
      top: 0,
      height: '100vh',
    }}>

      {/* Logo */}
      <div style={{
        padding: '0 20px 24px',
        borderBottom: '1px solid rgba(184,208,238,0.2)',
        marginBottom: 16,
      }}>
        <div
          onClick={() => navigate('/')}
          style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
        >
          <div style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Activity size={18} color="#fff" />
          </div>
          <div>
            <div style={{ color: '#fff', fontSize: 13, fontWeight: 700, letterSpacing: 0.5 }}>NeuroScan</div>
            <div style={{ color: C.sidebarText, fontSize: 10, letterSpacing: 0.5 }}>EEG Platform</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '0 12px' }}>
        {navItems.map(item => {
          const active = isActive(item.path);
          return (
            <div
              key={item.label}
              onClick={() => navigate(item.path)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 10,
                marginBottom: 4,
                background: active ? 'rgba(255,255,255,0.15)' : 'transparent',
                cursor: 'pointer',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
            >
              <span style={{ fontSize: 15 }}>{item.icon}</span>
              <span style={{
                fontSize: 13,
                color: active ? C.sidebarActive : C.sidebarText,
                fontWeight: active ? 700 : 400,
                letterSpacing: 0.2,
              }}>
                {item.label}
              </span>
              {active && (
                <div style={{
                  marginLeft: 'auto',
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: '#5b9cf6',
                }} />
              )}
            </div>
          );
        })}
      </nav>

      {/* New Patient CTA */}
      <div style={{
        margin: '16px 12px',
        padding: '14px 14px',
        borderRadius: 12,
        background: 'rgba(91,156,246,0.25)',
        border: '1px solid rgba(91,156,246,0.3)',
        cursor: 'pointer',
      }}
        onClick={() => navigate('/analyze')}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <div style={{
            width: 26,
            height: 26,
            borderRadius: '50%',
            background: '#5b9cf6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 14,
            color: '#fff',
            fontWeight: 700,
          }}>+</div>
          <span style={{ color: '#fff', fontSize: 12, fontWeight: 700 }}>New Patient</span>
        </div>
        <div style={{ color: C.sidebarText, fontSize: 10, lineHeight: 1.5 }}>
          Register a new patient for EEG analysis
        </div>
      </div>

      {/* Log out */}
      <div style={{
        padding: '12px 24px 0',
        borderTop: '1px solid rgba(184,208,238,0.15)',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          cursor: 'pointer',
          padding: '6px 0',
        }}>
          <span style={{ fontSize: 14 }}>🚪</span>
          <span style={{ color: C.sidebarText, fontSize: 12 }}>Log out</span>
        </div>
      </div>
    </aside>
  );
}