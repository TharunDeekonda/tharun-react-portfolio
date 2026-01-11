import "./Hero.css";
import profileImg from "../assets/images/profile.jpg";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        {/* LEFT CONTENT */}
        <div className="hero-content">
          <h1>
            I design & build <br />
            <span>web products</span> that startups trust.
          </h1>

          <p>
            Full-Stack Web Developer specializing in building scalable,
            high-quality websites and applications for startups,
            businesses, and entrepreneurs.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn-primary">
              Start a Project
            </a>
            <a href="#projects" className="btn-secondary">
              View Work
            </a>
          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="hero-visual">
          <div className="hero-photo-box">
            <img
              src={profileImg}
              alt="Tharun - Full Stack Developer"
              loading="lazy"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
