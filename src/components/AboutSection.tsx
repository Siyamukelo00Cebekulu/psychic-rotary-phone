import { useEffect, useState } from 'react';

function RoleTypewriter() {
  const roles = ['Junior Programmer', 'Junior Developer'];
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [roles.length]);

  return (
    <span className="role-typewriter" aria-label={`Roles held: ${roles.join(' and ')}`}>
      <span key={roleIndex} className="role-typewriter__text" aria-hidden="true">
        {roles[roleIndex]}
      </span>
      <span className="type-caret" aria-hidden="true" />
    </span>
  );
}

function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="section about-inner">
        <div className="about-stamp" data-reveal aria-hidden="true">
          <span>CURIOUS<br />BY NATURE</span>
          <span className="stamp-star">✳</span>
        </div>
        <div className="about-copy" data-reveal>
          <p className="eyebrow">A LITTLE ABOUT ME <span className="eyebrow-rule" /></p>
          <h2 id="about-title">Good software starts with <em>curiosity.</em></h2>
          <p className="about-lede">
            I am Siyamukelo, a junior developer interested in how technology can expand what people are able to do. I enjoy exploring creativity, perspective, and the details that make software useful.
          </p>
          <div className="role-line">
            <span className="role-line__label">ROLES I HAVE HELD</span>
            <RoleTypewriter />
          </div>
          <p className="personal-note"><span className="personal-note__mark">P.S.</span> Outside code, I am probably thinking about Football Manager, rewatching Moneyball, or talking football, anime, and films.</p>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;