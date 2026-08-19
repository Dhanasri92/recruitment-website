import {
  FiArrowLeft,
  FiBriefcase,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiMapPin,
} from "react-icons/fi";
import {
  Link,
  useParams,
} from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getJobs } from "../../utils/jobStorage";
import {
  hasAppliedToJob,
} from "../../utils/applicationStorage";
import "../../styles/job-details.css";

function JobDetails() {
  const { id } = useParams();
  const { user, isAuthenticated } =
    useAuth();

  const jobs = getJobs();

  const job = jobs.find(
    (item) =>
      Number(item.id) === Number(id),
  );

  const alreadyApplied =
    Boolean(
      isAuthenticated &&
        user?.role === "applicant" &&
        job &&
        hasAppliedToJob(
          user.email,
          job.id,
        ),
    );

  if (!job) {
    return (
      <main className="job-details-page">
        <div className="container">
          <div className="job-not-found">
            <div className="job-not-found-icon">
              <FiBriefcase />
            </div>

            <h1>
              Job not found
            </h1>

            <p>
              The opportunity you're looking for may no longer
              be available.
            </p>

            <Link
              to="/jobs"
              className="job-primary-button"
            >
              Browse Available Jobs
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="job-details-page">
      <section className="job-details-header">
        <div className="container">
          <Link
            to="/jobs"
            className="back-to-jobs"
          >
            <FiArrowLeft />
            Back to Jobs
          </Link>

          <div className="job-details-heading">
            <div className="job-details-company-logo">
              {job.company.charAt(0)}
            </div>

            <div className="job-details-title">
              <div className="job-details-title-row">
                <h1>
                  {job.title}
                </h1>

                <span>
                  {job.type}
                </span>
              </div>

              <p className="job-company-name">
                {job.company}
              </p>

              <div className="job-details-meta">
                <span>
                  <FiMapPin />
                  {job.location}
                </span>

                <span>
                  <FiBriefcase />
                  {job.experience}
                </span>

                <span>
                  {job.salary}
                </span>

                <span>
                  <FiClock />
                  Posted {job.posted}
                </span>
              </div>
            </div>

            <div className="job-header-action">
              {alreadyApplied ? (
                <div className="job-applied-badge">
                  <FiCheckCircle />
                  Application Submitted
                </div>
              ) : (
                <Link
                  to={`/jobs/${job.id}/apply`}
                  className="job-primary-button"
                >
                  Apply Now
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="job-details-content page-section">
        <div className="container">
          <div className="job-details-layout">
            <div className="job-details-main">
              <section className="job-info-section">
                <h2>
                  Job Description
                </h2>

                <p>
                  {job.description}
                </p>
              </section>

              <section className="job-info-section">
                <h2>
                  Key Responsibilities
                </h2>

                <ul className="job-details-list">
                  {(job.responsibilities ||
                    [
                      "Work closely with cross-functional teams to deliver high-quality solutions.",
                      "Build, maintain, and improve solutions related to the role.",
                      "Collaborate with team members and contribute to project goals.",
                      "Follow development and quality best practices.",
                    ]).map(
                    (responsibility) => (
                      <li
                        key={
                          responsibility
                        }
                      >
                        <FiCheckCircle />

                        <span>
                          {
                            responsibility
                          }
                        </span>
                      </li>
                    ),
                  )}
                </ul>
              </section>

              <section className="job-info-section">
                <h2>
                  Requirements
                </h2>

                <ul className="job-details-list">
                  {(job.requirements ||
                    [
                      "Relevant educational background or equivalent practical experience.",
                      "Strong problem-solving and communication skills.",
                      "Ability to work effectively in a collaborative environment.",
                      "Willingness to learn and contribute to team projects.",
                    ]).map(
                    (requirement) => (
                      <li
                        key={
                          requirement
                        }
                      >
                        <FiCheckCircle />

                        <span>
                          {requirement}
                        </span>
                      </li>
                    ),
                  )}
                </ul>
              </section>
            </div>

            <aside className="job-details-sidebar">
              <div className="apply-card">
                {alreadyApplied ? (
                  <>
                    <div className="already-applied-icon">
                      <FiCheckCircle />
                    </div>

                    <h3>
                      You've already applied
                    </h3>

                    <p>
                      Your application for this opportunity has
                      already been submitted.
                    </p>

                    <Link
                      to="/applicant/applications"
                      className="job-primary-button full-width-button"
                    >
                      View My Applications
                    </Link>
                  </>
                ) : (
                  <>
                    <h3>
                      Interested in this role?
                    </h3>

                    <p>
                      Take the next step and submit your application
                      for this opportunity.
                    </p>

                    <Link
                      to={`/jobs/${job.id}/apply`}
                      className="job-primary-button full-width-button"
                    >
                      Apply for this Job
                    </Link>
                  </>
                )}

                <div className="apply-card-divider" />

                <div className="job-summary-item">
                  <span>
                    <FiBriefcase />
                    Employment
                  </span>

                  <strong>
                    {job.type}
                  </strong>
                </div>

                <div className="job-summary-item">
                  <span>
                    <FiMapPin />
                    Location
                  </span>

                  <strong>
                    {job.location}
                  </strong>
                </div>

                <div className="job-summary-item">
                  <span>
                    Experience
                  </span>

                  <strong>
                    {job.experience}
                  </strong>
                </div>

                <div className="job-summary-item">
                  <span>
                    Salary
                  </span>

                  <strong>
                    {job.salary}
                  </strong>
                </div>

                <div className="job-summary-item">
                  <span>
                    <FiCalendar />
                    Posted
                  </span>

                  <strong>
                    {job.posted}
                  </strong>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}

export default JobDetails;