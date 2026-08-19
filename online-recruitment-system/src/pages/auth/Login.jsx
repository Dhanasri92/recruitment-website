import { useEffect, useState } from "react";
import {
  FiArrowLeft,
  FiBriefcase,
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiShield,
  FiUser,
} from "react-icons/fi";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import "../../styles/auth.css";
import { useAuth } from "../../context/AuthContext";

const demoAccounts = {
  applicant: {
    email: "applicant@careerbridge.com",
    password: "Applicant@123",
    user: {
      id: "demo-applicant-001",
      name: "Demo Applicant",
      email: "applicant@careerbridge.com",
      role: "applicant",
    },
  },

  admin: {
    email: "admin@careerbridge.com",
    password: "Admin@123",
    user: {
      id: "demo-admin-001",
      name: "CareerBridge Admin",
      email: "admin@careerbridge.com",
      role: "admin",
    },
  },
};

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setDemoUser, login } = useAuth();

  const [role, setRole] = useState("applicant");
  const [email, setEmail] = useState(
    demoAccounts.applicant.email,
  );
  const [password, setPassword] = useState(
    demoAccounts.applicant.password,
  );
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const account = demoAccounts[role];

    setEmail(account.email);
    setPassword(account.password);
    setErrorMessage("");
  }, [role]);

  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    try {
      const account = demoAccounts[role];
      const enteredEmail = email.trim().toLowerCase();
      const expectedEmail = account.email.toLowerCase();

      if (
        enteredEmail === expectedEmail &&
        password === account.password
      ) {
        setDemoUser(account.user, rememberMe);

        const redirectPath =
          location.state?.from?.pathname ||
          (role === "admin"
            ? "/admin/dashboard"
            : "/applicant/dashboard");

        navigate(redirectPath, {
          replace: true,
        });
        return;
      }

      const user = await login({ email, password });

      const redirectPath =
        location.state?.from?.pathname ||
        (user?.role === "admin"
          ? "/admin/dashboard"
          : "/applicant/dashboard");

      navigate(redirectPath, {
        replace: true,
      });
    } catch (error) {
      setErrorMessage(
        error?.response?.data?.message ||
          "Invalid credentials. Please use the demo credentials or a valid backend account.",
      );
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-container">
        <section className="auth-brand-panel">
          <Link
            to="/"
            className="auth-back-link"
          >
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
              Welcome back
            </span>

            <h1>
              Your next opportunity
              <span>starts here.</span>
            </h1>

            <p>
              Sign in to discover opportunities, manage
              applications, and take the next step in your
              career.
            </p>

            <div className="auth-feature-list">
              <div className="auth-feature">
                <div className="auth-feature-icon">
                  <FiBriefcase />
                </div>

                <div>
                  <strong>
                    Discover opportunities
                  </strong>

                  <span>
                    Find jobs that match your skills.
                  </span>
                </div>
              </div>

              <div className="auth-feature">
                <div className="auth-feature-icon">
                  <FiShield />
                </div>

                <div>
                  <strong>
                    Secure access
                  </strong>

                  <span>
                    Your account stays protected.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <p className="auth-panel-footer">
            © 2026 CareerBridge
          </p>
        </section>

        <section className="auth-form-panel">
          <div className="auth-form-wrapper">
            <div className="auth-mobile-brand">
              <Link
                to="/"
                className="auth-mobile-brand-link"
              >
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
                Sign in
              </span>

              <h2>Welcome back</h2>

              <p>
                Sign in to continue to your CareerBridge
                account.
              </p>
            </div>

            <div className="role-selector">
              <button
                type="button"
                className={
                  role === "applicant"
                    ? "role-option active"
                    : "role-option"
                }
                onClick={() =>
                  handleRoleChange("applicant")
                }
              >
                <FiUser />
                <span>Applicant</span>
              </button>

              <button
                type="button"
                className={
                  role === "admin"
                    ? "role-option active"
                    : "role-option"
                }
                onClick={() =>
                  handleRoleChange("admin")
                }
              >
                <FiShield />
                <span>Admin</span>
              </button>
            </div>

            <div className="demo-credentials">
              <div>
                <strong>
                  Frontend Demo Login
                </strong>

                <span>
                  Email: {demoAccounts[role].email}
                </span>

                <span>
                  Password: {demoAccounts[role].password}
                </span>
              </div>
            </div>

            {errorMessage && (
              <div className="auth-error-message">
                {errorMessage}
              </div>
            )}

            <form
              className="auth-form"
              onSubmit={handleSubmit}
            >
              <div className="auth-field">
                <label htmlFor="login-email">
                  Email Address
                </label>

                <div className="auth-input-wrapper">
                  <FiMail className="auth-input-icon" />

                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(event) =>
                      setEmail(event.target.value)
                    }
                    placeholder="Enter your email address"
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <div className="auth-label-row">
                  <label htmlFor="login-password">
                    Password
                  </label>

                  <button
                    type="button"
                    className="forgot-password-link"
                    onClick={() =>
                      setErrorMessage(
                        "Forgot Password will be connected during the backend integration phase.",
                      )
                    }
                  >
                    Forgot Password?
                  </button>
                </div>

                <div className="auth-input-wrapper">
                  <FiLock className="auth-input-icon" />

                  <input
                    id="login-password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    placeholder="Enter your password"
                    autoComplete="current-password"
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

              <label className="remember-me">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) =>
                    setRememberMe(
                      event.target.checked,
                    )
                  }
                />

                <span>
                  Remember me
                </span>
              </label>

              <button
                type="submit"
                className="auth-submit-button"
              >
                Sign In
              </button>
            </form>

            <div className="auth-divider">
              <span>
                New to CareerBridge?
              </span>
            </div>

            <Link
              to="/register"
              className="auth-secondary-button"
            >
              Create Applicant Account
            </Link>

            <p className="auth-mobile-footer">
              © 2026 CareerBridge. All rights reserved.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Login;