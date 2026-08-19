import {
  FiArrowRight,
  FiBriefcase,
  FiCheckCircle,
  FiMapPin,
  FiSearch,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import "../../src/styles/home.css";

const categories = [
  {
    title: "Software Development",
    description: "Build and maintain modern software solutions.",
    icon: <FiBriefcase />,
    jobs: "120+ Jobs",
  },
  {
    title: "Data & Analytics",
    description: "Turn data into insights and business decisions.",
    icon: <FiTrendingUp />,
    jobs: "85+ Jobs",
  },
  {
    title: "Design & Creative",
    description: "Create experiences people love to use.",
    icon: <FiUsers />,
    jobs: "60+ Jobs",
  },
];

const benefits = [
  "Verified job opportunities",
  "Simple and secure applications",
  "Track your application status",
];

function Home() {
  return (
    <main>
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <span className="hero-eyebrow">
              Your career. Your next opportunity.
            </span>

            <h1 className="hero-title">
              Find the right job.
              <span> Build the right future.</span>
            </h1>

            <p className="hero-description">
              Explore opportunities from growing companies, discover roles
              that match your skills, and take the next step in your career
              with CareerBridge.
            </p>

            <form className="job-search-form">
              <div className="search-field">
                <FiSearch className="search-icon" />

                <input
                  type="text"
                  placeholder="Job title, keyword or company"
                  aria-label="Job title, keyword or company"
                />
              </div>

              <div className="search-field">
                <FiMapPin className="search-icon" />

                <input
                  type="text"
                  placeholder="Location"
                  aria-label="Location"
                />
              </div>

              <button type="submit" className="hero-search-button">
                Search Jobs
              </button>
            </form>

            <div className="hero-benefits">
              {benefits.map((benefit) => (
                <div className="hero-benefit" key={benefit}>
                  <FiCheckCircle />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card main-hero-card">
              <div className="hero-card-header">
                <div>
                  <p className="hero-card-label">Featured opportunity</p>
                  <h2>Software Engineer</h2>
                </div>

                <span className="hero-card-badge">New</span>
              </div>

              <div className="hero-company">
                <div className="company-logo">A</div>

                <div>
                  <strong>Atlas Technologies</strong>
                  <span>Hyderabad, India</span>
                </div>
              </div>

              <div className="hero-job-details">
                <span>Full-time</span>
                <span>₹6–10 LPA</span>
                <span>2+ Years</span>
              </div>

              <Link to="/jobs" className="hero-card-link">
                Explore opportunities
                <FiArrowRight />
              </Link>
            </div>

            <div className="floating-card application-card">
              <div className="floating-icon">
                <FiCheckCircle />
              </div>

              <div>
                <strong>Application tracked</strong>
                <span>You're up to date</span>
              </div>
            </div>

            <div className="floating-card jobs-card">
              <div className="floating-icon">
                <FiBriefcase />
              </div>

              <div>
                <strong>500+ Opportunities</strong>
                <span>Across multiple industries</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="categories-section page-section">
        <div className="container">
          <div className="section-header centered-header">
            <span className="section-eyebrow">Explore opportunities</span>

            <h2 className="section-title">
              Find jobs in your field
            </h2>

            <p className="section-subtitle">
              Explore popular career categories and discover opportunities
              that match your interests and expertise.
            </p>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <Link
                to="/jobs"
                className="category-card"
                key={category.title}
              >
                <div className="category-icon">{category.icon}</div>

                <div className="category-content">
                  <h3>{category.title}</h3>

                  <p>{category.description}</p>

                  <span>
                    {category.jobs}
                    <FiArrowRight />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-container">
          <div>
            <span className="section-eyebrow light-eyebrow">
              Ready to take the next step?
            </span>

            <h2>
              Your next opportunity could be closer than you think.
            </h2>

            <p>
              Create your CareerBridge profile and start exploring
              opportunities that fit your career goals.
            </p>
          </div>

          <Link to="/register" className="cta-button">
            Create Your Profile
            <FiArrowRight />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;