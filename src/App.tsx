import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import AboutSection from './components/AboutSection';
import BlogSection from './components/BlogSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';

const githubUrl = 'https://github.com/Siyamukelo00Cebekulu?tab=repositories';
const linkedInUrl = 'https://linkedin.com/in/siyamukelo-cebekulu-939199221';

const skills = [
  { title: 'Languages', items: ['TypeScript', 'C#', 'SQL'] },
  { title: 'Frameworks & tools', items: ['Angular', 'NestJS', 'Nx', '.NET 8'] },
  { title: 'Practices', items: ['REST APIs', 'Layered architecture', 'Troubleshooting', 'SQL reporting'] },
];

function PaintTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointsRef = useRef<Array<{ x: number; y: number; hue: number; time: number }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext('2d');
    if (!canvas || !host || !context) return;

    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches || window.innerWidth <= 640) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;

    const resize = () => {
      const bounds = host.getBoundingClientRect();
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = bounds.width;
      height = bounds.height;
      pointsRef.current = [];
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const bounds = host.getBoundingClientRect();
      if (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      ) {
        return;
      }
      pointsRef.current.push({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
        hue: pointsRef.current.length % 2 === 0 ? 190 : 12,
        time: performance.now(),
      });
      pointsRef.current = pointsRef.current.slice(-24);
    };

    const draw = () => {
      const now = performance.now();
      pointsRef.current = pointsRef.current.filter((point) => now - point.time < 1100);
      context.globalCompositeOperation = 'destination-out';
      context.fillStyle = 'rgba(0, 0, 0, 0.045)';
      context.fillRect(0, 0, width, height);
      context.globalCompositeOperation = 'source-over';
      context.lineCap = 'round';
      context.lineJoin = 'round';

      const points = pointsRef.current;
      for (let index = 1; index < points.length; index += 1) {
        const start = points[index - 1];
        const end = points[index];
        const fade = Math.max(0, 1 - (now - end.time) / 1100);
        const age = (index / points.length) * fade;
        const gradient = context.createLinearGradient(start.x, start.y, end.x, end.y);
        gradient.addColorStop(0, `hsla(${start.hue}, 67%, 66%, ${age * 0.12})`);
        gradient.addColorStop(1, `hsla(${end.hue}, 79%, 70%, ${age * 0.2})`);
        context.strokeStyle = gradient;
        context.lineWidth = 9 + age * 23;
        context.beginPath();
        context.moveTo(start.x, start.y);
        context.quadraticCurveTo(start.x, start.y, end.x, end.y);
        context.stroke();
      }
      frame = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    frame = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return <canvas aria-hidden="true" className="paint-trail" ref={canvasRef} />;
}

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
    );

    elements.forEach((element) => observer.observe(element));
    document.documentElement.classList.add('reveal-ready');
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('reveal-ready');
    };
  }, []);
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  useReveal();

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Siyamukelo Cebekulu, home" onClick={closeMenu}>
          <span className="wordmark__stamp">SC</span>
          <span>Siyamukelo Cebekulu</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav${menuOpen ? ' main-nav--open' : ''}`} aria-label="Main navigation">
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#blog" onClick={closeMenu}>Blog</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a className="nav-github" href={githubUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>
            <Github size={16} aria-hidden="true" />
            GitHub
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <PaintTrail />
          <div className="hero-inner">
            <p className="eyebrow hero-eyebrow"><span className="status-dot" /> SOFTWARE DEVELOPER · OPEN TO OPPORTUNITIES</p>
            <h1 id="hero-title">Siyamukelo<br /><span>Cebekulu.</span></h1>
            <div className="hero-bottom">
              <p className="hero-copy">
                I build useful software, untangle bugs, and turn real requirements into dependable features.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href={githubUrl} target="_blank" rel="noreferrer">
                  <Github size={17} aria-hidden="true" />
                  Visit GitHub
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a className="text-link" href="#projects">
                  Explore my work <ArrowDown size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="hero-footnote">
              <span>Thoughtful software, built one problem at a time.</span>
              <span className="hero-index">PORTFOLIO / 2026</span>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <span className="art-ring art-ring-one" />
            <span className="art-ring art-ring-two" />
            <span className="art-cross">+</span>
            <span className="art-coordinate">BUILD / LEARN<br />/ REFINE</span>
          </div>
          <a href="#projects" className="scroll-cue" aria-label="Scroll to projects">
            <span>SCROLL TO EXPLORE</span><ArrowDownRight size={15} />
          </a>
        </section>

        <ProjectsSection />
        <ExperienceSection />

        <section className="section toolkit-section" aria-labelledby="toolkit-title">
          <div className="toolkit-heading" data-reveal>
            <div>
              <p className="eyebrow">MY TOOLKIT <span className="eyebrow-rule" /></p>
              <h2 id="toolkit-title">Tools I have worked <em>with.</em></h2>
            </div>
            <p className="section-intro">A growing toolkit shaped by client needs, team projects, and hands-on practice.</p>
          </div>
          <div className="skill-groups">
            {skills.map((group, index) => (
              <div className="skill-group" key={group.title} data-reveal>
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.title}</h3>
                <div className="skill-items">
                  {group.items.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <BlogSection />
        <AboutSection />

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="section contact-inner" data-reveal>
            <div>
              <p className="eyebrow">NEXT UP <span className="eyebrow-rule" /></p>
              <h2 id="contact-title">Let’s make<br /><em>something useful.</em></h2>
              <p className="contact-copy">Open to conversations about software development, collaboration, and interesting problems.</p>
            </div>
            <div className="contact-links">
              <a className="contact-link contact-link-primary" href="mailto:siyamukelocebekulu@gmail.com">
                <span><Mail size={18} aria-hidden="true" /> Email me</span><ArrowUpRight size={19} aria-hidden="true" />
              </a>
              <a className="contact-link" href={githubUrl} target="_blank" rel="noreferrer">
                <span><Github size={18} aria-hidden="true" /> GitHub</span><ArrowUpRight size={19} aria-hidden="true" />
              </a>
              <a className="contact-link" href={linkedInUrl} target="_blank" rel="noreferrer">
                <span><Linkedin size={18} aria-hidden="true" /> LinkedIn</span><ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-wordmark" href="#home">SC<span>.</span></a>
        <p>Designed and built by Siyamukelo Cebekulu</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}

export default App;