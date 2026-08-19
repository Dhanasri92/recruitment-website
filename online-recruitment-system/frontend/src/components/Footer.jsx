import {
  FiArrowUpRight,
  FiBriefcase,
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiTwitter,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import "../styles/footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-section">
            <Link to="/" className="footer-brand">
              <span className="footer-brand-mark">
                <FiBriefcase />
              </span>

              <span>
                Career<span>Bridge</span>
              </span>
            </Link>

            <p className="footer-description">
              Connecting talented people with meaningful career
              opportunities and helping employers discover the right talent.
            </p>

            <div className="footer-socials">
              <a href="#" aria-label="LinkedIn">
                <FiLinkedin />
              </a>

              <a href="#" aria-label="Twitter">
                <FiTwitter />
              </a>

              <a href="#" aria-label="Facebook">
                <FiFacebook />
              </a>

              <a href="#" aria-label="Instagram">
                <FiInstagram />
              </a>
            </div>
          </div>

          <div className="footer-column">
            <h3>For Applicants</h3>

            <Link to="/jobs">Browse Jobs</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Create Account</Link>
          </div>

          <div className="footer-column">
            <h3>CareerBridge</h3>

            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-column footer-contact">
            <h3>Get in Touch</h3>

            <a href="mailto:support@careerbridge.com">
              <FiMail />
              support@careerbridge.com
            </a>

            <p>
              Have questions about opportunities or your application?
            </p>

            <a href="#contact" className="footer-contact-link">
              Contact support
              <FiArrowUpRight />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} CareerBridge. All rights reserved.
          </p>

          <div className="footer-bottom-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;