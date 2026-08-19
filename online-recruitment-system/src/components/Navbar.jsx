import { useState } from "react";
import {
  FiBriefcase,
  FiLogOut,
  FiMenu,
  FiUser,
  FiX,
} from "react-icons/fi";
import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] =
    useState(false);

  const navigate = useNavigate();
  const {
    user,
    isAuthenticated,
    logout,
  } = useAuth();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/");
  };

  const dashboardPath =
    user?.role === "admin"
      ? "/admin/dashboard"
      : "/applicant/dashboard";

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link
          to="/"
          className="navbar-brand"
          onClick={closeMenu}
        >
          <span className="brand-mark">
            <FiBriefcase />
          </span>

          <span className="brand-name">
            Career<span>Bridge</span>
          </span>
        </Link>

        <button
          className="mobile-menu-button"
          type="button"
          aria-label={
            menuOpen
              ? "Close menu"
              : "Open menu"
          }
          onClick={() =>
            setMenuOpen(
              (previous) => !previous,
            )
          }
        >
          {menuOpen ? (
            <FiX />
          ) : (
            <FiMenu />
          )}
        </button>

        <nav
          className={`navbar-menu ${
            menuOpen ? "open" : ""
          }`}
        >
          <div className="navbar-links">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive
                  ? "nav-link active"
                  : "nav-link"
              }
              onClick={closeMenu}
            >
              Home
            </NavLink>

            <NavLink
              to="/jobs"
              className={({ isActive }) =>
                isActive
                  ? "nav-link active"
                  : "nav-link"
              }
              onClick={closeMenu}
            >
              Jobs
            </NavLink>

            {isAuthenticated &&
              user?.role ===
                "applicant" && (
                <NavLink
                  to="/applicant/applications"
                  className={({ isActive }) =>
                    isActive
                      ? "nav-link active"
                      : "nav-link"
                  }
                  onClick={closeMenu}
                >
                  My Applications
                </NavLink>
              )}

            {isAuthenticated &&
              user?.role ===
                "admin" && (
                <NavLink
                  to="/admin/dashboard"
                  className={({ isActive }) =>
                    isActive
                      ? "nav-link active"
                      : "nav-link"
                  }
                  onClick={closeMenu}
                >
                  Admin
                </NavLink>
              )}
          </div>

          <div className="navbar-actions">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/login"
                  className="nav-login"
                  onClick={closeMenu}
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="nav-register"
                  onClick={closeMenu}
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <Link
                  to={dashboardPath}
                  className="nav-user-button"
                  onClick={closeMenu}
                >
                  <FiUser />
                  <span>
                    {user?.name ||
                      "Account"}
                  </span>
                </Link>

                <button
                  type="button"
                  className="nav-logout-button"
                  onClick={handleLogout}
                >
                  <FiLogOut />
                  <span>Logout</span>
                </button>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;