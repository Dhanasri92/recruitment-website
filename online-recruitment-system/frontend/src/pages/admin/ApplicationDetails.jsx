import { useEffect, useState } from "react";
import {
  FiArrowLeft,
  FiBriefcase,
  FiCheckCircle,
  FiClock,
  FiDownload,
  FiFileText,
  FiMail,
  FiMapPin,
  FiPhone,
  FiUser,
} from "react-icons/fi";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  getApplicationById,
  updateApplicationStatus,
} from "../../utils/applicationStorage";
import {
  findApplicantByEmail,
} from "../../utils/applicantStorage";
import {
  getJobById,
} from "../../utils/jobStorage";
import "../../styles/admin-applications.css";

function ApplicationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [application, setApplication] =
    useState(null);

  const [job, setJob] = useState(null);

  const [applicant, setApplicant] =
    useState(null);

  useEffect(() => {
    const loadedApplication =
      getApplicationById(id);

    if (!loadedApplication) {
      setApplication(null);
      setJob(null);
      setApplicant(null);
      return;
    }

    setApplication(
      loadedApplication,
    );

    const loadedJob =
      getJobById(
        loadedApplication.jobId,
      );

    setJob(
      loadedJob || null,
    );

    const loadedApplicant =
      findApplicantByEmail(
        loadedApplication.email,
      );

    setApplicant(
      loadedApplicant || null,
    );
  }, [id]);

  if (!application) {
    return (
      <main className="admin-application-details-page">
        <div className="admin-content-container">
          <div className="admin-application-not-found">
            <div>
              <FiFileText />
            </div>

            <h1>
              Application not found
            </h1>

            <p>
              The application you're looking for could not be
              found.
            </p>

            <Link
              to="/admin/applications"
              className="admin-primary-button"
            >
              Back to Applications
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const currentApplicant =
    applicant || {
      name:
        application.applicantName ||
        "Applicant",

      email:
        application.email ||
        "Not provided",

      phone:
        application.phone ||
        "Not provided",

      location:
        application.location ||
        "Not provided",

      education:
        application.education ||
        "Not specified",

      experience:
        application.experience ||
        "Not specified",
    };

  const currentJob =
    job || {
      title:
        application.jobTitle,

      company:
        application.company,

      location:
        application.location ||
        "Not specified",

      type:
        application.type ||
        "Full-time",

      experience:
        application.experience ||
        "Not specified",

      salary:
        application.salary ||
        "Not specified",
    };

  const handleStatusChange = (
    event,
  ) => {
    const newStatus =
      event.target.value;

    const updatedApplications =
      updateApplicationStatus(
        application.id,
        newStatus,
      );

    const updatedApplication =
      updatedApplications.find(
        (item) =>
          item.id ===
          application.id,
      );

    setApplication(
      updatedApplication,
    );

    const updatedApplicant =
      findApplicantByEmail(
        updatedApplication.email,
      );

    setApplicant(
      updatedApplicant || null,
    );
  };

  return (
    <main className="admin-application-details-page">
      <div className="admin-content-container">
        <Link
          to="/admin/applications"
          className="admin-application-back-link"
        >
          <FiArrowLeft />
          Back to Applications
        </Link>

        <div className="admin-application-details-header">
          <div className="admin-detail-applicant-avatar">
            {currentApplicant.name.charAt(
              0,
            )}
          </div>

          <div className="admin-detail-applicant-heading">
            <span className="admin-eyebrow">
              Application Details
            </span>

            <h1>
              {currentApplicant.name}
            </h1>

            <p>
              Applied for{" "}
              <strong>
                {currentJob.title}
              </strong>{" "}
              at{" "}
              <strong>
                {currentJob.company}
              </strong>
            </p>
          </div>

          <div className="admin-detail-status-control">
            <label htmlFor="detail-status">
              Application Status
            </label>

            <div>
              <select
                id="detail-status"
                value={
                  application.status
                }
                onChange={
                  handleStatusChange
                }
              >
                <option value="Pending">
                  Pending
                </option>

                <option value="Shortlisted">
                  Shortlisted
                </option>

                <option value="Interview">
                  Interview
                </option>

                <option value="Rejected">
                  Rejected
                </option>
              </select>
            </div>
          </div>
        </div>

        <div className="admin-application-detail-grid">
          <div className="admin-application-detail-main">
            <section className="admin-detail-card">
              <div className="admin-detail-card-header">
                <div className="admin-detail-card-icon">
                  <FiUser />
                </div>

                <div>
                  <h2>
                    Applicant Information
                  </h2>

                  <p>
                    Candidate contact and profile information.
                  </p>
                </div>
              </div>

              <div className="admin-detail-info-grid">
                <div>
                  <span>
                    <FiUser />
                    Full Name
                  </span>

                  <strong>
                    {
                      currentApplicant.name
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    <FiMail />
                    Email
                  </span>

                  <strong>
                    {
                      currentApplicant.email
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    <FiPhone />
                    Phone
                  </span>

                  <strong>
                    {application.phone ||
                      currentApplicant.phone ||
                      "Not provided"}
                  </strong>
                </div>

                <div>
                  <span>
                    <FiMapPin />
                    Location
                  </span>

                  <strong>
                    {application.location ||
                      currentApplicant.location ||
                      "Not provided"}
                  </strong>
                </div>

                <div>
                  <span>
                    Education
                  </span>

                  <strong>
                    {
                      currentApplicant.education ||
                      "Not specified"
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    Experience
                  </span>

                  <strong>
                    {
                      currentApplicant.experience ||
                      "Not specified"
                    }
                  </strong>
                </div>
              </div>
            </section>

            <section className="admin-detail-card">
              <div className="admin-detail-card-header">
                <div className="admin-detail-card-icon">
                  <FiBriefcase />
                </div>

                <div>
                  <h2>
                    Job Information
                  </h2>

                  <p>
                    Current details of the job associated with this application.
                  </p>
                </div>
              </div>

              <div className="admin-detail-info-grid">
                <div>
                  <span>
                    <FiBriefcase />
                    Job Title
                  </span>

                  <strong>
                    {currentJob.title}
                  </strong>
                </div>

                <div>
                  <span>
                    Company
                  </span>

                  <strong>
                    {
                      currentJob.company
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    Employment Type
                  </span>

                  <strong>
                    {
                      currentJob.type ||
                      "Not specified"
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    <FiMapPin />
                    Location
                  </span>

                  <strong>
                    {
                      currentJob.location
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    Required Experience
                  </span>

                  <strong>
                    {
                      currentJob.experience ||
                      "Not specified"
                    }
                  </strong>
                </div>

                <div>
                  <span>
                    Salary
                  </span>

                  <strong>
                    {
                      currentJob.salary ||
                      "Not specified"
                    }
                  </strong>
                </div>
              </div>
            </section>

            <section className="admin-detail-card">
              <div className="admin-detail-card-header">
                <div className="admin-detail-card-icon">
                  <FiFileText />
                </div>

                <div>
                  <h2>
                    Cover Letter
                  </h2>

                  <p>
                    Message submitted by the applicant.
                  </p>
                </div>
              </div>

              <div className="admin-cover-letter">
                <p>
                  {application.coverLetter ||
                    "No cover letter was submitted."}
                </p>
              </div>
            </section>
          </div>

          <aside className="admin-application-detail-sidebar">
            <section className="admin-detail-card resume-card">
              <div className="admin-detail-card-header">
                <div className="admin-detail-card-icon">
                  <FiFileText />
                </div>

                <div>
                  <h2>
                    Resume
                  </h2>

                  <p>
                    Applicant submitted document.
                  </p>
                </div>
              </div>

              <div className="resume-preview">
                <div className="resume-file-icon">
                  <FiFileText />
                </div>

                <div>
                  <strong>
                    {
                      application.resume ||
                      "Resume selected"
                    }
                  </strong>

                  <span>
                    PDF / DOC Document
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="resume-download-button"
                onClick={() =>
                  alert(
                    "Resume download will be connected during backend integration.",
                  )
                }
              >
                <FiDownload />
                View / Download Resume
              </button>
            </section>

            <section className="admin-detail-card timeline-card">
              <div className="admin-detail-card-header">
                <div className="admin-detail-card-icon">
                  <FiClock />
                </div>

                <div>
                  <h2>
                    Application Timeline
                  </h2>

                  <p>
                    Recruitment activity.
                  </p>
                </div>
              </div>

              <div className="application-timeline">
                <div className="timeline-item active">
                  <div className="timeline-dot">
                    <FiCheckCircle />
                  </div>

                  <div>
                    <strong>
                      Application Submitted
                    </strong>

                    <span>
                      {
                        application.appliedOn
                      }
                    </span>
                  </div>
                </div>

                <div
                  className={`timeline-item ${
                    application.status !==
                    "Pending"
                      ? "active"
                      : ""
                  }`}
                >
                  <div className="timeline-dot">
                    <FiCheckCircle />
                  </div>

                  <div>
                    <strong>
                      Application Reviewed
                    </strong>

                    <span>
                      Status:{" "}
                      {
                        application.status
                      }
                    </span>
                  </div>
                </div>

                <div
                  className={`timeline-item ${
                    application.status ===
                    "Interview"
                      ? "active"
                      : ""
                  }`}
                >
                  <div className="timeline-dot">
                    <FiCheckCircle />
                  </div>

                  <div>
                    <strong>
                      Interview
                    </strong>

                    <span>
                      {application.status ===
                      "Interview"
                        ? "Interview stage reached"
                        : "Not reached"}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            <button
              type="button"
              className="admin-back-to-list-button"
              onClick={() =>
                navigate(
                  "/admin/applications",
                )
              }
            >
              Back to Applications
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default ApplicationDetails;