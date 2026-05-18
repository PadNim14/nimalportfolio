import home from '../assets/home.jpg';
import '../styles/About.css';

const skillGroups = [
  {
    title: 'AI/ML',
    items: ['LLM APIs', 'MCP', 'Prompt Engineering', 'RAG', 'Model Evaluation', 'Copilot', 'Codex'],
  },
  {
    title: 'Backend',
    items: ['Python', 'C#', 'Java', '.NET', 'Spring Boot', 'SQL', 'REST APIs'],
  },
  {
    title: 'Frontend',
    items: ['React', 'Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Cloud & Quality',
    items: ['Google Cloud', 'Azure', 'Docker', 'CI/CD', 'Playwright', 'Cucumber', 'xUnit'],
  },
];

function Bio() {
  return (
    <main className="page-shell about-page">
      <section className="split-section">
        <figure className="picture-container">
          <img src={home} className="picture" alt="Nimal walking around Mount Tamalpais" />
          <figcaption>Mt. Tamalpais, San Francisco, Summer 2022</figcaption>
        </figure>
        <div className='bio'>
          <p className='eyebrow'>About</p>
          <h1>Engineer focused on practical, reliable software.</h1>
          <p className='bio-text'>
            I am a full-stack software engineer at Wells Fargo working on enterprise data platforms, modernization projects, and AI-assisted development workflows. My recent work spans C# REST APIs, Angular and TypeScript UI modules, Azure WebJobs workflows, and Playwright-based test modernization.
          </p>
          <p className='bio-text'>
            I earned a B.S. in Computer Engineering from Purdue University and am pursuing an M.S. in Computer Science at the Georgia Institute of Technology with a specialization in Artificial Intelligence, expected to graduate in December 2026. I am especially interested in building systems that combine strong engineering fundamentals with useful AI tooling.
          </p>
        </div>
      </section>

      <section className="skills-section" aria-labelledby="skills-heading">
        <div>
          <p className="eyebrow">Toolkit</p>
          <h2 id="skills-heading">Skills I use across product and platform work</h2>
        </div>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-list">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Bio;
