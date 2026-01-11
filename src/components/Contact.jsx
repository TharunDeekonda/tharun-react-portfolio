import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <div className="contact-header">
          <h2>Let’s Build Something Great</h2>
          <p>
            Have a project, idea, or opportunity in mind?
            I’d love to hear about it.
          </p>
        </div>

        <div className="contact-content">

          {/* LEFT: CONTACT INFO */}
          <div className="contact-info">
            <a href="mailto:tharundeekonda1805@gmail.com" className="contact-link">
              📧 tharundeekonda1805@gmail.com
            </a>

            <a href="tel:+91XXXXXXXXXX" className="contact-link">
              📞 +91 6305185581
            </a>

            <a
              href="https://wa.me/916305185581"
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              💬 WhatsApp Chat
            </a>
          </div>

          {/* RIGHT: CONTACT FORM */}
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Tell me about your project" rows="4" />

            <button type="submit">Send Message</button>
          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;
