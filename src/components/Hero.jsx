function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <p className="hero-greeting">Hi, I'm</p>
        <h1 className="hero-name">Pritish</h1>
        <h2 className="hero-title">Full Stack Developer</h2>
        <p className="hero-desc">
          B.Com & MBA graduate turned Full Stack Developer.
          I build modern web applications using React, Node.js and SQL.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact" className="btn-secondary">Contact Me</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;