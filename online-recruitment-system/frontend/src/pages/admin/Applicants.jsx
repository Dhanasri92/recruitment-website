import { useEffect, useMemo, useState } from "react";
import {
  FiBriefcase,
  FiChevronDown,
  FiEye,
  FiFilter,
  FiMapPin,
  FiSearch,
  FiUser,
  FiUsers,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import {
  getApplicants,
} from "../../utils/applicantStorage";
import "../../styles/admin-applicants.css";

function Applicants() {
  const [applicants, setApplicants] =
    useState([]);
  const [searchTerm, setSearchTerm] =
    useState("");
  const [locationFilter, setLocationFilter] =
    useState("All Locations");

  useEffect(() => {
    setApplicants(getApplicants());
  }, []);

  const locations = useMemo(() => {
    const uniqueLocations = [
      ...new Set(
        applicants.map(
          (applicant) => applicant.location,
        ),
      ),
    ];

    return [
      "All Locations",
      ...uniqueLocations,
    ];
  }, [applicants]);

  const filteredApplicants = useMemo(() => {
    const normalizedSearch =
      searchTerm.trim().toLowerCase();

    return applicants.filter(
      (applicant) => {
        const matchesSearch =
          !normalizedSearch ||
          applicant.name
            .toLowerCase()
            .includes(normalizedSearch) ||
          applicant.email
            .toLowerCase()
            .includes(normalizedSearch) ||
          applicant.location
            .toLowerCase()
            .includes(normalizedSearch) ||
          applicant.skills.some(
            (skill) =>
              skill
                .toLowerCase()
                .includes(
                  normalizedSearch,
                ),
          );

        const matchesLocation =
          locationFilter === "All Locations" ||
          applicant.location ===
            locationFilter;

        return (
          matchesSearch &&
          matchesLocation
        );
      },
    );
  }, [
    applicants,
    searchTerm,
    locationFilter,
  ]);

  const totalApplicants =
    applicants.length;

  const totalApplications =
    applicants.reduce(
      (total, applicant) =>
        total + applicant.applications,
      0,
    );

  const shortlistedApplicants =
    applicants.filter(
      (applicant) =>
        applicant.latestStatus ===
        "Shortlisted",
    ).length;

  const activeLocations = new Set(
    applicants.map(
      (applicant) => applicant.location,
    ),
  ).size;

  return (
    <main className="admin-applicants-page">
      <section className="admin-applicants-header">
        <div className="admin-content-container">
          <div>
            <span className="admin-eyebrow">
              Applicant Management
            </span>

            <h1>Applicant Records</h1>

            <p>
              Browse candidate profiles, review experience, and
              track recruitment activity.
            </p>
          </div>
        </div>
      </section>

      <section className="admin-applicants-content">
        <div className="admin-content-container">
          <div className="admin-applicant-stats">
            <article className="admin-applicant-stat">
              <div className="admin-applicant-stat-icon total">
                <FiUsers />
              </div>

              <div>
                <strong>
                  {totalApplicants}
                </strong>
                <span>
                  Total Applicants
                </span>
              </div>
            </article>

            <article className="admin-applicant-stat">
              <div className="admin-applicant-stat-icon applications">
                <FiBriefcase />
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

            <article className="admin-applicant-stat">
              <div className="admin-applicant-stat-icon shortlisted">
                <FiUser />
              </div>

              <div>
                <strong>
                  {shortlistedApplicants}
                </strong>
                <span>
                  Shortlisted Applicants
                </span>
              </div>
            </article>

            <article className="admin-applicant-stat">
              <div className="admin-applicant-stat-icon locations">
                <FiMapPin />
              </div>

              <div>
                <strong>
                  {activeLocations}
                </strong>
                <span>
                  Active Locations
                </span>
              </div>
            </article>
          </div>

          <div className="admin-applicants-toolbar">
            <div className="admin-applicants-search">
              <FiSearch />

              <input
                type="text"
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(
                    event.target.value,
                  )
                }
                placeholder="Search applicants, email or skills"
              />
            </div>

            <div className="admin-applicant-filter">
              <FiFilter />

              <select
                value={locationFilter}
                onChange={(event) =>
                  setLocationFilter(
                    event.target.value,
                  )
                }
              >
                {locations.map(
                  (location) => (
                    <option
                      key={location}
                      value={location}
                    >
                      {location}
                    </option>
                  ),
                )}
              </select>

              <FiChevronDown />
            </div>
          </div>

          <div className="admin-applicant-results-header">
            <div>
              <h2>All Applicants</h2>

              <p>
                Showing{" "}
                {
                  filteredApplicants.length
                }{" "}
                of {applicants.length} applicants
              </p>
            </div>
          </div>

          {filteredApplicants.length > 0 ? (
            <div className="admin-applicants-table-wrapper">
              <div className="admin-applicants-table">
                <div className="admin-applicants-table-header">
                  <span>Applicant</span>
                  <span>Experience</span>
                  <span>Applications</span>
                  <span>Latest Application</span>
                  <span>Status</span>
                  <span>Action</span>
                </div>

                {filteredApplicants.map(
                  (applicant) => (
                    <article
                      className="admin-applicant-table-row"
                      key={applicant.id}
                    >
                      <div className="admin-applicant-name-cell">
                        <div className="admin-applicant-avatar">
                          {applicant.name.charAt(
                            0,
                          )}
                        </div>

                        <div>
                          <h3>
                            {applicant.name}
                          </h3>

                          <p>
                            {applicant.email}
                          </p>

                          <span>
                            <FiMapPin />
                            {
                              applicant.location
                            }
                          </span>
                        </div>
                      </div>

                      <div className="admin-applicant-experience">
                        <strong>
                          {
                            applicant.experience
                          }
                        </strong>

                        <span>
                          {
                            applicant.education
                          }
                        </span>
                      </div>

                      <div className="admin-applicant-application-count">
                        <strong>
                          {
                            applicant.applications
                          }
                        </strong>

                        <span>
                          Applications
                        </span>
                      </div>

                      <div className="admin-latest-application">
                        <strong>
                          {
                            applicant.latestApplication
                          }
                        </strong>

                        <span>
                          {
                            applicant.latestApplicationDate
                          }
                        </span>
                      </div>

                      <span
                        className={`admin-applicant-status ${applicant.latestStatus
                          .toLowerCase()
                          .replace(
                            " ",
                            "-",
                          )}`}
                      >
                        {
                          applicant.latestStatus
                        }
                      </span>

                      <Link
                        to={`/admin/applicants/${applicant.id}`}
                        className="admin-applicant-view-button"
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
            <div className="admin-applicants-empty">
              <div>
                <FiSearch />
              </div>

              <h3>
                No applicants found
              </h3>

              <p>
                Try changing your search or location
                filter.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setLocationFilter(
                    "All Locations",
                  );
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Applicants;