import { useEffect, useMemo, useState } from "react";
import {
  FiArrowRight,
  FiBriefcase,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiFileText,
  FiMapPin,
  FiTrendingUp,
  FiUser,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  getApplicationsByApplicantEmail,
} from "../../utils/applicationStorage";
import "../../styles/applicant-dashboard.css";

function ApplicantDashboard() {
  const { user } = useAuth();

  const [applications, setApplications] =
    useState([]);

  useEffect(() => {
    const email =
      user?.email ||
      "applicant@careerbridge.com";

    setApplications(
      getApplicationsByApplicantEmail(
        email,
      ),
    );
  }, [user]);

  const pendingApplications = useMemo(
    () =>
      applications.filter(
        (application) =>
          application.status ===
          "Pending",
      ).length,
    [applications],
  );

  const shortlistedApplications =
    useMemo(
      () =>
        applications.filter(
          (application) =>
            application.status ===
            "Shortlisted",
        ).length,
      [applications],
    );

  const interviewApplications =
    useMemo(
      () =>
        applications.filter(
          (application) =>
            application.status ===
            "Interview",
        ).length,
      [applications],
    );

  const recentApplications =
    applications.slice(0, 4);

  const stats = [
    {
      label: "Total Applications",
      value: applications.length,
      icon: <FiFileText />,
      className:
        "applications-stat",
    },
    {
      label: "Under Review",
      value: pendingApplications,
      icon: <FiClock />,
      className: "review-stat",
    },
    {
      label: "Shortlisted",
      value: shortlistedApplications,
      icon: <FiCheckCircle />,
      className:
        "shortlisted-stat",
    },
    {
      label: "Interviews",
      value: interviewApplications,
      icon: <FiCalendar />,
      className: "views-stat",
    },
  ];

  return (
    <main className="applicant-dashboard">
      <section className="dashboard-hero">
        <div className="container dashboard-hero-container">
          <div>
            <span className="dashboard-eyebrow">
              Applicant Dashboard
            </span>

            <h1>
              Welcome back,
              <span>
                {user?.name ||
                  "Applicant"}
                !
              </span>
            </h1>

            <p>
              Keep track of your applications, discover new
              opportunities, and stay on top of your career journey.
            </p>
          </div>

          <Link
            to="/jobs"
            className="dashboard-primary-button"
          >
            Explore Jobs
            <FiArrowRight />
          </Link>
        </div>
      </section>

      <section className="dashboard-content page-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat) => (
              <article
                className={`dashboard-stat-card ${stat.className}`}
                key={stat.label}
              >
                <div className="dashboard-stat-icon">
                  {stat.icon}
                </div>

                <div>
                  <strong>
                    {stat.value}
                  </strong>

                  <span>
                    {stat.label}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="dashboard-main-grid">
            <section className="dashboard-panel applications-panel">
              <div className="dashboard-panel-header">
                <div>
                  <span className="panel-eyebrow">
                    Recent activity
                  </span>

                  <h2>
                    Recent Applications
                  </h2>
                </div>

                <Link to="/applicant/applications">
                  View All
                  <FiArrowRight />
                </Link>
              </div>

              <div className="applications-list">
                {recentApplications.length >
                0 ? (
                  recentApplications.map(
                    (application) => (
                      <article
                        className="dashboard-application"
                        key={application.id}
                      >
                        <div className="application-company-logo">
                          {application.company.charAt(
                            0,
                          )}
                        </div>

                        <div className="dashboard-application-info">
                          <h3>
                            {
                              application.jobTitle
                            }
                          </h3>

                          <p>
                            {
                              application.company
                            }
                          </p>

                          <div className="dashboard-application-meta">
                            <span>
                              <FiMapPin />
                              {
                                application.location
                              }
                            </span>

                            <span>
                              <FiCalendar />
                              Applied{" "}
                              {
                                application.appliedOn
                              }
                            </span>
                          </div>
                        </div>

                        <span
                          className={`application-status ${application.status
                            .toLowerCase()
                            .replace(
                              " ",
                              "-",
                            )}`}
                        >
                          {
                            application.status
                          }
                        </span>
                      </article>
                    ),
                  )
                ) : (
                  <div className="dashboard-empty-state">
                    <FiFileText />

                    <h3>
                      No applications yet
                    </h3>

                    <p>
                      Explore available jobs and submit your first
                      application.
                    </p>

                    <Link
                      to="/jobs"
                      className="profile-action"
                    >
                      Explore Jobs
                      <FiArrowRight />
                    </Link>
                  </div>
                )}
              </div>
            </section>

            <aside className="dashboard-side-column">
              <section className="dashboard-panel profile-panel">
                <div className="profile-card-top">
                  <div className="profile-avatar">
                    <FiUser />
                  </div>

                  <div>
                    <span className="panel-eyebrow">
                      Your profile
                    </span>

                    <h2>
                      Profile Completion
                    </h2>
                  </div>
                </div>

                <div className="profile-progress">
                  <div className="progress-track">
                    <span />
                  </div>

                  <div className="progress-details">
                    <strong>
                      75%
                    </strong>

                    <span>
                      Almost there!
                    </span>
                  </div>
                </div>

                <p>
                  Complete your profile to improve your chances
                  of getting noticed by employers.
                </p>

                <Link
                  to="/applicant/profile"
                  className="profile-action"
                >
                  Complete Profile
                  <FiArrowRight />
                </Link>
              </section>

              <section className="dashboard-panel quick-actions-panel">
                <span className="panel-eyebrow">
                  Quick actions
                </span>

                <h2>
                  What would you like to do?
                </h2>

                <div className="quick-actions">
                  <Link
                    to="/jobs"
                    className="quick-action"
                  >
                    <span className="quick-action-icon">
                      <FiBriefcase />
                    </span>

                    <span>
                      <strong>
                        Find Jobs
                      </strong>

                      <small>
                        Explore new opportunities
                      </small>
                    </span>

                    <FiArrowRight />
                  </Link>

                  <Link
                    to="/applicant/applications"
                    className="quick-action"
                  >
                    <span className="quick-action-icon">
                      <FiFileText />
                    </span>

                    <span>
                      <strong>
                        My Applications
                      </strong>

                      <small>
                        Track your applications
                      </small>
                    </span>

                    <FiArrowRight />
                  </Link>

                  <Link
                    to="/applicant/profile"
                    className="quick-action"
                  >
                    <span className="quick-action-icon">
                      <FiUser />
                    </span>

                    <span>
                      <strong>
                        My Profile
                      </strong>

                      <small>
                        Update your information
                      </small>
                    </span>

                    <FiArrowRight />
                  </Link>
                </div>
              </section>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ApplicantDashboard;