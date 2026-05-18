import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SinglePage from '../pages/SinglePage';
import { useViewMode } from '../context/ViewModeContext';
import { MODES } from '../helpers/viewModes';
import '../styles/MacOSFrame.css';

const DOCK_ITEMS = [
  { icon: '🔍', label: 'Finder'  },
  { icon: '🌐', label: 'Safari'  },
  { icon: '📧', label: 'Mail'    },
  { icon: '🎵', label: 'Music'   },
  { icon: '📸', label: 'Photos'  },
  { icon: '⚙',  label: 'System'  },
];

export default function MacOSFrame() {
  const { viewMode, setViewMode } = useViewMode();
  const navigate = useNavigate();
  const [time, setTime] = useState('');
  const [appleOpen, setAppleOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      const d = new Date();
      const dow  = d.toLocaleDateString([], { weekday: 'short' });
      const mon  = d.toLocaleDateString([], { month: 'short', day: 'numeric' });
      const hm   = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setTime(`${dow} ${mon}  ${hm}`);
    };
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);

  function switchMode(mode) {
    setViewMode(mode);
    setAppleOpen(false);
    navigate('/');
  }

  return (
    <div className="mac-desktop" onClick={() => setAppleOpen(false)}>
      {/* Menu bar */}
      <div className="mac-menubar">
        <div className="mac-menubar-left">
          <button
            className="mac-apple-btn"
            onClick={e => { e.stopPropagation(); setAppleOpen(v => !v); }}
            aria-label="Apple menu"
          >

          </button>
          <span className="mac-app-name">Portfolio</span>
          {['File','View','History','Bookmarks','Window','Help'].map(m => (
            <span key={m} className="mac-menu-item">{m}</span>
          ))}
        </div>
        <div className="mac-menubar-right">
          <span>🔋</span><span>🔊</span><span>🔍</span>
          <span className="mac-clock">{time}</span>
          <span>⊞</span>
        </div>
      </div>

      {/* Apple / mode menu */}
      {appleOpen && (
        <div className="mac-apple-menu" onClick={e => e.stopPropagation()}>
          <div className="mac-apple-item mac-apple-item--bold">About This Mac</div>
          <div className="mac-apple-sep" />
          <div className="mac-apple-label">Switch Desktop</div>
          {MODES.map(({ id, label }) => (
            <button
              key={id}
              className={`mac-apple-item${viewMode === id ? ' active' : ''}`}
              onClick={() => switchMode(id)}
            >
              <span className="mac-check">{viewMode === id ? '✓' : ''}</span>
              {label}
            </button>
          ))}
          <div className="mac-apple-sep" />
          <div className="mac-apple-item">Sleep</div>
          <div className="mac-apple-item" onClick={() => switchMode('ubuntu')}>Shut Down…</div>
        </div>
      )}

      {/* Safari window */}
      <div className="mac-window">
        {/* Title bar */}
        <div className="mac-titlebar">
          <div className="mac-traffic">
            <span className="mac-tl mac-tl--close" title="Close" onClick={() => switchMode('ubuntu')}>
              <span className="mac-tl-icon">✕</span>
            </span>
            <span className="mac-tl mac-tl--min"><span className="mac-tl-icon">─</span></span>
            <span className="mac-tl mac-tl--zoom"><span className="mac-tl-icon">+</span></span>
          </div>
          <span className="mac-win-title">Nimal Padmanabhan – Portfolio</span>
          <div style={{ width: 60 }} />
        </div>

        {/* Tab bar */}
        <div className="mac-tabbar">
          <div className="mac-tab mac-tab--active">
            🔒 Nimal Padmanabhan – Portfolio
            <span className="mac-tab-x">✕</span>
          </div>
          <button className="mac-tab-add">+</button>
        </div>

        {/* Toolbar */}
        <div className="mac-toolbar">
          <button className="mac-nav-btn">←</button>
          <button className="mac-nav-btn">→</button>
          <div className="mac-url-bar">
            <span>🔒</span> nimalpadmanabhan.dev
          </div>
          <button className="mac-nav-btn">↻</button>
          <button className="mac-nav-btn">↑</button>
        </div>

        {/* Content */}
        <div className="mac-content">
          <SinglePage />
        </div>
      </div>

      {/* Dock */}
      <div className="mac-dock-wrap">
        <div className="mac-dock">
          {DOCK_ITEMS.map(({ icon, label }) => (
            <div key={label} className="mac-dock-icon" title={label}>{icon}</div>
          ))}
          <div className="mac-dock-sep" />
          <div className="mac-dock-icon mac-dock-icon--active" title="Portfolio">🗂</div>
        </div>
      </div>
    </div>
  );
}
