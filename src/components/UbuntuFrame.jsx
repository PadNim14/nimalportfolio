import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SinglePage from '../pages/SinglePage';
import { useViewMode } from '../context/ViewModeContext';
import { MODES } from '../helpers/viewModes';
import '../styles/UbuntuFrame.css';

const DOCK = ['🌐', '📁', '🎵', '🖼', '⚙'];

export default function UbuntuFrame() {
  const { viewMode, setViewMode } = useViewMode();
  const navigate = useNavigate();
  const [time, setTime] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      const d = new Date();
      setTime(d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);

  function switchMode(mode) {
    setViewMode(mode);
    setMenuOpen(false);
    navigate('/');
  }

  return (
    <div className="ub-desktop" onClick={() => setMenuOpen(false)}>
      {/* GNOME top panel */}
      <div className="ub-panel">
        <div className="ub-panel-left">
          <button
            className="ub-activities"
            onClick={e => { e.stopPropagation(); setMenuOpen(v => !v); }}
          >
            <span className="ub-logo">🟠</span> Activities
          </button>
        </div>
        <span className="ub-panel-time">{time}</span>
        <div className="ub-panel-right">
          <span>▲</span><span>🔊</span><span>🔋</span><span>👤</span>
        </div>
      </div>

      {/* Mode switcher dropdown */}
      {menuOpen && (
        <div className="ub-mode-panel" onClick={e => e.stopPropagation()}>
          <p className="ub-mode-heading">Switch Desktop</p>
          {MODES.map(({ id, label }) => (
            <button
              key={id}
              className={`ub-mode-opt${viewMode === id ? ' active' : ''}`}
              onClick={() => switchMode(id)}
            >
              {viewMode === id && <span>✓</span>}
              {label}
            </button>
          ))}
        </div>
      )}

      <div className="ub-workspace">
        {/* Unity-style left dock */}
        <div className="ub-dock">
          <div className="ub-dock-icon ub-dock-icon--top">🟠</div>
          <div className="ub-dock-sep" />
          {DOCK.map((icon, i) => (
            <div key={i} className="ub-dock-icon">{icon}</div>
          ))}
        </div>

        {/* Firefox window */}
        <div className="ub-window">
          {/* CSD title + tabs */}
          <div className="ub-titlebar">
            <div className="ub-wm-btns">
              <span className="ub-wm-btn ub-wm-close">✕</span>
              <span className="ub-wm-btn">─</span>
              <span className="ub-wm-btn">□</span>
            </div>
            <div className="ub-tabs">
              <div className="ub-tab ub-tab--active">
                🔥 Portfolio – Mozilla Firefox
              </div>
            </div>
            <span className="ub-hamburger">≡</span>
          </div>

          {/* Navigation bar */}
          <div className="ub-navrow">
            <button className="ub-nav-btn">←</button>
            <button className="ub-nav-btn">→</button>
            <button className="ub-nav-btn">↻</button>
            <div className="ub-url-bar">
              <span>🔒</span> nimalpadmanabhan.dev
            </div>
            <button className="ub-nav-btn">☆</button>
            <button className="ub-nav-btn">⬇</button>
          </div>

          {/* Content */}
          <div className="ub-content">
            <SinglePage />
          </div>
        </div>
      </div>
    </div>
  );
}
