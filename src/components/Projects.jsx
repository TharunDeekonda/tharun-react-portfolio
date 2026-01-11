import "./Projects.css";

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects-container">

        <div className="projects-header">
          <h2>Selected Projects</h2>
          <p>
            A few examples of projects where I focused on clean design,
            scalable architecture, and real business needs.
          </p>
        </div>

        <div className="projects-grid">

          <div className="project-card">
            <h3>E-Commerce Web Application</h3>
            <p className="project-desc">
              Developed a full-stack e-commerce platform with product
              listings, authentication, and order management.
            </p>
            <p className="project-tech">
              React • Java • MySQL
            </p>
            <div className="project-actions">
              <a href="#" className="project-btn primary">Live Demo</a>
              <a href="#" className="project-btn secondary">Source Code</a>
            </div>
          </div>

          <div className="project-card">
            <h3>Admin Dashboard</h3>
            <p className="project-desc">
              Built a responsive dashboard to manage users, data,
              and reports with a focus on usability and performance.
            </p>
            <p className="project-tech">
              React • Angular • SQL
            </p>
            <div className="project-actions">
              <a href="#" className="project-btn primary">Live Demo</a>
              <a href="#" className="project-btn secondary">Source Code</a>
            </div>
          </div>

          <div className="project-card">
            <h3>Business Website</h3>
            <p className="project-desc">
              Designed and developed a modern business website
              optimized for speed, SEO, and mobile responsiveness.
            </p>
            <p className="project-tech">
              HTML • CSS • JavaScript • Bootstrap
            </p>
            <div className="project-actions">
              <a href="#" className="project-btn primary">Live Demo</a>
              <a href="#" className="project-btn secondary">Source Code</a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Projects;
