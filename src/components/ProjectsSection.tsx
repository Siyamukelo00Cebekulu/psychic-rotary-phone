import { ArrowUpRight } from 'lucide-react';

const githubUrl = 'https://github.com/Siyamukelo00Cebekulu?tab=repositories';
const paddockUrl = 'https://github.com/Siyamukelo00Cebekulu/Iliterate-umbrella-pit';

const projects = [
  {
    number: '01',
    name: 'EduGemini CAPS',
    category: 'AI · Education · Hackathon',
    summary:
      'A high-fidelity AI mathematics tutoring concept for South African Grade 10–12 learners following the CAPS curriculum.',
    detail: 'Built during an AI-themed workshop; designed around guided learning, progress, and mathematical notation.',
    tags: ['Mathematics', 'KaTeX', 'Stateless backend', 'Cloud Run target'],
    tone: 'project-blue',
  },
  {
    number: '02',
    name: 'TMDB CLI',
    category: 'C# · .NET 8 · API',
    dates: 'October 2025 — Present',
    summary:
      'A command-line tool that fetches popular, top-rated, upcoming, and now-playing movies from TMDB.',
    detail: 'Practices layered architecture, argument parsing, API error handling, and clear terminal output.',
    tags: ['C#', '.NET 8', 'REST API', 'CLI'],
    tone: 'project-coral',
  },
  {
    number: '03',
    name: 'Blogging Platform API',
    category: 'API · CRUD',
    summary:
      'A straightforward blogging API focused on the core create, read, update, and delete workflow.',
    detail: 'A practical foundation for exploring API structure and resource management.',
    tags: ['REST API', 'CRUD'],
    tone: 'project-cream',
  },
  {
    number: '04',
    name: 'Paddock Master',
    category: 'C# · .NET 8 · Motorsport Simulation',
    summary:
      'A deterministic, single-player motorsport management simulation for building teams, developing cars, and competing across a championship season.',
    detail:
      'Designed in Core, CLI, Harness, and test layers, with seeded race outcomes, JSON persistence, an interactive Spectre.Console pit wall, and SQLite-backed statistical runs.',
    tags: ['C#', '.NET 8', 'Spectre.Console', 'SQLite', 'Deterministic simulation'],
    tone: 'project-sage',
    url: paddockUrl,
  },
];

function ProjectsSection() {
  return (
    <section className="section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="section-heading" data-reveal>
        <div>
          <p className="eyebrow">SELECTED WORK <span className="eyebrow-rule" /></p>
          <h2 id="projects-title">Things I have been<br /><em>building.</em></h2>
        </div>
        <p className="section-intro">A mix of practical tools, learning projects, and ideas built around real problems.</p>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className={`project-card ${project.tone}`} key={project.number} data-reveal>
            <div className="project-card__top">
              <span className="project-number">{project.number} / 04</span>
              <a href={'url' in project ? project.url : githubUrl} target="_blank" rel="noreferrer" aria-label={`Browse ${project.name} on GitHub`} className="round-link">
                <ArrowUpRight size={19} />
              </a>
            </div>
            <div className="project-card__body">
              <p className="project-category">{project.category}</p>
              {'dates' in project && <p className="project-dates">{project.dates}</p>}
              <h3>{project.name}</h3>
              <p className="project-summary">{project.summary}</p>
              <p className="project-detail">{project.detail}</p>
            </div>
            <div className="tag-list" aria-label="Technologies and topics">
              {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
            </div>
            <a href={'url' in project ? project.url : githubUrl} target="_blank" rel="noreferrer" className="project-github-link">
              {'url' in project ? 'View Paddock Master on GitHub' : 'Browse my repositories'} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
      <p className="section-footnote" data-reveal>
        Project links currently lead to my public repositories. <a href={githubUrl} target="_blank" rel="noreferrer">Find them on GitHub <ArrowUpRight size={13} /></a>
      </p>
    </section>
  );
}

export default ProjectsSection;