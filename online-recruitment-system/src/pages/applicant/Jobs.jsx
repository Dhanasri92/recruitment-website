import { useEffect, useMemo, useState } from "react";
import {
  FiBriefcase,
  FiChevronDown,
  FiClock,
  FiMapPin,
  FiSearch,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import { getJobs } from "../../utils/jobStorage";
import "../../styles/jobs.css";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] =
    useState("All Categories");
  const [typeFilter, setTypeFilter] =
    useState("All Types");

  useEffect(() => {
    setJobs(
      getJobs().filter(
        (job) => job.status === "Active",
      ),
    );
  }, []);

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(
        jobs.map((job) => job.category),
      ),
    ];

    return [
      "All Categories",
      ...uniqueCategories,
    ];
  }, [jobs]);

  const jobTypes = useMemo(() => {
    const uniqueTypes = [
      ...new Set(
        jobs.map((job) => job.type),
      ),
    ];

    return [
      "All Types",
      ...uniqueTypes,
    ];
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const normalizedSearch =
      searchTerm.trim().toLowerCase();

    return jobs.filter((job) => {
      const matchesSearch =
        !normalizedSearch ||
        job.title
          .toLowerCase()
          .includes(normalizedSearch) ||
        job.company
          .toLowerCase()
          .includes(normalizedSearch) ||
        job.location
          .toLowerCase()
          .includes(normalizedSearch) ||
        job.category
          .toLowerCase()
          .includes(normalizedSearch);

      const matchesCategory =
        categoryFilter === "All Categories" ||
        job.category === categoryFilter;

      const matchesType =
        typeFilter === "All Types" ||
        job.type === typeFilter;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesType
      );
    });
  }, [
    jobs,
    searchTerm,
    categoryFilter,
    typeFilter,
  ]);

  const clearFilters = () => {
    setSearchTerm("");
    setCategoryFilter("All Categories");
    setTypeFilter("All Types");
  };

  return (
    <main className="jobs-page">
      <section className="jobs-header">
        <div className="container">
          <div className="jobs-header-content">
            <div>
              <span className="section-eyebrow">
                Career Opportunities
              </span>

              <h1>Available Jobs</h1>

              <p>
                {filteredJobs.length}{" "}
                {filteredJobs.length === 1
                  ? "job"
                  : "jobs"}{" "}
                found
              </p>
            </div>

            <button
              type="button"
              className="clear-filters-button"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          </div>
        </div>
      </section>

      <section className="jobs-content page-section">
        <div className="container">
          <div className="jobs-layout">
            <aside className="jobs-filter-card">
              <h2>Filter Jobs</h2>

              <div className="jobs-filter-divider" />

              <div className="jobs-filter-field">
                <label htmlFor="job-search">
                  Search
                </label>

                <div className="jobs-search-input">
                  <FiSearch />

                  <input
                    id="job-search"
                    type="text"
                    value={searchTerm}
                    onChange={(event) =>
                      setSearchTerm(
                        event.target.value,
                      )
                    }
                    placeholder="Search jobs"
                  />
                </div>
              </div>

              <div className="jobs-filter-field">
                <label htmlFor="job-category">
                  Category
                </label>

                <div className="jobs-select-wrapper">
                  <select
                    id="job-category"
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

                  <FiChevronDown />
                </div>
              </div>

              <div className="jobs-filter-field">
                <label htmlFor="job-type">
                  Job Type
                </label>

                <div className="jobs-select-wrapper">
                  <select
                    id="job-type"
                    value={typeFilter}
                    onChange={(event) =>
                      setTypeFilter(
                        event.target.value,
                      )
                    }
                  >
                    {jobTypes.map(
                      (type) => (
                        <option
                          key={type}
                          value={type}
                        >
                          {type}
                        </option>
                      ),
                    )}
                  </select>

                  <FiChevronDown />
                </div>
              </div>
            </aside>

            <div className="jobs-results">
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <article
                    className="job-card"
                    key={job.id}
                  >
                    <div className="job-card-top">
                      <div className="job-company-logo">
                        {job.company.charAt(0)}
                      </div>

                      <div className="job-card-title">
                        <h2>{job.title}</h2>

                        <p>{job.company}</p>
                      </div>

                      <span className="job-type-badge">
                        {job.type}
                      </span>
                    </div>

                    <div className="job-card-divider" />

                    <div className="job-card-meta">
                      <span>
                        <FiMapPin />
                        {job.location}
                      </span>

                      <span>
                        <FiBriefcase />
                        {job.experience}
                      </span>

                      <strong>
                        {job.salary}
                      </strong>
                    </div>

                    <p className="job-card-description">
                      {job.description}
                    </p>

                    <div className="job-card-footer">
                      <span className="job-posted">
                        <FiClock />
                        Posted{" "}
                        {job.posted}
                      </span>

                      <Link
                        to={`/jobs/${job.id}`}
                        className="job-primary-button"
                      >
                        View Details
                      </Link>
                    </div>
                  </article>
                ))
              ) : (
                <div className="jobs-empty-state">
                  <div className="jobs-empty-icon">
                    <FiSearch />
                  </div>

                  <h2>
                    No jobs found
                  </h2>

                  <p>
                    Try changing your search or filters.
                  </p>

                  <button
                    type="button"
                    onClick={clearFilters}
                    className="job-primary-button"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Jobs;