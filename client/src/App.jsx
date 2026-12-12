import { Navigate, Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CitizenDashboard from "./pages/CitizenDashboard";
import ReportIssue from "./pages/ReportIssue";
import MyComplaints from "./pages/MyComplaints";
import ComplaintDetails from "./pages/ComplaintDetails";
import ComingSoon from "./pages/ComingSoon";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./layouts/DashboardLayout";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Sirf citizen */}
      <Route element={<ProtectedRoute roles={["citizen"]} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<CitizenDashboard />} />
          <Route path="/report" element={<ReportIssue />} />
          <Route path="/complaints" element={<MyComplaints />} />
          <Route path="/complaints/:id" element={<ComplaintDetails />} />
        </Route>
      </Route>

      {/* Sirf staff */}
      <Route element={<ProtectedRoute roles={["staff"]} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/staff" element={<Dashboard />} />
          <Route path="/staff/complaints" element={<ComingSoon title="Manage Complaints" />} />
          <Route path="/staff/analytics" element={<ComingSoon title="Analytics Dashboard" />} />
        </Route>
      </Route>

      {/* Dono roles */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/map" element={<ComingSoon title="Civic Issues Map" />} />
          <Route path="/profile" element={<ComingSoon title="Profile & Settings" />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;