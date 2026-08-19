import { useEffect, useState } from "react";
import {
  FiArrowLeft,
  FiBriefcase,
  FiCheckCircle,
  FiFileText,
  FiMapPin,
} from "react-icons/fi";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";
import {
  getJobById,
  updateJob,
} from "../../utils/jobStorage";
import "../../styles/admin-jobs.css";

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const job = getJobById(id);

    if (job) {
      setForm({
        title: job.title,
        company: job.company,
        location: job.location,
        category: job.category,
        type: job.type,
        experience: job.experience,
        salary: job.salary,
        description: job.description,
      });
    }
  }, [id]);

  if (!form) {
    return (
      <main className="admin-job-form-page">
        <div className="admin-content-container">
          <div className="admin-form-not-found">
            <h1>Job not found</h1>

            <p>
              The job post you're trying to edit doesn't exist.
            </p>

            <Link
              to="/admin/jobs"
              className="admin-primary-button"
            >
              Back to Manage Jobs
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    updateJob(id, form);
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
              Changes Saved
            </span>

            <h1>Job post updated successfully</h1>

            <p>
              The changes have been saved to the frontend
              recruitment system.
            </p>

            <div className="admin-form-success-actions">
              <button
                type="button"
                className="admin-primary-button"
                onClick={() =>
                  navigate("/admin/jobs")
                }
              >
                Back to Job Posts
              </button>

              <button
                type="button"
                className="admin-secondary-button"
                onClick={() =>
                  setSuccess(false)
                }
              >
                Continue Editing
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

            <h1>Edit Job Post</h1>

            <p>
              Update the information shown to applicants.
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
                  Update the main details of this opportunity.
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
                  Update the role information shown to applicants.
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
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default EditJob;