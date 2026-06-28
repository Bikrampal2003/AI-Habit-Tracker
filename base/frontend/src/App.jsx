import { Routes, Route, Navigate } from "react-router-dom";

import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import VerifyOtp from "./pages/VerifyOtp.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import Habits from "./pages/Habits.jsx";
import Weekly from "./pages/Weekly.jsx";
import Insights from "./pages/Insights.jsx";
import Stats from "./pages/Stats.jsx";

import AppLayout from "./components/AppLayout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AdminProtectedRoute from "./components/AdminProtectedRoute.jsx";

import AdminLayout from "./layouts/AdminLayout.jsx";

import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import Users from "./pages/admin/Users.jsx";
import UserDetails from "./pages/admin/UserDetails.jsx";
import HabitsAdmin from "./pages/admin/Habits.jsx";
import Analytics from "./pages/admin/Analytics.jsx";
import ActivityLogs from "./pages/admin/ActivityLogs.jsx";
import Profile from "./pages/admin/Profile.jsx";

export default function App() {
  return (
    <Routes>
      {/* PUBLIC ROUTES */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verify-otp" element={<VerifyOtp />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      

      {/* USER AREA */}
      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/habits" element={<Habits />} />
        <Route path="/weekly" element={<Weekly />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/stats" element={<Stats />} />
      </Route>

      {/* ADMIN AREA */}
      <Route
        element={
          <AdminProtectedRoute>
            <AdminLayout />
          </AdminProtectedRoute>
        }
      >
        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin/users"
          element={<Users />}
        />

        <Route
          path="/admin/users/:id"
          element={<UserDetails />}
        />

        <Route
          path="/admin/habits"
          element={<HabitsAdmin />}
        />

        <Route
          path="/admin/analytics"
          element={<Analytics />}
        />
        <Route
  path="/admin/activity-logs"
  element={<ActivityLogs />}
/>

<Route
  path="/admin/profile"
  element={<Profile />}
/>
      </Route>

      

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}