import { Routes, Route, Navigate } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateJob from "./pages/CreateJob";
import JobList from "./pages/JobList";
import ApplicationList from "./pages/ApplicationList";
import ApplyJob from "./pages/ApplyJob";

function PrivateRoute({ children }) {
  const token = localStorage.getItem("access");
  return token ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/jobs"
        element={
          <PrivateRoute>
            <JobList />
          </PrivateRoute>
        }
      />
      <Route
        path="/jobs/create"
        element={
          <PrivateRoute>
            <CreateJob />
          </PrivateRoute>
        }
      />
      <Route
        path="/jobs/:id/apply"
        element={
          <PrivateRoute>
            <ApplyJob />
          </PrivateRoute>
        }
      />

    <Route
  path="/applications"
  element={
    <PrivateRoute>
      <ApplicationList />
    </PrivateRoute>
  }
/>
      <Route
        path="/applications"
        element={
          <PrivateRoute>
            <ApplicationList />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}