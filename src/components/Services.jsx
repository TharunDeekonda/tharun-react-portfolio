import "./Services.css";

function Services() {
  return (
    <section className="services" id="services">
      <div className="services-container">

        <div className="services-header">
          <h2>Services</h2>
          <p>
            I help startups, businesses, and individuals turn ideas
            into reliable, high-quality web products.
          </p>
        </div>

        <div className="services-grid">

          <div className="service-card">
            <h3>Startup MVP Development</h3>
            <p>
              From idea to launch, I build scalable MVPs that help
              startups validate ideas quickly and effectively.
            </p>
          </div>

          <div className="service-card">
            <h3>Business Websites</h3>
            <p>
              Professional, responsive websites designed to represent
              your brand and convert visitors into customers.
            </p>
          </div>

          <div className="service-card">
            <h3>Full-Stack Web Applications</h3>
            <p>
              Complete web solutions including frontend, backend,
              and database integration tailored to your needs.
            </p>
          </div>

          <div className="service-card">
            <h3>Custom Web Solutions</h3>
            <p>
              Have a unique requirement? I design and build custom
              solutions based exactly on your business goals.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Services;
