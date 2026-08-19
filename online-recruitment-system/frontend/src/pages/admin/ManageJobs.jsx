import { useEffect, useMemo, useState } from "react";
import {
  FiBriefcase,
  FiEdit2,
  FiEye,
  FiFilter,
  FiMapPin,
  FiPlus,
  FiSearch,
  FiToggleLeft,
  FiToggleRight,
  FiTrash2,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import {
  deleteJob,
  getJobs,
  toggleJobStatus,
} from "../../utils/jobStorage";
import {
  getApplications,
} from "../../utils/applicationStorage";
import "../../styles/admin-jobs.css";

function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] =
    useState([]);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [categoryFilter, setCategoryFilter] =
    useState("All Categories");

  const [statusFilter, setStatusFilter] =
    useState("All Statuses");

  const [deleteTarget, setDeleteTarget] =
    useState(null);

  useEffect(() => {
    setJobs(getJobs());
    setApplications(getApplications());
  }, []);

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(
        jobs.map(
          (job) => job.category,
        ),
      ),
    ];

    return [
      "All Categories",
      ...uniqueCategories,
    ];
  }, [jobs]);

  const getApplicationCountForJob = (
    jobId,
  ) => {
    return applications.filter(
      (application) =>
        Number(application.jobId) ===
        Number(jobId),
    ).length;
  };

  const jobsWithApplicationCounts =
    useMemo(() => {
      return jobs.map((job) => ({
        ...job,
        applicationCount:
          getApplicationCountForJob(
            job.id,
          ),
      }));
    }, [jobs, applications]);

  const filteredJobs = useMemo(() => {
    const normalizedSearch =
      searchTerm
        .trim()
        .toLowerCase();

    return jobsWithApplicationCounts.filter(
      (job) => {
        const matchesSearch =
          !normalizedSearch ||
          job.title
            .toLowerCase()
            .includes(
              normalizedSearch,
            ) ||
          job.company
            .toLowerCase()
            .includes(
              normalizedSearch,
            ) ||
          job.location
            .toLowerCase()
            .includes(
              normalizedSearch,
            );

        const matchesCategory =
          categoryFilter ===
            "All Categories" ||
          job.category ===
            categoryFilter;

        const matchesStatus =
          statusFilter ===
            "All Statuses" ||
          job.status ===
            statusFilter;

        return (
          matchesSearch &&
          matchesCategory &&
          matchesStatus
        );
      },
    );
  }, [
    jobsWithApplicationCounts,
    searchTerm,
    categoryFilter,
    statusFilter,
  ]);

  const totalApplications =
    applications.length;

  const activeJobs =
    jobs.filter(
      (job) =>
        job.status === "Active",
    ).length;

  const handleToggleStatus = (
    id,
  ) => {
    const updatedJobs =
      toggleJobStatus(id);

    setJobs(updatedJobs);
  };

  const handleDelete = () => {
    if (!deleteTarget) {
      return;
    }

    const updatedJobs =
      deleteJob(deleteTarget.id);

    setJobs(updatedJobs);
    setDeleteTarget(null);
  };

  return (
    <main className="admin-jobs-page">
      <section className="admin-page-header">
        <div className="admin-content-container">
          <div>
            <span className="admin-eyebrow">
              Job Management
            </span>

            <h1>
              Manage Job Posts
            </h1>

            <p>
              Create, update, and manage the opportunities
              available on CareerBridge.
            </p>
          </div>

          <Link
            to="/admin/jobs/add"
            className="admin-primary-button"
          >
            <FiPlus />
            Add New Job
          </Link>
        </div>
      </section>

      <section className="admin-jobs-content">
        <div className="admin-content-container">
          <div className="jobs-management-summary">
            <div>
              <strong>
                {jobs.length}
              </strong>

              <span>
                Total Jobs
              </span>
            </div>

            <div>
              <strong>
                {activeJobs}
              </strong>

              <span>
                Active Jobs
              </span>
            </div>

            <div>
              <strong>
                {totalApplications}
              </strong>

              <span>
                Total Applications
              </span>
            </div>
          </div>

          <div className="jobs-management-toolbar">
            <div className="admin-jobs-search">
              <FiSearch />

              <input
                type="text"
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(
                    event.target.value,
                  )
                }
                placeholder="Search jobs, companies or locations"
              />
            </div>

            <div className="admin-filter-control">
              <FiFilter />

              <select
                value={categoryFilter}
                onChange={(event) =>
                  setCategoryFilter(
                    event.target.value,
                  )
                }
              >
                {categories.map(
                  (category) => (
                    <option
                      key={category}
                      value={category}
                    >
                      {category}
                    </option>
                  ),
                )}
              </select>
            </div>

            <div className="admin-filter-control">
              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(
                    event.target.value,
                  )
                }
              >
                <option value="All Statuses">
                  All Statuses
                </option>

                <option value="Active">
                  Active
                </option>

                <option value="Inactive">
                  Inactive
                </option>
              </select>
            </div>
          </div>

          <div className="admin-jobs-result-header">
            <div>
              <h2>
                All Job Posts
              </h2>

              <p>
                Showing{" "}
                {filteredJobs.length}{" "}
                of {jobs.length} jobs
              </p>
            </div>
          </div>

          {filteredJobs.length > 0 ? (
            <div className="admin-jobs-table-wrapper">
              <div className="admin-jobs-table">
                <div className="admin-jobs-table-header">
                  <span>
                    Job
                  </span>

                  <span>
                    Category
                  </span>

                  <span>
                    Location
                  </span>

                  <span>
                    Applications
                  </span>

                  <span>
                    Status
                  </span>

                  <span>
                    Actions
                  </span>
                </div>

                {filteredJobs.map(
                  (job) => (
                    <article
                      className="admin-job-table-row"
                      key={job.id}
                    >
                      <div className="admin-job-title-cell">
                        <div className="admin-job-company-logo">
                          {job.company.charAt(
                            0,
                          )}
                        </div>

                        <div>
                          <h3>
                            {job.title}
                          </h3>

                          <p>
                            {job.company}
                          </p>

                          <span>
                            {job.type} ·{" "}
                            {job.experience}
                          </span>
                        </div>
                      </div>

                      <div className="admin-category-cell">
                        {job.category}
                      </div>

                      <div className="admin-location-cell">
                        <FiMapPin />

                        {job.location}
                      </div>

                      <div className="admin-applications-count">
                        <strong>
                          {
                            job.applicationCount
                          }
                        </strong>

                        <span>
                          Applicants
                        </span>
                      </div>

                      <div>
                        <span
                          className={`admin-job-status ${job.status.toLowerCase()}`}
                        >
                          {job.status}
                        </span>
                      </div>

                      <div className="admin-job-actions">
                        <Link
                          to={`/jobs/${job.id}`}
                          className="job-action-button view"
                          title="View Job"
                        >
                          <FiEye />
                        </Link>

                        <Link
                          to={`/admin/jobs/${job.id}/edit`}
                          className="job-action-button edit"
                          title="Edit Job"
                        >
                          <FiEdit2 />
                        </Link>

                        <button
                          type="button"
                          className="job-action-button toggle"
                          title={
                            job.status ===
                            "Active"
                              ? "Deactivate Job"
                              : "Activate Job"
                          }
                          onClick={() =>
                            handleToggleStatus(
                              job.id,
                            )
                          }
                        >
                          {job.status ===
                          "Active" ? (
                            <FiToggleRight />
                          ) : (
                            <FiToggleLeft />
                          )}
                        </button>

                        <button
                          type="button"
                          className="job-action-button delete"
                          title="Delete Job"
                          onClick={() =>
                            setDeleteTarget(
                              job,
                            )
                          }
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </article>
                  ),
                )}
              </div>
            </div>
          ) : (
            <div className="admin-jobs-empty">
              <div>
                <FiBriefcase />
              </div>

              <h3>
                No jobs found
              </h3>

              <p>
                Try changing your search or filters.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setCategoryFilter(
                    "All Categories",
                  );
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
      </section>

      {deleteTarget && (
        <div className="delete-modal-backdrop">
          <div className="delete-modal">
            <div className="delete-modal-icon">
              <FiTrash2 />
            </div>

            <h2>
              Delete this job?
            </h2>

            <p>
              You are about to delete{" "}
              <strong>
                {deleteTarget.title}
              </strong>
              . This frontend demo action cannot be undone.
            </p>

            <div className="delete-modal-actions">
              <button
                type="button"
                className="delete-cancel-button"
                onClick={() =>
                  setDeleteTarget(
                    null,
                  )
                }
              >
                Cancel
              </button>

              <button
                type="button"
                className="delete-confirm-button"
                onClick={handleDelete}
              >
                Delete Job
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default ManageJobs;