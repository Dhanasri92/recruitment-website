import {
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  FiBriefcase,
  FiCalendar,
  FiChevronDown,
  FiClock,
  FiEye,
  FiFileText,
  FiMapPin,
  FiSearch,
} from "react-icons/fi";
import {
  Link,
} from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  getApplicationsByApplicantEmail,
} from "../../utils/applicationStorage";
import "../../styles/my-applications.css";

const filters = [
  "All Applications",
  "Pending",
  "Shortlisted",
  "Interview",
  "Rejected",
];

function MyApplications() {
  const { user } = useAuth();

  const [applications, setApplications] =
    useState([]);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All Applications");

  useEffect(() => {
    const applicantEmail =
      user?.email ||
      "applicant@careerbridge.com";

    setApplications(
      getApplicationsByApplicantEmail(
        applicantEmail,
      ),
    );
  }, [user]);

  const filteredApplications =
    useMemo(() => {
      const normalizedSearch =
        searchTerm
          .trim()
          .toLowerCase();

      return applications.filter(
        (application) => {
          const matchesSearch =
            !normalizedSearch ||
            application.jobTitle
              .toLowerCase()
              .includes(
                normalizedSearch,
              ) ||
            application.company
              .toLowerCase()
              .includes(
                normalizedSearch,
              );

          const matchesStatus =
            statusFilter ===
              "All Applications" ||
            application.status ===
              statusFilter;

          return (
            matchesSearch &&
            matchesStatus
          );
        },
      );
    }, [
      applications,
      searchTerm,
      statusFilter,
    ]);

  const totalApplications =
    applications.length;

  const pendingApplications =
    applications.filter(
      (application) =>
        application.status ===
        "Pending",
    ).length;

  const shortlistedApplications =
    applications.filter(
      (application) =>
        application.status ===
        "Shortlisted",
    ).length;

  const interviewApplications =
    applications.filter(
      (application) =>
        application.status ===
        "Interview",
    ).length;

  return (
    <main className="my-applications-page">
      <section className="applications-page-header">
        <div className="container">
          <span className="section-eyebrow">
            Applicant Portal
          </span>

          <h1>My Applications</h1>

          <p>
            Track your applications and stay updated on your
            recruitment journey.
          </p>
        </div>
      </section>

      <section className="my-applications-content page-section">
        <div className="container">
          <div className="application-summary-grid">
            <article className="application-summary-card">
              <div className="application-summary-icon total">
                <FiFileText />
              </div>

              <div>
                <strong>
                  {totalApplications}
                </strong>

                <span>
                  Total Applications
                </span>
              </div>
            </article>

            <article className="application-summary-card">
              <div className="application-summary-icon pending">
                <FiClock />
              </div>

              <div>
                <strong>
                  {pendingApplications}
                </strong>

                <span>
                  Under Review
                </span>
              </div>
            </article>

            <article className="application-summary-card">
              <div className="application-summary-icon shortlisted">
                <FiBriefcase />
              </div>

              <div>
                <strong>
                  {shortlistedApplications}
                </strong>

                <span>
                  Shortlisted
                </span>
              </div>
            </article>

            <article className="application-summary-card">
              <div className="application-summary-icon interview">
                <FiCalendar />
              </div>

              <div>
                <strong>
                  {interviewApplications}
                </strong>

                <span>
                  Interview
                </span>
              </div>
            </article>
          </div>

          <div className="applications-toolbar">
            <div className="applications-search">
              <FiSearch />

              <input
                type="text"
                placeholder="Search by job or company"
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(
                    event.target.value,
                  )
                }
              />
            </div>

            <div className="applications-filter">
              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(
                    event.target.value,
                  )
                }
              >
                {filters.map(
                  (filter) => (
                    <option
                      key={filter}
                      value={filter}
                    >
                      {filter}
                    </option>
                  ),
                )}
              </select>

              <FiChevronDown />
            </div>
          </div>

          <div className="applications-results-header">
            <div>
              <h2>
                Your Applications
              </h2>

              <p>
                {filteredApplications.length}{" "}
                {filteredApplications.length ===
                1
                  ? "application"
                  : "applications"}{" "}
                shown
              </p>
            </div>

            <Link
              to="/jobs"
              className="browse-jobs-link"
            >
              Browse More Jobs
            </Link>
          </div>

          <div className="applications-table-wrapper">
            {filteredApplications.length >
            0 ? (
              <div className="applications-table">
                <div className="applications-table-head">
                  <span>Job</span>
                  <span>Location</span>
                  <span>Applied</span>
                  <span>Status</span>
                  <span>Action</span>
                </div>

                {filteredApplications.map(
                  (application) => (
                    <article
                      className="application-table-row"
                      key={application.id}
                    >
                      <div className="application-job-cell">
                        <div className="application-row-logo">
                          {application.company.charAt(
                            0,
                          )}
                        </div>

                        <div>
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

                          <span className="application-job-type">
                            {
                              application.status
                            }
                          </span>
                        </div>
                      </div>

                      <div className="application-location-cell">
                        <FiMapPin />
                        <span>
                          {
                            application.location
                          }
                        </span>
                      </div>

                      <div className="application-date-cell">
                        <FiCalendar />
                        <span>
                          {
                            application.appliedOn
                          }
                        </span>
                      </div>

                      <div>
                        <span
                          className={`application-status-badge ${application.status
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
                      </div>

                      <Link
                        to={`/jobs/${application.jobId}`}
                        className="application-view-button"
                      >
                        <FiEye />
                        View
                      </Link>
                    </article>
                  ),
                )}
              </div>
            ) : (
              <div className="applications-empty-state">
                <div className="applications-empty-icon">
                  <FiFileText />
                </div>

                <h3>
                  {applications.length ===
                  0
                    ? "No applications yet"
                    : "No applications found"}
                </h3>

                <p>
                  {applications.length ===
                  0
                    ? "Start exploring jobs and submit your first application."
                    : "Try changing your search or status filter."}
                </p>

                <Link
                  to="/jobs"
                  className="job-primary-button"
                >
                  Browse Jobs
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default MyApplications;