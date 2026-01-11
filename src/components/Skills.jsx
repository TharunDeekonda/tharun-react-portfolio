import "./Skills.css";

function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="skills-container">

        <div className="skills-header">
          <h2>What I Do</h2>
          <p>
            I focus on building reliable, scalable web solutions
            that solve real business problems.
          </p>
        </div>

        <div className="skills-grid">

          <div className="skill-card">
            <h3>Frontend Engineering</h3>
            <p className="skill-tools">
              HTML • CSS • JavaScript • React • Angular • Bootstrap
            </p>
            <p className="skill-desc">
              I create clean, responsive, and user-friendly interfaces
              with a strong focus on performance and usability.
            </p>
          </div>

          <div className="skill-card">
            <h3>Backend Development</h3>
            <p className="skill-tools">
              Java • Python
            </p>
            <p className="skill-desc">
              I build secure and scalable backend systems, APIs,
              and business logic that power modern applications.
            </p>
          </div>

          <div className="skill-card">
            <h3>Database & Data</h3>
            <p className="skill-tools">
              SQL • MySQL
            </p>
            <p className="skill-desc">
              I design efficient database structures and ensure
              data integrity, performance, and reliability.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;
