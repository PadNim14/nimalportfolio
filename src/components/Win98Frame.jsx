import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SinglePage from '../pages/SinglePage';
import { useViewMode } from '../context/ViewModeContext';
import { MODES } from '../helpers/viewModes';
import '../styles/Win98Frame.css';

export default function Win98Frame() {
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
    <div className="win98-desktop" onClick={() => setStartOpen(false)}>

      {/* Decorative desktop icons */}
      <div className="win98-icons">
        <div className="win98-icon"><span className="win98-icon-img">🖥</span><span>My Computer</span></div>
        <div className="win98-icon"><span className="win98-icon-img">🗑</span><span>Recycle Bin</span></div>
        <div className="win98-icon"><span className="win98-icon-img">📁</span><span>My Documents</span></div>
      </div>

      {/* Window */}
      <div className={`win98-window${maximized ? ' win98-window--max' : ''}`}>

        {/* Title bar */}
        <div className="win98-titlebar">
          <div className="win98-titlebar-left">
            <span className="win98-app-icon">🗂</span>
            <span className="win98-window-title">Nimal Padmanabhan – Portfolio</span>
          </div>
          <div className="win98-titlebar-btns">
            <button className="win98-ctrl" title="Minimize">_</button>
            <button className="win98-ctrl" title={maximized ? 'Restore' : 'Maximize'} onClick={() => setMaximized(v => !v)}>
              {maximized ? '❐' : '□'}
            </button>
            <button className="win98-ctrl win98-ctrl--close" title="Exit to Scroll View" onClick={() => switchMode('single')}>✕</button>
          </div>
        </div>

        {/* Menu bar */}
        <div className="win98-menubar">
          <button className="win98-menu-btn">File</button>
          <button className="win98-menu-btn">View</button>
          <button className="win98-menu-btn">Go</button>
          <button className="win98-menu-btn">Favorites</button>
          <button className="win98-menu-btn">Help</button>
        </div>

        {/* Address toolbar */}
        <div className="win98-toolbar">
          <span className="win98-toolbar-label">Address</span>
          <div className="win98-address-bar">C:\Users\Visitor\Portfolio\index.html</div>
          <button className="win98-go-btn">Go</button>
        </div>

        {/* Content */}
        <div className="win98-content">
          <SinglePage />
        </div>

        {/* Status bar */}
        <div className="win98-statusbar">
          <span className="win98-status-pane">Ready</span>
          <span className="win98-status-pane">Local intranet</span>
        </div>
      </div>

      {/* Start menu */}
      {startOpen && (
        <div className="win98-start-menu" onClick={e => e.stopPropagation()}>
          <div className="win98-start-sidebar">Windows<br />98</div>
          <div className="win98-start-items">
            <p className="win98-start-heading">View Mode</p>
            {MODES.map(({ id, label }) => (
              <button
                key={id}
                className={`win98-start-opt${viewMode === id ? ' win98-start-opt--active' : ''}`}
                onClick={() => switchMode(id)}
              >
                <span className="win98-start-check">{viewMode === id ? '✓' : ''}</span>
                {label}
              </button>
            ))}
            <div className="win98-start-sep" />
            <button className="win98-start-opt" onClick={() => switchMode('single')}>
              <span className="win98-start-check" />
              Shut Down…
            </button>
          </div>
        </div>
      )}

      {/* Taskbar */}
      <div className="win98-taskbar">
        <button
          className={`win98-start-btn${startOpen ? ' win98-start-btn--pressed' : ''}`}
          onClick={e => { e.stopPropagation(); setStartOpen(v => !v); }}
        >
          <span>⊞</span> Start
        </button>
        <div className="win98-taskbar-sep" />
        <button className="win98-taskbar-win-btn">
          🗂 Nimal Padmanabhan – Portfolio
        </button>
        <div className="win98-tray">
          <span className="win98-clock">{time}</span>
        </div>
      </div>
    </div>
  );
}
