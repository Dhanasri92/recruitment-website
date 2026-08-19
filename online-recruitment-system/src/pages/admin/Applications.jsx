import { useEffect, useMemo, useState } from "react";
import {
  FiBriefcase,
  FiChevronDown,
  FiClock,
  FiEye,
  FiFileText,
  FiFilter,
  FiMapPin,
  FiSearch,
  FiUsers,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import {
  getApplications,
  updateApplicationStatus,
} from "../../utils/applicationStorage";
import "../../styles/admin-applications.css";

const statusOptions = [
  "All Statuses",
  "Pending",
  "Shortlisted",
  "Interview",
  "Rejected",
];

function Applications() {
  const [applications, setApplications] =
    useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("All Statuses");

  useEffect(() => {
    setApplications(getApplications());
  }, []);

  const filteredApplications = useMemo(() => {
    const normalizedSearch =
      searchTerm.trim().toLowerCase();

    return applications.filter((application) => {
      const matchesSearch =
        !normalizedSearch ||
        application.applicantName
          .toLowerCase()
          .includes(normalizedSearch) ||
        application.jobTitle
          .toLowerCase()
          .includes(normalizedSearch) ||
        application.company
          .toLowerCase()
          .includes(normalizedSearch);

      const matchesStatus =
        statusFilter === "All Statuses" ||
        application.status === statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    });
  }, [
    applications,
    searchTerm,
    statusFilter,
  ]);

  const handleStatusChange = (
    applicationId,
    newStatus,
  ) => {
    setApplications(
      updateApplicationStatus(
        applicationId,
        newStatus,
      ),
    );
  };

  const totalApplications =
    applications.length;

  const pendingApplications =
    applications.filter(
      (application) =>
        application.status === "Pending",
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
        application.status === "Interview",
    ).length;

  return (
    <main className="admin-applications-page">
      <section className="admin-applications-header">
        <div className="admin-content-container">
          <div>
            <span className="admin-eyebrow">
              Application Management
            </span>

            <h1>Applications</h1>

            <p>
              Review applications, evaluate candidates, and
              update recruitment progress.
            </p>
          </div>
        </div>
      </section>

      <section className="admin-applications-content">
        <div className="admin-content-container">
          <div className="applications-admin-stats">
            <article className="applications-admin-stat">
              <div className="applications-admin-stat-icon total">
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

            <article className="applications-admin-stat">
              <div className="applications-admin-stat-icon pending">
                <FiClock />
              </div>

              <div>
                <strong>
                  {pendingApplications}
                </strong>

                <span>
                  Pending Review
                </span>
              </div>
            </article>

            <article className="applications-admin-stat">
              <div className="applications-admin-stat-icon shortlisted">
                <FiUsers />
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

            <article className="applications-admin-stat">
              <div className="applications-admin-stat-icon interview">
                <FiBriefcase />
              </div>

              <div>
                <strong>
                  {interviewApplications}
                </strong>

                <span>
                  Interviews
                </span>
              </div>
            </article>
          </div>

          <div className="admin-applications-toolbar">
            <div className="admin-applications-search">
              <FiSearch />

              <input
                type="text"
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(
                    event.target.value,
                  )
                }
                placeholder="Search applicant, job or company"
              />
            </div>

            <div className="admin-application-filter">
              <FiFilter />

              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(
                    event.target.value,
                  )
                }
              >
                {statusOptions.map(
                  (status) => (
                    <option
                      key={status}
                      value={status}
                    >
                      {status}
                    </option>
                  ),
                )}
              </select>

              <FiChevronDown />
            </div>
          </div>

          <div className="admin-applications-results">
            <div className="admin-applications-results-header">
              <div>
                <h2>
                  Candidate Applications
                </h2>

                <p>
                  Showing{" "}
                  {
                    filteredApplications.length
                  }{" "}
                  of {applications.length}{" "}
                  applications
                </p>
              </div>
            </div>

            {filteredApplications.length >
            0 ? (
              <div className="admin-applications-table-wrapper">
                <div className="admin-applications-table">
                  <div className="admin-applications-table-header">
                    <span>Applicant</span>
                    <span>Job</span>
                    <span>Applied</span>
                    <span>Status</span>
                    <span>Action</span>
                  </div>

                  {filteredApplications.map(
                    (application) => (
                      <article
                        className="admin-application-table-row"
                        key={application.id}
                      >
                        <div className="admin-application-applicant-cell">
                          <div className="admin-application-avatar">
                            {application.applicantName.charAt(
                              0,
                            )}
                          </div>

                          <div>
                            <h3>
                              {
                                application.applicantName
                              }
                            </h3>

                            <p>
                              {
                                application.email
                              }
                            </p>

                            <span>
                              {
                                application.location
                              }
                            </span>
                          </div>
                        </div>

                        <div className="admin-application-job-cell">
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

                          <span>
                            <FiMapPin />
                            {
                              application.location
                            }
                          </span>
                        </div>

                        <div className="admin-application-date-cell">
                          <FiClock />

                          <span>
                            {
                              application.appliedOn
                            }
                          </span>
                        </div>

                        <div className="admin-application-status-cell">
                          <span
                            className={`admin-application-status ${application.status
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

                          <div className="admin-status-select">
                            <select
                              value={
                                application.status
                              }
                              onChange={(event) =>
                                handleStatusChange(
                                  application.id,
                                  event.target
                                    .value,
                                )
                              }
                            >
                              {statusOptions
                                .filter(
                                  (
                                    status,
                                  ) =>
                                    status !==
                                    "All Statuses",
                                )
                                .map(
                                  (
                                    status,
                                  ) => (
                                    <option
                                      key={
                                        status
                                      }
                                      value={
                                        status
                                      }
                                    >
                                      {status}
                                    </option>
                                  ),
                                )}
                            </select>

                            <FiChevronDown />
                          </div>
                        </div>

                        <Link
                          to={`/admin/applications/${application.id}`}
                          className="admin-application-view-button"
                        >
                          <FiEye />
                          View
                        </Link>
                      </article>
                    ),
                  )}
                </div>
              </div>
            ) : (
              <div className="admin-applications-empty">
                <div>
                  <FiSearch />
                </div>

                <h3>
                  No applications found
                </h3>

                <p>
                  Try changing your search or status
                  filter.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm("");
                    setStatusFilter(
                      "All Statuses",
                    );
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Applications;