import { useState } from "react";
import {
  FiBriefcase,
  FiChevronLeft,
  FiChevronRight,
  FiFileText,
  FiGrid,
  FiLogOut,
  FiMenu,
  FiUsers,
  FiX,
} from "react-icons/fi";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/admin-layout.css";

function AdminLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] =
    useState(false);

  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const closeMobileSidebar = () => {
    setMobileSidebarOpen(false);
  };

  return (
    <div
      className={`admin-layout ${
        sidebarCollapsed ? "sidebar-collapsed" : ""
      }`}
    >
      <aside
        className={`admin-sidebar ${
          mobileSidebarOpen ? "mobile-open" : ""
        }`}
      >
        <div className="admin-sidebar-top">
          <NavLink
            to="/admin/dashboard"
            className="admin-brand"
            onClick={closeMobileSidebar}
          >
            <span className="admin-brand-mark">
              C
            </span>

            <span className="admin-brand-text">
              Career<span>Bridge</span>
              <small>ADMIN PORTAL</small>
            </span>
          </NavLink>

          <button
            type="button"
            className="mobile-close-sidebar"
            onClick={closeMobileSidebar}
            aria-label="Close sidebar"
          >
            <FiX />
          </button>
        </div>

        <nav className="admin-navigation">
          <p className="admin-navigation-label">
            MAIN MENU
          </p>

          <NavLink
            to="/admin/dashboard"
            end
            className={({ isActive }) =>
              isActive
                ? "admin-nav-link active"
                : "admin-nav-link"
            }
            onClick={closeMobileSidebar}
          >
            <FiGrid />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/admin/jobs"
            className={({ isActive }) =>
              isActive
                ? "admin-nav-link active"
                : "admin-nav-link"
            }
            onClick={closeMobileSidebar}
          >
            <FiBriefcase />
            <span>Manage Jobs</span>
          </NavLink>

          <NavLink
            to="/admin/applications"
            className={({ isActive }) =>
              isActive
                ? "admin-nav-link active"
                : "admin-nav-link"
            }
            onClick={closeMobileSidebar}
          >
            <FiFileText />
            <span>Applications</span>
          </NavLink>

          <NavLink
            to="/admin/applicants"
            className={({ isActive }) =>
              isActive
                ? "admin-nav-link active"
                : "admin-nav-link"
            }
            onClick={closeMobileSidebar}
          >
            <FiUsers />
            <span>Applicants</span>
          </NavLink>
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-user-card">
            <div className="admin-user-avatar">
              {user?.name?.charAt(0) || "A"}
            </div>

            <div className="admin-user-info">
              <strong>
                {user?.name || "CareerBridge Admin"}
              </strong>

              <span>Administrator</span>
            </div>
          </div>

          <button
            type="button"
            className="admin-logout-button"
            onClick={handleLogout}
          >
            <FiLogOut />
            <span>Logout</span>
          </button>
        </div>

        <button
          type="button"
          className="sidebar-collapse-button"
          onClick={() =>
            setSidebarCollapsed(
              (previous) => !previous,
            )
          }
          aria-label={
            sidebarCollapsed
              ? "Expand sidebar"
              : "Collapse sidebar"
          }
        >
          {sidebarCollapsed ? (
            <FiChevronRight />
          ) : (
            <FiChevronLeft />
          )}
        </button>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <button
            type="button"
            className="mobile-sidebar-button"
            onClick={() =>
              setMobileSidebarOpen(true)
            }
            aria-label="Open sidebar"
          >
            <FiMenu />
          </button>

          <div className="admin-topbar-title">
            <span>CareerBridge</span>
            <strong>Administration</strong>
          </div>

          <div className="admin-topbar-user">
            <div className="admin-topbar-avatar">
              {user?.name?.charAt(0) || "A"}
            </div>

            <div>
              <strong>
                {user?.name || "Admin"}
              </strong>

              <span>Admin Account</span>
            </div>
          </div>
        </header>

        <div className="admin-page-content">
          <Outlet />
        </div>
      </div>

      {mobileSidebarOpen && (
        <button
          type="button"
          className="admin-sidebar-overlay"
          onClick={closeMobileSidebar}
          aria-label="Close navigation"
        />
      )}
    </div>
  );
}

export default AdminLayout;