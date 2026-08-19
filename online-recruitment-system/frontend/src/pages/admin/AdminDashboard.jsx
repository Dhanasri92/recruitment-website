import { useEffect, useMemo, useState } from "react";
import {
  FiArrowRight,
  FiBriefcase,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiFileText,
  FiMapPin,
  FiPlus,
  FiUsers,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import {
  getApplications,
} from "../../utils/applicationStorage";
import {
  getApplicants,
} from "../../utils/applicantStorage";
import {
  getJobs,
} from "../../utils/jobStorage";
import "../../styles/admin-dashboard.css";

function AdminDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] =
    useState([]);
  const [applicants, setApplicants] =
    useState([]);

  useEffect(() => {
    setJobs(getJobs());
    setApplications(getApplications());
    setApplicants(getApplicants());
  }, []);

  const activeJobs = useMemo(
    () =>
      jobs.filter(
        (job) =>
          job.status === "Active",
      ).length,
    [jobs],
  );

  const pendingApplications =
    useMemo(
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
    useMemo(
      () =>
        applications.slice(0, 4),
      [applications],
    );

  const recentJobs = useMemo(() => {
    return jobs.slice(0, 4).map(
      (job) => ({
        ...job,

        applicationCount:
          applications.filter(
            (application) =>
              Number(
                application.jobId,
              ) === Number(job.id),
          ).length,
      }),
    );
  }, [jobs, applications]);

  const stats = [
    {
      label: "Active Job Posts",
      value: activeJobs,
      change: `${jobs.length} total job posts`,
      icon: <FiBriefcase />,
      className:
        "admin-jobs-stat",
    },
    {
      label: "Total Applications",
      value: applications.length,
      change: `${pendingApplications} pending review`,
      icon: <FiFileText />,
      className:
        "admin-applications-stat",
    },
    {
      label: "Total Applicants",
      value: applicants.length,
      change: `${shortlistedApplications} shortlisted`,
      icon: <FiUsers />,
      className:
        "admin-applicants-stat",
    },
    {
      label: "Pending Reviews",
      value: pendingApplications,
      change: `${interviewApplications} interview stage`,
      icon: <FiClock />,
      className:
        "admin-pending-stat",
    },
  ];

  return (
    <main className="admin-dashboard">
      <section className="admin-dashboard-header">
        <div className="container admin-header-container">
          <div>
            <span className="admin-eyebrow">
              Administration
            </span>

            <h1>
              Recruitment overview
            </h1>

            <p>
              Monitor job postings, applications, and applicants
              from one place.
            </p>
          </div>

          <Link
            to="/admin/jobs/add"
            className="admin-primary-button"
          >
            <FiPlus />
            Post New Job
          </Link>
        </div>
      </section>

      <section className="admin-dashboard-content page-section">
        <div className="container">
          <div className="admin-stats-grid">
            {stats.map((stat) => (
              <article
                className={`admin-stat-card ${stat.className}`}
                key={stat.label}
              >
                <div className="admin-stat-icon">
                  {stat.icon}
                </div>

                <div className="admin-stat-content">
                  <span>
                    {stat.label}
                  </span>

                  <strong>
                    {stat.value}
                  </strong>

                  <small>
                    {stat.change}
                  </small>
                </div>
              </article>
            ))}
          </div>

          <div className="admin-quick-actions">
            <div className="admin-section-heading">
              <div>
                <span className="admin-panel-eyebrow">
                  Quick actions
                </span>

                <h2>
                  Manage your recruitment process
                </h2>
              </div>
            </div>

            <div className="admin-action-grid">
              <Link
                to="/admin/jobs"
                className="admin-action-card"
              >
                <div className="admin-action-icon">
                  <FiBriefcase />
                </div>

                <div>
                  <strong>
                    Manage Jobs
                  </strong>

                  <span>
                    Create, edit and manage job posts.
                  </span>
                </div>

                <FiArrowRight />
              </Link>

              <Link
                to="/admin/applications"
                className="admin-action-card"
              >
                <div className="admin-action-icon">
                  <FiFileText />
                </div>

                <div>
                  <strong>
                    Review Applications
                  </strong>

                  <span>
                    View and update applicant applications.
                  </span>
                </div>

                <FiArrowRight />
              </Link>

              <Link
                to="/admin/applicants"
                className="admin-action-card"
              >
                <div className="admin-action-icon">
                  <FiUsers />
                </div>

                <div>
                  <strong>
                    Applicant Records
                  </strong>

                  <span>
                    Browse and review applicant profiles.
                  </span>
                </div>

                <FiArrowRight />
              </Link>
            </div>
          </div>

          <div className="admin-dashboard-grid">
            <section className="admin-panel">
              <div className="admin-panel-header">
                <div>
                  <span className="admin-panel-eyebrow">
                    Latest activity
                  </span>

                  <h2>
                    Recent Applications
                  </h2>
                </div>

                <Link to="/admin/applications">
                  View All
                  <FiArrowRight />
                </Link>
              </div>

              <div className="admin-applications-list">
                {recentApplications.length >
                0 ? (
                  recentApplications.map(
                    (application) => (
                      <article
                        className="admin-application-row"
                        key={application.id}
                      >
                        <div className="admin-applicant-avatar">
                          {application.applicantName.charAt(
                            0,
                          )}
                        </div>

                        <div className="admin-application-info">
                          <h3>
                            {
                              application.applicantName
                            }
                          </h3>

                          <p>
                            {
                              application.jobTitle
                            }
                          </p>

                          <span>
                            Applied{" "}
                            {
                              application.appliedOn
                            }
                          </span>
                        </div>

                        <span
                          className={`admin-status-badge ${application.status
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

                        <Link
                          to={`/admin/applications/${application.id}`}
                          className="admin-view-button"
                        >
                          View
                        </Link>
                      </article>
                    ),
                  )
                ) : (
                  <div className="admin-dashboard-empty">
                    No applications yet.
                  </div>
                )}
              </div>
            </section>

            <section className="admin-panel">
              <div className="admin-panel-header">
                <div>
                  <span className="admin-panel-eyebrow">
                    Job management
                  </span>

                  <h2>
                    Recent Job Posts
                  </h2>
                </div>

                <Link to="/admin/jobs">
                  View All
                  <FiArrowRight />
                </Link>
              </div>

              <div className="admin-jobs-list">
                {recentJobs.length >
                0 ? (
                  recentJobs.map(
                    (job) => (
                      <article
                        className="admin-job-row"
                        key={job.id}
                      >
                        <div className="admin-job-icon">
                          <FiBriefcase />
                        </div>

                        <div className="admin-job-info">
                          <h3>
                            {job.title}
                          </h3>

                          <div>
                            <span>
                              <FiMapPin />
                              {job.location}
                            </span>

                            <span>
                              <FiCalendar />
                              {job.posted}
                            </span>
                          </div>
                        </div>

                        <div className="admin-job-applications">
                          <strong>
                            {
                              job.applicationCount
                            }
                          </strong>

                          <span>
                            Applications
                          </span>
                        </div>
                      </article>
                    ),
                  )
                ) : (
                  <div className="admin-dashboard-empty">
                    No jobs available.
                  </div>
                )}
              </div>

              <Link
                to="/admin/jobs/add"
                className="admin-add-job-link"
              >
                <FiPlus />
                Add New Job Post
              </Link>
            </section>
          </div>

          <div className="admin-attention-card">
            <div className="admin-attention-icon">
              <FiCheckCircle />
            </div>

            <div>
              <strong>
                Recruitment activity overview
              </strong>

              <p>
                There are{" "}
                <strong>
                  {pendingApplications}
                </strong>{" "}
                applications currently waiting for review.
              </p>
            </div>

            <Link to="/admin/applications">
              Review Applications
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default AdminDashboard;