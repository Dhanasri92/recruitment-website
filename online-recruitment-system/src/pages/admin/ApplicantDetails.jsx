import { useEffect, useMemo, useState } from "react";
import {
  FiArrowLeft,
  FiBriefcase,
  FiCalendar,
  FiCheckCircle,
  FiFileText,
  FiMail,
  FiMapPin,
  FiPhone,
  FiUser,
} from "react-icons/fi";
import {
  Link,
  useParams,
} from "react-router-dom";
import {
  getApplicationsByApplicantEmail,
} from "../../utils/applicationStorage";
import {
  getApplicantById,
} from "../../utils/applicantStorage";
import "../../styles/admin-applicants.css";

function ApplicantDetails() {
  const { id } = useParams();

  const [applicant, setApplicant] =
    useState(null);

  const [applications, setApplications] =
    useState([]);

  useEffect(() => {
    const loadedApplicant =
      getApplicantById(id);

    setApplicant(
      loadedApplicant,
    );

    if (loadedApplicant?.email) {
      setApplications(
        getApplicationsByApplicantEmail(
          loadedApplicant.email,
        ),
      );
    }
  }, [id]);

  const latestApplication =
    useMemo(() => {
      if (
        applications.length ===
        0
      ) {
        return null;
      }

      return applications[
        applications.length - 1
      ];
    }, [applications]);

  if (!applicant) {
    return (
      <main className="admin-applicant-details-page">
        <div className="admin-content-container">
          <div className="admin-applicant-not-found">
            <div>
              <FiUser />
            </div>

            <h1>
              Applicant not found
            </h1>

            <p>
              The applicant record could not be found.
            </p>

            <Link
              to="/admin/applicants"
              className="admin-primary-button"
            >
              Back to Applicants
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="admin-applicant-details-page">
      <div className="admin-content-container">
        <Link
          to="/admin/applicants"
          className="admin-applicant-back-link"
        >
          <FiArrowLeft />
          Back to Applicant Records
        </Link>

        <section className="admin-applicant-profile-header">
          <div className="admin-profile-avatar-large">
            {applicant.name.charAt(
              0,
            )}
          </div>

          <div className="admin-profile-heading">
            <span className="admin-eyebrow">
              Applicant Profile
            </span>

            <h1>
              {applicant.name}
            </h1>

            <p>
              {applicant.education} ·{" "}
              {applicant.experience}
            </p>
          </div>

          <div className="admin-profile-location">
            <FiMapPin />

            <span>
              {applicant.location}
            </span>
          </div>
        </section>

        <div className="admin-applicant-details-grid">
          <div className="admin-applicant-details-main">
            <section className="admin-applicant-card">
              <div className="admin-applicant-card-header">
                <div className="admin-applicant-card-icon">
                  <FiUser />
                </div>

                <div>
                  <h2>
                    Personal Information
                  </h2>

                  <p>
                    Applicant contact and profile information.
                  </p>
                </div>
              </div>

              <div className="admin-applicant-info-grid">
                <div>
                  <span>
                    <FiUser />
                    Full Name
                  </span>

                  <strong>
                    {applicant.name}
                  </strong>
                </div>

                <div>
                  <span>
                    <FiMail />
                    Email
                  </span>

                  <strong>
                    {applicant.email}
                  </strong>
                </div>

                <div>
                  <span>
                    <FiPhone />
                    Phone
                  </span>

                  <strong>
                    {applicant.phone}
                  </strong>
                </div>

                <div>
                  <span>
                    <FiMapPin />
                    Location
                  </span>

                  <strong>
                    {applicant.location}
                  </strong>
                </div>

                <div>
                  <span>
                    Education
                  </span>

                  <strong>
                    {applicant.education}
                  </strong>
                </div>

                <div>
                  <span>
                    Experience
                  </span>

                  <strong>
                    {applicant.experience}
                  </strong>
                </div>
              </div>
            </section>

            <section className="admin-applicant-card">
              <div className="admin-applicant-card-header">
                <div className="admin-applicant-card-icon">
                  <FiBriefcase />
                </div>

                <div>
                  <h2>
                    Skills
                  </h2>

                  <p>
                    Skills listed by the applicant.
                  </p>
                </div>
              </div>

              <div className="admin-applicant-skills">
                {applicant.skills?.length >
                0 ? (
                  applicant.skills.map(
                    (skill) => (
                      <span
                        key={skill}
                      >
                        {skill}
                      </span>
                    ),
                  )
                ) : (
                  <p className="admin-applicant-bio">
                    No skills added yet.
                  </p>
                )}
              </div>
            </section>

            <section className="admin-applicant-card">
              <div className="admin-applicant-card-header">
                <div className="admin-applicant-card-icon">
                  <FiFileText />
                </div>

                <div>
                  <h2>
                    About Applicant
                  </h2>

                  <p>
                    Profile summary.
                  </p>
                </div>
              </div>

              <p className="admin-applicant-bio">
                {applicant.bio}
              </p>
            </section>

            <section className="admin-applicant-card">
              <div className="admin-applicant-card-header">
                <div className="admin-applicant-card-icon">
                  <FiCalendar />
                </div>

                <div>
                  <h2>
                    Application History
                  </h2>

                  <p>
                    Actual applications submitted by this applicant.
                  </p>
                </div>
              </div>

              <div className="admin-applicant-history">
                {applications.length >
                0 ? (
                  applications.map(
                    (application) => (
                      <article
                        className="admin-history-row"
                        key={
                          application.id
                        }
                      >
                        <div className="admin-history-icon">
                          <FiBriefcase />
                        </div>

                        <div className="admin-history-info">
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
                            {
                              application.appliedOn
                            }
                          </span>
                        </div>

                        <span
                          className={`admin-history-status ${application.status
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
                  <p className="admin-applicant-bio">
                    No applications submitted yet.
                  </p>
                )}
              </div>
            </section>
          </div>

          <aside className="admin-applicant-details-sidebar">
            <section className="admin-applicant-card admin-profile-summary">
              <div className="admin-profile-summary-avatar">
                {applicant.name.charAt(
                  0,
                )}
              </div>

              <h2>
                {applicant.name}
              </h2>

              <p>
                Joined{" "}
                {applicant.joinedOn}
              </p>

              <div className="admin-profile-summary-stats">
                <div>
                  <strong>
                    {applications.length}
                  </strong>

                  <span>
                    Applications
                  </span>
                </div>

                <div>
                  <strong>
                    {
                      applicant.skills?.length ||
                      0
                    }
                  </strong>

                  <span>
                    Skills
                  </span>
                </div>
              </div>

              <div className="admin-profile-summary-status">
                <span>
                  Latest Status
                </span>

                <strong
                  className={(
                    latestApplication
                      ?.status ||
                    applicant.latestStatus ||
                    "Pending"
                  )
                    .toLowerCase()
                    .replace(
                      " ",
                      "-",
                    )}
                >
                  {latestApplication
                    ?.status ||
                    applicant.latestStatus ||
                    "Pending"}
                </strong>
              </div>
            </section>

            <section className="admin-applicant-card">
              <div className="admin-applicant-card-header">
                <div className="admin-applicant-card-icon">
                  <FiCheckCircle />
                </div>

                <div>
                  <h2>
                    Latest Application
                  </h2>

                  <p>
                    Most recent activity.
                  </p>
                </div>
              </div>

              <div className="admin-latest-profile-job">
                <strong>
                  {latestApplication
                    ?.jobTitle ||
                    applicant.latestApplication ||
                    "No applications yet"}
                </strong>

                <span>
                  {latestApplication
                    ?.appliedOn ||
                    applicant.latestApplicationDate ||
                    ""}
                </span>
              </div>
            </section>

            <Link
              to="/admin/applications"
              className="admin-view-applications-button"
            >
              View All Applications
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default ApplicantDetails;