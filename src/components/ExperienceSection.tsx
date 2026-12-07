const experience = [
  {
    role: 'Junior Programmer',
    company: 'Meditech',
    dates: 'November 2023 — February 2025',
    type: 'Application support · SQL development',
    bullets: [
      'Investigated application issues with specialists, tracing whether the cause was configuration or required patches.',
      'Implemented software updates supplied by the licensed software provider.',
      'Created and optimized SQL queries for client-specific financial and auditing reports.',
      'Worked with specialists to gather end-user requirements and align solutions with business operations.',
    ],
  },
  {
    role: 'Junior Developer',
    company: 'Enerweb (Pty) Ltd',
    dates: 'May 2023 — August 2023',
    type: 'Contract · Hybrid',
    bullets: [
      'Developed an Angular progress-bar component to improve application usability.',
      'Added CSS styling for dynamic panel font-size adjustment.',
      'Gained hands-on exposure to API development with TypeScript, NestJS, and Nx.',
      'Worked in a monorepo and learned layered architecture, modularity, and maintainability.',
    ],
  },
];

function ExperienceSection() {
  return (
    <section className="experience-section" id="experience" aria-labelledby="experience-title">
      <div className="section experience-inner">
        <div className="section-heading experience-heading" data-reveal>
          <div>
            <p className="eyebrow">EXPERIENCE <span className="eyebrow-rule" /></p>
            <h2 id="experience-title">Where I have<br /><em>contributed.</em></h2>
          </div>
          <p className="section-intro">From resolving application issues to building interface components, I have worked close to both users and code.</p>
        </div>
        <div className="experience-list">
          {experience.map((job, index) => (
            <article className="experience-item" key={job.company} data-reveal>
              <div className="experience-marker"><span>0{index + 1}</span><i /></div>
              <div className="experience-content">
                <div className="experience-title-row">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="experience-company">{job.company} <span>·</span> {job.type}</p>
                  </div>
                  <p className="experience-date">{job.dates}</p>
                </div>
                <ul className="experience-bullets">
                  {job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;