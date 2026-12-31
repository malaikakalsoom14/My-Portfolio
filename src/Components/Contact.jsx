import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedinIn,
  FaGithub,
  FaArrowUp,
  FaArrowRight
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="site-footer" id="contact">

      {/* ---------- top: heading + contact details ---------- */}
      <div className="footer-top">

        <div className="footer-intro">
          <span className="section-number">05</span>

          <h2>
            Let's work <br />
            <span className="gold">together.</span>
          </h2>

          <p>
            Have a project in mind or want to collaborate? I'd love to
            hear from you and create something amazing together.
          </p>

          <div className="footer-actions">
            <a href="mailto:malaikakalsoom14@gmail.com" className="footer-cta">
              Say Hello <FaArrowRight />
            </a>

            <a
              href="/MALAIKA_KALSOOM.pdf"
              download="Malaika_Kalsoom_CV.pdf"
              className="footer-cta outline"
            >
              Download CV
            </a>
          </div>
        </div>

        <div className="footer-contacts">

          <a href="mailto:malaikakalsoom14@gmail.com" className="contact-card">
            <span className="contact-icon"><FaEnvelope /></span>
            <span className="contact-text">
              <span className="contact-label">Email</span>
              <span className="contact-value">malaikakalsoom14@gmail.com</span>
            </span>
          </a>

          <a href="tel:+923349818047" className="contact-card">
            <span className="contact-icon"><FaPhoneAlt /></span>
            <span className="contact-text">
              <span className="contact-label">Phone</span>
              <span className="contact-value">+92 334 9818047</span>
            </span>
          </a>

          <div className="contact-card">
            <span className="contact-icon"><FaMapMarkerAlt /></span>
            <span className="contact-text">
              <span className="contact-label">Location</span>
              <span className="contact-value">Bahawalpur, Pakistan</span>
            </span>
          </div>

        </div>
      </div>

      {/* ---------- bottom bar ---------- */}
      <div className="footer-bottom">

        <div className="footer-brand">
          <span className="footer-logo">Malaika Kalsoom</span>
          <span className="footer-copy">
            © 2026 Malaika Kalsoom. All rights reserved.
          </span>
        </div>

        <nav className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
        </nav>

        <div className="footer-social">
          <a
            href="https://www.linkedin.com/in/malaika-kalsoom-b98492290/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>

          <a
            href="https://github.com/malaikakalsoom14"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a href="#home" className="to-top" aria-label="Back to top">
            <FaArrowUp />
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
