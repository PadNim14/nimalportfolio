import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SinglePage from '../pages/SinglePage';
import { useViewMode } from '../context/ViewModeContext';
import { MODES } from '../helpers/viewModes';
import '../styles/WinXPFrame.css';

export default function WinXPFrame() {
  const { viewMode, setViewMode } = useViewMode();
  const navigate = useNavigate();
  const [time, setTime] = useState('');
  const [startOpen, setStartOpen] = useState(false);
  const [maximized, setMaximized] = useState(false);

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
    setStartOpen(false);
    navigate('/');
  }

  return (
    <div className="xp-desktop" onClick={() => setStartOpen(false)}>
      {/* Desktop icons */}
      <div className="xp-icons">
        <div className="xp-icon"><span>🖥</span><span>My Computer</span></div>
        <div className="xp-icon"><span>📁</span><span>My Documents</span></div>
        <div className="xp-icon"><span>🌐</span><span>Internet Explorer</span></div>
        <div className="xp-icon"><span>🗑</span><span>Recycle Bin</span></div>
      </div>

      {/* Internet Explorer window */}
      <div className={`xp-window${maximized ? ' xp-window--max' : ''}`}>
        {/* Title bar */}
        <div className="xp-titlebar">
          <div className="xp-titlebar-left">
            <span className="xp-app-icon">🌐</span>
            <span className="xp-win-title">Nimal Padmanabhan – Portfolio – Microsoft Internet Explorer</span>
          </div>
          <div className="xp-ctrl-btns">
            <button className="xp-ctrl xp-ctrl--min" title="Minimize">_</button>
            <button className="xp-ctrl xp-ctrl--max" title={maximized ? 'Restore' : 'Maximize'} onClick={() => setMaximized(v => !v)}>
              {maximized ? '❐' : '□'}
            </button>
            <button className="xp-ctrl xp-ctrl--close" title="Close" onClick={() => switchMode('default')}>✕</button>
          </div>
        </div>

        {/* Menu bar */}
        <div className="xp-menubar">
          {['File','Edit','View','Favorites','Tools','Help'].map(m => (
            <button key={m} className="xp-menu-btn">{m}</button>
          ))}
        </div>

        {/* IE toolbar */}
        <div className="xp-toolbar">
          <button className="xp-tool-btn">← Back</button>
          <button className="xp-tool-btn">→</button>
          <button className="xp-tool-btn">× Stop</button>
          <button className="xp-tool-btn">↻ Refresh</button>
          <button className="xp-tool-btn">🏠 Home</button>
          <div className="xp-toolbar-sep" />
          <button className="xp-tool-btn">⭐ Favorites</button>
          <button className="xp-tool-btn">📜 History</button>
        </div>

        {/* Address bar */}
        <div className="xp-addrbar">
          <span className="xp-addr-label">Address</span>
          <div className="xp-addr-input">
            <span>🌐</span> http://nimalpadmanabhan.dev
          </div>
          <button className="xp-addr-go">Go</button>
          <span className="xp-links">Links »</span>
        </div>

        {/* Content */}
        <div className="xp-content">
          <SinglePage />
        </div>

        {/* Status bar */}
        <div className="xp-statusbar">
          <span className="xp-status-pane xp-status-main">Done</span>
          <span className="xp-status-pane">🌐 Internet</span>
        </div>
      </div>

      {/* Start menu */}
      {startOpen && (
        <div className="xp-start-menu" onClick={e => e.stopPropagation()}>
          <div className="xp-start-header">
            <span className="xp-user-icon">👤</span>
            <span className="xp-username">Visitor</span>
          </div>
          <div className="xp-start-body">
            <div className="xp-start-left">
              <button className="xp-start-opt xp-start-opt--pin">🌐 Internet Explorer</button>
              <button className="xp-start-opt xp-start-opt--pin">📧 E-Mail</button>
              <div className="xp-start-sep" />
              <p className="xp-start-section">Switch Desktop</p>
              {MODES.map(({ id, label }) => (
                <button
                  key={id}
                  className={`xp-start-opt${viewMode === id ? ' xp-start-opt--active' : ''}`}
                  onClick={() => switchMode(id)}
                >
                  <span className="xp-check">{viewMode === id ? '✓' : ''}</span>
                  {label}
                </button>
              ))}
            </div>
            <div className="xp-start-right">
              {['📁 My Documents','🖼 My Pictures','🎵 My Music','🖥 My Computer'].map(item => (
                <button key={item} className="xp-right-item">{item}</button>
              ))}
              <div className="xp-start-sep" />
              <button className="xp-right-item">⚙ Control Panel</button>
              <div className="xp-start-sep" />
              <button className="xp-right-item" onClick={() => switchMode('default')}>
                🔌 Turn Off Computer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Taskbar */}
      <div className="xp-taskbar">
        <button
          className={`xp-start-btn${startOpen ? ' xp-start-btn--pressed' : ''}`}
          onClick={e => { e.stopPropagation(); setStartOpen(v => !v); }}
        >
          <span>⊞</span> start
        </button>
        <div className="xp-taskbar-sep" />
        <button className="xp-taskbar-win">🌐 Nimal – Portfolio</button>
        <div className="xp-tray">
          <span>🔊</span>
          <span className="xp-clock">{time}</span>
        </div>
      </div>
    </div>
  );
}
