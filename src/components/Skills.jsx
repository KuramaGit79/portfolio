function Skills() {
  const skills = [
    { name: 'HTML', level: '100%' },
    { name: 'CSS', level: '95%' },
    { name: 'JavaScript', level: '90%' },
    { name: 'React', level: '85%' },
    { name: 'Node.js', level: '80%' },
    { name: 'SQL', level: '75%' },
    { name: 'Git & GitHub', level: '75%' },
    { name: 'REST APIs', level: '85%' },
  ];

  return (
    <section className="skills" id="skills">
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-item" key={index}>
            <div className="skill-header">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-percent">{skill.level}</span>
            </div>
            <div className="skill-bar">
              <div className="skill-fill" style={{ width: skill.level }}></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;