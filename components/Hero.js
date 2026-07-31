export default function Hero() {
  return (
    <header className="hero">
      <div className="wrap hero-grid">
        <div className="hero-left">
          <span className="mono eyebrow">Hello, I&apos;m</span>
          <h1 className="hero-name">Ali Shozab</h1>
          <p className="mono hero-role">
            Computer Science Student &amp; Full-Stack AI Developer
          </p>
          <p className="hero-bio">
            I build full-stack web apps with AI woven into the product — from
            AI-driven e-commerce features to image forensics and
            conversational tools. Currently finishing my BSCS at Air
            University.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn primary">
              View projects
            </a>
            <a href="#contact" className="btn ghost">
              Get in touch
            </a>
          </div>
          <div className="tech-row">
            <span className="tech-chip">React</span>
            <span className="tech-chip">Next.js</span>
            <span className="tech-chip">Node.js</span>
            <span className="tech-chip">NLP</span>
            <span className="tech-chip">ML</span>
            <span className="tech-chip">MongoDB</span>
          </div>
        </div>

        <div className="hero-right">
          <div className="avatar-card">
            <div className="avatar-circle">AS</div>
            <p className="avatar-name">Ali Shozab</p>
            <p className="avatar-role mono">AI &amp; Web Developer</p>
          </div>
          <div className="stat-card">
            <div className="stat-num">
              4<span className="mono" style={{ fontSize: 16 }}>yrs</span>
            </div>
            <div className="stat-label">BSCS · Air University</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">7</div>
            <div className="stat-label">Projects shipped</div>
          </div>
          <div className="stat-card">
            <div className="stat-num">3</div>
            <div className="stat-label">AI-integrated apps</div>
          </div>
        </div>
      </div>
    </header>
  );
}
