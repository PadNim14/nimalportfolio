import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Home from './Home';
import Bio from './About';
import Experience from './Experience';
import Education from './Education';
import Certifications from './Certifications';
import Projects from './Projects';
import Resume from './Resume';
import '../styles/SinglePage.css';

const sections = [
  { id: 'home', Component: Home },
  { id: 'about', Component: Bio },
  { id: 'experience', Component: Experience },
  { id: 'education', Component: Education },
  { id: 'certs', Component: Certifications },
  { id: 'projects', Component: Projects },
  { id: 'resume', Component: Resume },
];

function SinglePage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const el = document.getElementById(id);
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' }));
      }
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [location.hash]);

  return (
    <div className="single-page">
      {sections.map(({ id, Component }) => (
        <div key={id} id={id} className="single-page-section">
          <Component />
        </div>
      ))}
    </div>
  );
}

export default SinglePage;
