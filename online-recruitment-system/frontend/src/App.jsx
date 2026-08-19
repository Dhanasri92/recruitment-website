import { Navigate, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./layouts/AdminLayout";
import AddJob from "./pages/admin/AddJob";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ApplicantDetails from "./pages/admin/ApplicantDetails";
import Applicants from "./pages/admin/Applicants";
import ApplicationDetails from "./pages/admin/ApplicationDetails";
import Applications from "./pages/admin/Applications";
import EditJob from "./pages/admin/EditJob";
import ManageJobs from "./pages/admin/ManageJobs";
import Home from "./pages/Home";
import ApplicantDashboard from "./pages/applicant/ApplicantDashboard";
import ApplicantProfile from "./pages/applicant/ApplicantProfile";
import ApplyJob from "./pages/applicant/ApplyJob";
import JobDetails from "./pages/applicant/JobDetails";
import Jobs from "./pages/applicant/Jobs";
import MyApplications from "./pages/applicant/MyApplications";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Navbar />
            <Home />
            <Footer />
          </>
        }
      />

      <Route
        path="/jobs"
        element={
          <>
            <Navbar />
            <Jobs />
            <Footer />
          </>
        }
      />

      <Route
        path="/jobs/:id"
        element={
          <>
            <Navbar />
            <JobDetails />
            <Footer />
          </>
        }
      />

      <Route
        path="/jobs/:id/apply"
        element={<ApplyJob />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        element={
          <ProtectedRoute allowedRoles={["applicant"]} />
        }
      >
        <Route
          path="/applicant/dashboard"
          element={
            <>
              <Navbar />
              <ApplicantDashboard />
              <Footer />
            </>
          }
        />

        <Route
          path="/applicant/applications"
          element={
            <>
              <Navbar />
              <MyApplications />
              <Footer />
            </>
          }
        />

        <Route
          path="/applicant/profile"
          element={
            <>
              <Navbar />
              <ApplicantProfile />
              <Footer />
            </>
          }
        />
      </Route>

      <Route
        element={
          <ProtectedRoute allowedRoles={["admin"]} />
        }
      >
        <Route element={<AdminLayout />}>
          <Route
            path="/admin/dashboard"
            element={<AdminDashboard />}
          />

          <Route
            path="/admin/jobs"
            element={<ManageJobs />}
          />

          <Route
            path="/admin/jobs/add"
            element={<AddJob />}
          />

          <Route
            path="/admin/jobs/:id/edit"
            element={<EditJob />}
          />

          <Route
            path="/admin/applications"
            element={<Applications />}
          />

          <Route
            path="/admin/applications/:id"
            element={<ApplicationDetails />}
          />

          <Route
            path="/admin/applicants"
            element={<Applicants />}
          />

          <Route
            path="/admin/applicants/:id"
            element={<ApplicantDetails />}
          />
        </Route>
      </Route>

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}

export default App;