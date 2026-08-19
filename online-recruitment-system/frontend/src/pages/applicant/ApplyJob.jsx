import { useState } from "react";
import {
  FiArrowLeft,
  FiBriefcase,
  FiCheckCircle,
  FiFileText,
  FiMail,
  FiMapPin,
  FiPhone,
  FiUpload,
  FiUser,
} from "react-icons/fi";
import {
  Link,
  useParams,
} from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  createApplication,
} from "../../utils/applicationStorage";
import { getJobs } from "../../utils/jobStorage";
import "../../styles/job-details.css";

function ApplyJob() {
  const { id } = useParams();
  const { user } = useAuth();

  const jobs = getJobs();

  const job = jobs.find(
    (item) =>
      Number(item.id) === Number(id),
  );

  const [form, setForm] = useState({
    fullName:
      user?.name || "Demo Applicant",

    email:
      user?.email ||
      "applicant@careerbridge.com",

    phone: "",

    location: "",

    coverLetter: "",
  });

  const [selectedResume, setSelectedResume] =
    useState(null);

  const [submitted, setSubmitted] =
    useState(false);

  const [alreadyApplied, setAlreadyApplied] =
    useState(false);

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

  const handleChange = (event) => {
    const { name, value } =
      event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleResumeChange = (
    event,
  ) => {
    const file =
      event.target.files?.[0];

    if (file) {
      setSelectedResume(file);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const result =
      createApplication({
        applicantName:
          form.fullName,

        email:
          form.email,

        phone:
          form.phone,

        location:
          form.location,

        jobId: job.id,

        jobTitle:
          job.title,

        company:
          job.company,

        experience:
          job.experience,

        salary:
          job.salary,

        education:
          "Not specified",

        resume:
          selectedResume?.name ||
          "Resume selected",

        coverLetter:
          form.coverLetter,
      });

    if (!result.created) {
      setAlreadyApplied(true);
      return;
    }

    setSubmitted(true);
  };

  if (alreadyApplied) {
    return (
      <main className="application-page">
        <div className="container">
          <div className="application-success">
            <div className="application-success-icon">
              <FiCheckCircle />
            </div>

            <span className="section-eyebrow">
              Already applied
            </span>

            <h1>
              Application already submitted
            </h1>

            <p>
              You have already submitted an application
              for <strong>{job.title}</strong> at{" "}
              <strong>{job.company}</strong>.
            </p>

            <div className="application-success-actions">
              <Link
                to="/applicant/applications"
                className="job-primary-button"
              >
                View My Applications
              </Link>

              <Link
                to="/jobs"
                className="job-secondary-button"
              >
                Browse More Jobs
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (submitted) {
    return (
      <main className="application-page">
        <div className="container">
          <div className="application-success">
            <div className="application-success-icon">
              <FiCheckCircle />
            </div>

            <span className="section-eyebrow">
              Application submitted
            </span>

            <h1>
              You're all set!
            </h1>

            <p>
              Your application for{" "}
              <strong>{job.title}</strong> at{" "}
              <strong>{job.company}</strong> has been
              saved successfully.
            </p>

            <div className="application-success-actions">
              <Link
                to="/applicant/applications"
                className="job-primary-button"
              >
                View My Applications
              </Link>

              <Link
                to={`/jobs/${job.id}`}
                className="job-secondary-button"
              >
                View Job Details
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="application-page">
      <div className="container">
        <Link
          to={`/jobs/${job.id}`}
          className="back-to-jobs"
        >
          <FiArrowLeft />
          Back to Job Details
        </Link>

        <div className="application-layout">
          <section className="application-form-card">
            <div className="application-heading">
              <span className="section-eyebrow">
                Apply for this opportunity
              </span>

              <h1>
                Submit your application
              </h1>

              <p>
                Complete the form below with your details and
                submit your application.
              </p>
            </div>

            <form
              className="application-form"
              onSubmit={handleSubmit}
            >
              <div className="application-section">
                <div className="application-section-header">
                  <div className="application-section-icon">
                    <FiUser />
                  </div>

                  <div>
                    <h2>
                      Personal Information
                    </h2>

                    <p>
                      Tell us a little about yourself.
                    </p>
                  </div>
                </div>

                <div className="application-two-column">
                  <div className="application-field">
                    <label htmlFor="full-name">
                      Full Name
                    </label>

                    <div className="application-input">
                      <FiUser />

                      <input
                        id="full-name"
                        name="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={
                          handleChange
                        }
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                  </div>

                  <div className="application-field">
                    <label htmlFor="email">
                      Email Address
                    </label>

                    <div className="application-input">
                      <FiMail />

                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={
                          handleChange
                        }
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                  </div>

                  <div className="application-field">
                    <label htmlFor="phone">
                      Phone Number
                    </label>

                    <div className="application-input">
                      <FiPhone />

                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={
                          handleChange
                        }
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>
                  </div>

                  <div className="application-field">
                    <label htmlFor="location">
                      Current Location
                    </label>

                    <div className="application-input">
                      <FiMapPin />

                      <input
                        id="location"
                        name="location"
                        type="text"
                        value={form.location}
                        onChange={
                          handleChange
                        }
                        placeholder="City, State"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="application-section">
                <div className="application-section-header">
                  <div className="application-section-icon">
                    <FiFileText />
                  </div>

                  <div>
                    <h2>
                      Application Details
                    </h2>

                    <p>
                      Share relevant information with the employer.
                    </p>
                  </div>
                </div>

                <div className="application-field">
                  <label htmlFor="resume">
                    Resume
                  </label>

                  <label
                    htmlFor="resume"
                    className="resume-upload"
                  >
                    <FiUpload />

                    <span>
                      <strong>
                        {selectedResume
                          ? selectedResume.name
                          : "Upload your resume"}
                      </strong>

                      <small>
                        {selectedResume
                          ? `${(
                              selectedResume.size /
                              1024 /
                              1024
                            ).toFixed(2)} MB selected`
                          : "PDF, DOC or DOCX · Maximum 5 MB"}
                      </small>
                    </span>

                    <input
                      id="resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={
                        handleResumeChange
                      }
                      required
                    />
                  </label>
                </div>

                <div className="application-field">
                  <label htmlFor="cover-letter">
                    Cover Letter
                  </label>

                  <textarea
                    id="cover-letter"
                    name="coverLetter"
                    rows="6"
                    value={
                      form.coverLetter
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="Tell the employer why you're a good fit for this role..."
                  />
                </div>
              </div>

              <label className="application-terms">
                <input
                  type="checkbox"
                  required
                />

                <span>
                  I confirm that the information provided is
                  accurate and complete.
                </span>
              </label>

              <button
                type="submit"
                className="job-primary-button application-submit-button"
              >
                Submit Application
              </button>
            </form>
          </section>

          <aside className="application-job-card">
            <div className="application-job-logo">
              {job.company.charAt(0)}
            </div>

            <span className="section-eyebrow">
              Applying for
            </span>

            <h2>
              {job.title}
            </h2>

            <p className="application-company">
              {job.company}
            </p>

            <div className="application-job-meta">
              <span>
                <FiMapPin />
                {job.location}
              </span>

              <span>
                <FiBriefcase />
                {job.type}
              </span>

              <span>
                Experience:{" "}
                {job.experience}
              </span>

              <span>
                Salary: {job.salary}
              </span>
            </div>

            <div className="application-card-note">
              <FiCheckCircle />

              <p>
                Make sure your resume and details are up to date
                before submitting.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default ApplyJob;