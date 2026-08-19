import { useEffect, useState } from "react";
import {
  FiArrowLeft,
  FiBriefcase,
  FiCheckCircle,
  FiEdit3,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSave,
  FiUser,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../styles/applicant-profile.css";

const PROFILE_STORAGE_KEY = "careerBridgeApplicantProfile";

const defaultProfile = {
  firstName: "Demo",
  lastName: "Applicant",
  email: "applicant@careerbridge.com",
  phone: "+91 98765 43210",
  location: "Hyderabad, India",
  headline: "Frontend Developer",
  education: "B.Tech in Computer Science",
  experience: "2 Years",
  skills: "React, JavaScript, CSS, Node.js",
  bio: "Passionate developer interested in building useful digital experiences and solving real-world problems through technology.",
};

function ApplicantProfile() {
  const { user } = useAuth();

  const [editing, setEditing] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");

  const [profile, setProfile] = useState(() => {
    try {
      const storedProfile = localStorage.getItem(
        PROFILE_STORAGE_KEY,
      );

      if (storedProfile) {
        return JSON.parse(storedProfile);
      }

      return {
        ...defaultProfile,
        email:
          user?.email || defaultProfile.email,
      };
    } catch {
      return {
        ...defaultProfile,
        email:
          user?.email || defaultProfile.email,
      };
    }
  });

  useEffect(() => {
    try {
      const storedProfile = localStorage.getItem(
        PROFILE_STORAGE_KEY,
      );

      if (storedProfile) {
        setProfile(JSON.parse(storedProfile));
      }
    } catch {
      localStorage.removeItem(
        PROFILE_STORAGE_KEY,
      );
    }
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSavedMessage("");
  };

  const handleSave = (event) => {
    event.preventDefault();

    localStorage.setItem(
      PROFILE_STORAGE_KEY,
      JSON.stringify(profile),
    );

    setEditing(false);
    setSavedMessage(
      "Your profile changes have been saved successfully.",
    );

    window.setTimeout(() => {
      setSavedMessage("");
    }, 3000);
  };

  return (
    <main className="applicant-profile-page">
      <section className="applicant-profile-header">
        <div className="container">
          <Link
            to="/applicant/dashboard"
            className="profile-back-link"
          >
            <FiArrowLeft />
            Back to Dashboard
          </Link>

          <div className="profile-header-content">
            <div className="profile-large-avatar">
              {profile.firstName.charAt(0)}
            </div>

            <div className="profile-heading">
              <span className="section-eyebrow">
                Applicant Profile
              </span>

              <h1>
                {profile.firstName}{" "}
                {profile.lastName}
              </h1>

              <p>{profile.headline}</p>

              <span className="profile-location">
                <FiMapPin />
                {profile.location}
              </span>
            </div>

            <button
              type="button"
              className="profile-edit-button"
              onClick={() =>
                setEditing(
                  (previous) => !previous,
                )
              }
            >
              <FiEdit3 />

              {editing
                ? "Cancel Editing"
                : "Edit Profile"}
            </button>
          </div>
        </div>
      </section>

      <section className="applicant-profile-content page-section">
        <div className="container">
          {savedMessage && (
            <div className="profile-saved-message">
              <FiCheckCircle />
              <span>{savedMessage}</span>
            </div>
          )}

          <div className="profile-layout">
            <form
              className="profile-form-card"
              onSubmit={handleSave}
            >
              <div className="profile-section-header">
                <div className="profile-section-icon">
                  <FiUser />
                </div>

                <div>
                  <h2>
                    Personal Information
                  </h2>

                  <p>
                    Keep your profile details up to date.
                  </p>
                </div>
              </div>

              <div className="profile-form-grid">
                <div className="profile-field">
                  <label htmlFor="firstName">
                    First Name
                  </label>

                  <input
                    id="firstName"
                    name="firstName"
                    value={profile.firstName}
                    onChange={handleChange}
                    disabled={!editing}
                  />
                </div>

                <div className="profile-field">
                  <label htmlFor="lastName">
                    Last Name
                  </label>

                  <input
                    id="lastName"
                    name="lastName"
                    value={profile.lastName}
                    onChange={handleChange}
                    disabled={!editing}
                  />
                </div>

                <div className="profile-field">
                  <label htmlFor="email">
                    Email Address
                  </label>

                  <div className="profile-input-icon">
                    <FiMail />

                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={profile.email}
                      onChange={handleChange}
                      disabled={!editing}
                    />
                  </div>
                </div>

                <div className="profile-field">
                  <label htmlFor="phone">
                    Phone Number
                  </label>

                  <div className="profile-input-icon">
                    <FiPhone />

                    <input
                      id="phone"
                      name="phone"
                      value={profile.phone}
                      onChange={handleChange}
                      disabled={!editing}
                    />
                  </div>
                </div>

                <div className="profile-field">
                  <label htmlFor="location">
                    Location
                  </label>

                  <div className="profile-input-icon">
                    <FiMapPin />

                    <input
                      id="location"
                      name="location"
                      value={profile.location}
                      onChange={handleChange}
                      disabled={!editing}
                    />
                  </div>
                </div>

                <div className="profile-field">
                  <label htmlFor="headline">
                    Professional Headline
                  </label>

                  <input
                    id="headline"
                    name="headline"
                    value={profile.headline}
                    onChange={handleChange}
                    disabled={!editing}
                  />
                </div>

                <div className="profile-field">
                  <label htmlFor="education">
                    Education
                  </label>

                  <input
                    id="education"
                    name="education"
                    value={profile.education}
                    onChange={handleChange}
                    disabled={!editing}
                  />
                </div>

                <div className="profile-field">
                  <label htmlFor="experience">
                    Experience
                  </label>

                  <input
                    id="experience"
                    name="experience"
                    value={profile.experience}
                    onChange={handleChange}
                    disabled={!editing}
                  />
                </div>
              </div>

              <div className="profile-section-block">
                <label htmlFor="skills">
                  Skills
                </label>

                <input
                  id="skills"
                  name="skills"
                  value={profile.skills}
                  onChange={handleChange}
                  disabled={!editing}
                  placeholder="e.g. React, JavaScript, SQL"
                />
              </div>

              <div className="profile-section-block">
                <label htmlFor="bio">
                  About You
                </label>

                <textarea
                  id="bio"
                  name="bio"
                  rows="6"
                  value={profile.bio}
                  onChange={handleChange}
                  disabled={!editing}
                />
              </div>

              {editing && (
                <div className="profile-form-footer">
                  <button
                    type="submit"
                    className="profile-save-button"
                  >
                    <FiSave />
                    Save Changes
                  </button>
                </div>
              )}
            </form>

            <aside className="profile-sidebar">
              <section className="profile-sidebar-card">
                <div className="profile-sidebar-icon">
                  <FiCheckCircle />
                </div>

                <span className="profile-sidebar-eyebrow">
                  Profile strength
                </span>

                <h2>
                  75% Complete
                </h2>

                <div className="profile-progress-bar">
                  <span />
                </div>

                <p>
                  Add a little more information to make your
                  profile more attractive to employers.
                </p>

                <div className="profile-check-list">
                  <div className="completed">
                    <FiCheckCircle />
                    Personal details
                  </div>

                  <div className="completed">
                    <FiCheckCircle />
                    Education
                  </div>

                  <div className="completed">
                    <FiCheckCircle />
                    Experience
                  </div>

                  <div>
                    <FiBriefcase />
                    Resume
                  </div>
                </div>
              </section>

              <section className="profile-sidebar-card contact-card">
                <span className="profile-sidebar-eyebrow">
                  CareerBridge
                </span>

                <h2>
                  Keep your profile updated
                </h2>

                <p>
                  A complete profile helps employers understand
                  your experience and skills.
                </p>
              </section>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ApplicantProfile;