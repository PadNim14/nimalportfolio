import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';
import ReorderIcon from '@material-ui/icons/Reorder';
import { useViewMode } from '../context/ViewModeContext';
import { MODES } from '../helpers/viewModes';

const NAV_LINKS = [
  { label: 'Home',           hash: 'home'       },
  { label: 'About',          hash: 'about'      },
  { label: 'Education',      hash: 'education'  },
  { label: 'Experience',     hash: 'experience' },
  { label: 'Certifications', hash: 'certs'      },
  { label: 'Projects',       hash: 'projects'   },
  { label: 'Resume',         hash: 'resume'     },
];

export default function Navbar() {
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { viewMode, setViewMode } = useViewMode();

  useEffect(() => { setExpanded(false); }, [location]);

  // In default mode show on all pages; in winxp mode only show on project detail pages
  if (viewMode !== 'default' && !location.pathname.startsWith('/project/')) return null;

  function handleModeChange(mode) {
    if (mode === viewMode) return;
    setViewMode(mode);
    navigate('/');
  }

  return (
    <header className='navbar' id={expanded ? 'open' : 'close'}>
      <Link to="/" className="brand" aria-label="Nimal Padmanabhan home">NP</Link>

      <div className='navbar-right'>
        <div className="mode-selector" role="group" aria-label="View mode">
          {MODES.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={`mode-btn${viewMode === id ? ' mode-btn--active' : ''}`}
              onClick={() => handleModeChange(id)}
              title={`${label} view`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className='toggleButton'>
          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={expanded}
            onClick={() => setExpanded(p => !p)}
          >
            <ReorderIcon />
          </button>
        </div>
      </div>

      <nav className='links' aria-label="Primary navigation">
        {NAV_LINKS.map(({ label, hash }) => (
          <Link key={hash} to={`/#${hash}`}>{label}</Link>
        ))}
      </nav>
    </header>
  );
}
