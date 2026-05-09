function Projects() {
  const projects = [
    {
      title: 'Weather App',
      desc: 'Live weather data using OpenWeatherMap API',
      tech: ['HTML', 'CSS', 'JavaScript', 'API'],
      link: 'https://weather-app-js-five-swart.vercel.app/'
    },
    {
      title: 'Todo App',
      desc: 'Task manager with localStorage persistence',
      tech: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://todo-app-eight-gilt-65.vercel.app/'
    },
    
    {
      title: 'Quiz App',
      desc: 'Interactive quiz with score tracking',
      tech: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://quiz-app-one-mu-72.vercel.app/'
    },
    {
      title: 'React Weather App',
      desc: 'Weather app rebuilt with React components',
      tech: ['React', 'API', 'CSS'],
      link: 'https://react-weather-rose-sigma.vercel.app/'
    },
    {
      title: 'React Todo App',
      desc: 'Todo app with React hooks and localStorage',
      tech: ['React', 'Hooks', 'CSS'],
      link: '#'
    },
    {
      title: 'Products Manager',
      desc: 'Full stack app with React, Node.js and Supabase',
      tech: ['React', 'Node.js', 'SQL', 'Supabase'],
      link: 'https://products-frontend-git-main-kuramagit79s-projects.vercel.app/'
    },
    {
    title: 'Portfolio Website',
    desc: 'Personal portfolio built with React showcasing all projects',
    tech: ['React', 'CSS', 'Vercel'],
    link: 'https://portfolio-ochre-xi-855wjrgiva.vercel.app/'
    },
  ];

  return (
    <section className="projects" id="projects">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
            <div className="tech-stack">
              {project.tech.map((t, i) => (
                <span className="tech-badge" key={i}>{t}</span>
              ))}
            </div>
            <a href={project.link} className="project-link" target="_blank">
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;