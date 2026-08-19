import { useState } from "react";
import {
  FiArrowLeft,
  FiBriefcase,
  FiCheckCircle,
  FiFileText,
  FiMapPin,
} from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import {
  createJob,
} from "../../utils/jobStorage";
import "../../styles/admin-jobs.css";

const initialForm = {
  title: "",
  company: "",
  location: "",
  category: "Software Development",
  type: "Full-time",
  experience: "",
  salary: "",
  description: "",
};

function AddJob() {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [success, setSuccess] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    createJob(form);
    setSuccess(true);
  };

  if (success) {
    return (
      <main className="admin-job-form-page">
        <div className="admin-content-container">
          <div className="admin-form-success">
            <div className="admin-form-success-icon">
              <FiCheckCircle />
            </div>

            <span className="admin-eyebrow">
              Job Created
            </span>

            <h1>Job post published successfully</h1>

            <p>
              The new opportunity has been added to your
              frontend job management system.
            </p>

            <div className="admin-form-success-actions">
              <Link
                to="/admin/jobs"
                className="admin-primary-button"
              >
                View Job Posts
              </Link>

              <button
                type="button"
                className="admin-secondary-button"
                onClick={() => {
                  setForm(initialForm);
                  setSuccess(false);
                }}
              >
                Add Another Job
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="admin-job-form-page">
      <div className="admin-content-container">
        <Link
          to="/admin/jobs"
          className="admin-back-link"
        >
          <FiArrowLeft />
          Back to Manage Jobs
        </Link>

        <div className="admin-form-header">
          <div>
            <span className="admin-eyebrow">
              Job Management
            </span>

            <h1>Create New Job Post</h1>

            <p>
              Add a new opportunity for applicants to discover
              and apply for.
            </p>
          </div>
        </div>

        <form
          className="admin-job-form-card"
          onSubmit={handleSubmit}
        >
          <section className="admin-form-section">
            <div className="admin-form-section-heading">
              <div className="admin-form-section-icon">
                <FiBriefcase />
              </div>

              <div>
                <h2>Basic Information</h2>

                <p>
                  Provide the main details about this job.
                </p>
              </div>
            </div>

            <div className="admin-form-grid">
              <div className="admin-form-field full-width">
                <label htmlFor="title">
                  Job Title
                </label>

                <input
                  id="title"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Software Engineer"
                  required
                />
              </div>

              <div className="admin-form-field">
                <label htmlFor="company">
                  Company
                </label>

                <input
                  id="company"
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Company name"
                  required
                />
              </div>

              <div className="admin-form-field">
                <label htmlFor="location">
                  Location
                </label>

                <div className="admin-form-input-icon">
                  <FiMapPin />

                  <input
                    id="location"
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="e.g. Hyderabad, India"
                    required
                  />
                </div>
              </div>

              <div className="admin-form-field">
                <label htmlFor="category">
                  Category
                </label>

                <select
                  id="category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >
                  <option value="Software Development">
                    Software Development
                  </option>
                  <option value="Data & Analytics">
                    Data & Analytics
                  </option>
                  <option value="Design & Creative">
                    Design & Creative
                  </option>
                  <option value="Business">
                    Business
                  </option>
                  <option value="Marketing">
                    Marketing
                  </option>
                  <option value="Human Resources">
                    Human Resources
                  </option>
                </select>
              </div>

              <div className="admin-form-field">
                <label htmlFor="type">
                  Employment Type
                </label>

                <select
                  id="type"
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                >
                  <option value="Full-time">
                    Full-time
                  </option>
                  <option value="Part-time">
                    Part-time
                  </option>
                  <option value="Internship">
                    Internship
                  </option>
                  <option value="Contract">
                    Contract
                  </option>
                </select>
              </div>

              <div className="admin-form-field">
                <label htmlFor="experience">
                  Experience
                </label>

                <input
                  id="experience"
                  name="experience"
                  value={form.experience}
                  onChange={handleChange}
                  placeholder="e.g. 2+ Years"
                  required
                />
              </div>

              <div className="admin-form-field">
                <label htmlFor="salary">
                  Salary
                </label>

                <input
                  id="salary"
                  name="salary"
                  value={form.salary}
                  onChange={handleChange}
                  placeholder="e.g. ₹6–10 LPA"
                  required
                />
              </div>
            </div>
          </section>

          <section className="admin-form-section">
            <div className="admin-form-section-heading">
              <div className="admin-form-section-icon">
                <FiFileText />
              </div>

              <div>
                <h2>Job Description</h2>

                <p>
                  Describe the role and what applicants can
                  expect.
                </p>
              </div>
            </div>

            <div className="admin-form-field">
              <label htmlFor="description">
                Description
              </label>

              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="8"
                placeholder="Describe the responsibilities, expectations and opportunity..."
                required
              />
            </div>
          </section>

          <div className="admin-form-footer">
            <Link
              to="/admin/jobs"
              className="admin-secondary-button"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="admin-primary-button"
            >
              Publish Job
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default AddJob;