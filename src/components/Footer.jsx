import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>
          © {new Date().getFullYear()} Tharun. All rights reserved.
        </p>
        <p className="footer-sub">
          Built with React • Designed for startups & businesses
        </p>
      </div>
    </footer>
  );
}

export default Footer;
