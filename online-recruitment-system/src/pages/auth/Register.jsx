import { useState } from "react";
import {
  FiArrowLeft,
  FiBriefcase,
  FiCheckCircle,
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiPhone,
  FiUser,
} from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../styles/auth.css";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const form = event.currentTarget;
    const firstName = form.querySelector("#register-first-name")?.value?.trim();
    const lastName = form.querySelector("#register-last-name")?.value?.trim();
    const email = form.querySelector("#register-email")?.value?.trim();
    const phone = form.querySelector("#register-phone")?.value?.trim();
    const password = form.querySelector("#register-password")?.value;
    const confirmPassword = form.querySelector("#register-confirm-password")?.value;

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    try {
      await register({
        firstName,
        lastName,
        email,
        phone,
        password,
      });

      setSuccessMessage("Account created successfully. Redirecting...");

      window.setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (error) {
      setErrorMessage(
        error?.response?.data?.message ||
          "Unable to create account right now. Please try again.",
      );
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-container">
        <section className="auth-brand-panel">
          <Link to="/" className="auth-back-link">
            <FiArrowLeft />
            Back to CareerBridge
          </Link>

          <div className="auth-brand-content">
            <div className="auth-large-brand">
              <span className="auth-large-brand-mark">
                <FiBriefcase />
              </span>

              <span>
                Career<span>Bridge</span>
              </span>
            </div>

            <span className="auth-eyebrow">
              Start your journey
            </span>

            <h1>
              Build your profile.
              <span>Find your opportunity.</span>
            </h1>

            <p>
              Create your CareerBridge applicant account and
              start exploring opportunities that match your
              skills and career goals.
            </p>

            <div className="auth-feature-list">
              <div className="auth-feature">
                <div className="auth-feature-icon">
                  <FiCheckCircle />
                </div>

                <div>
                  <strong>Easy applications</strong>
                  <span>Apply to opportunities with ease.</span>
                </div>
              </div>

              <div className="auth-feature">
                <div className="auth-feature-icon">
                  <FiCheckCircle />
                </div>

                <div>
                  <strong>Track your progress</strong>
                  <span>Stay updated on application status.</span>
                </div>
              </div>

              <div className="auth-feature">
                <div className="auth-feature-icon">
                  <FiCheckCircle />
                </div>

                <div>
                  <strong>Discover better opportunities</strong>
                  <span>Explore roles that fit your career.</span>
                </div>
              </div>
            </div>
          </div>

          <p className="auth-panel-footer">
            © 2026 CareerBridge
          </p>
        </section>

        <section className="auth-form-panel">
          <div className="auth-form-wrapper register-wrapper">
            <div className="auth-mobile-brand">
              <Link to="/" className="auth-mobile-brand-link">
                <span className="auth-mobile-brand-mark">
                  <FiBriefcase />
                </span>

                <span>
                  Career<span>Bridge</span>
                </span>
              </Link>
            </div>

            <div className="auth-heading">
              <span className="auth-form-eyebrow">
                Create account
              </span>

              <h2>Join CareerBridge</h2>

              <p>
                Create your applicant account to get started.
              </p>
            </div>

            <form
              className="auth-form register-form"
              onSubmit={handleSubmit}
            >
              <div className="auth-two-column">
                <div className="auth-field">
                  <label htmlFor="register-first-name">
                    First Name
                  </label>

                  <div className="auth-input-wrapper">
                    <FiUser className="auth-input-icon" />

                    <input
                      id="register-first-name"
                      type="text"
                      placeholder="First name"
                      autoComplete="given-name"
                      required
                    />
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="register-last-name">
                    Last Name
                  </label>

                  <div className="auth-input-wrapper">
                    <FiUser className="auth-input-icon" />

                    <input
                      id="register-last-name"
                      type="text"
                      placeholder="Last name"
                      autoComplete="family-name"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="register-email">
                  Email Address
                </label>

                <div className="auth-input-wrapper">
                  <FiMail className="auth-input-icon" />

                  <input
                    id="register-email"
                    type="email"
                    placeholder="Enter your email address"
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="register-phone">
                  Phone Number
                </label>

                <div className="auth-input-wrapper">
                  <FiPhone className="auth-input-icon" />

                  <input
                    id="register-phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    autoComplete="tel"
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="register-password">
                  Password
                </label>

                <div className="auth-input-wrapper">
                  <FiLock className="auth-input-icon" />

                  <input
                    id="register-password"
                    type={
                      showPassword ? "text" : "password"
                    }
                    placeholder="Create a password"
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    onClick={() =>
                      setShowPassword(
                        (previous) => !previous,
                      )
                    }
                  >
                    {showPassword ? (
                      <FiEyeOff />
                    ) : (
                      <FiEye />
                    )}
                  </button>
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="register-confirm-password">
                  Confirm Password
                </label>

                <div className="auth-input-wrapper">
                  <FiLock className="auth-input-icon" />

                  <input
                    id="register-confirm-password"
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Confirm your password"
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    aria-label={
                      showConfirmPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    onClick={() =>
                      setShowConfirmPassword(
                        (previous) => !previous,
                      )
                    }
                  >
                    {showConfirmPassword ? (
                      <FiEyeOff />
                    ) : (
                      <FiEye />
                    )}
                  </button>
                </div>
              </div>

              <label className="terms-checkbox">
                <input type="checkbox" required />

                <span>
                  I agree to the{" "}
                  <a href="#terms">
                    Terms & Conditions
                  </a>{" "}
                  and{" "}
                  <a href="#privacy">
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>

              <button
                type="submit"
                className="auth-submit-button"
              >
                Create Applicant Account
              </button>
            </form>

            <div className="auth-login-prompt">
              <span>Already have an account?</span>

              <Link to="/login">
                Sign In
              </Link>
            </div>

            <p className="auth-mobile-footer">
              © 2026 CareerBridge. All rights reserved.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Register;