import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import PrivateRoute from "./components/PrivateRoute";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ApplyLeave from "./pages/employee/ApplyLeave";
import LeaveHistory from "./pages/employee/LeaveHistory";
import ApproveReject from "./pages/manager/ApproveReject";
import TeamCalendar from "./pages/manager/TeamCalendar";
import EmployeeManagement from "./pages/admin/EmployeeManagement";
import LeavePolicyPage from "./pages/admin/LeavePolicyPage";
import Reports from "./pages/admin/Reports";

const HOME_BY_ROLE = {
  EMPLOYEE: "/employee/apply",
  MANAGER: "/manager/approvals",
  ADMIN: "/admin/employees",
};

function Home() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={HOME_BY_ROLE[user.role] || "/login"} replace />;
}

function Layout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Home />} />

          {/* Employee */}
          <Route path="/employee/apply" element={
            <PrivateRoute allowedRoles={["EMPLOYEE"]}>
              <Layout><ApplyLeave /></Layout>
            </PrivateRoute>
          } />
          <Route path="/employee/history" element={
            <PrivateRoute allowedRoles={["EMPLOYEE"]}>
              <Layout><LeaveHistory /></Layout>
            </PrivateRoute>
          } />

          {/* Manager */}
          <Route path="/manager/approvals" element={
            <PrivateRoute allowedRoles={["MANAGER"]}>
              <Layout><ApproveReject /></Layout>
            </PrivateRoute>
          } />
          <Route path="/manager/calendar" element={
            <PrivateRoute allowedRoles={["MANAGER"]}>
              <Layout><TeamCalendar /></Layout>
            </PrivateRoute>
          } />

          {/* Admin */}
          <Route path="/admin/employees" element={
            <PrivateRoute allowedRoles={["ADMIN"]}>
              <Layout><EmployeeManagement /></Layout>
            </PrivateRoute>
          } />
          <Route path="/admin/policy" element={
            <PrivateRoute allowedRoles={["ADMIN"]}>
              <Layout><LeavePolicyPage /></Layout>
            </PrivateRoute>
          } />
          <Route path="/admin/reports" element={
            <PrivateRoute allowedRoles={["ADMIN"]}>
              <Layout><Reports /></Layout>
            </PrivateRoute>
          } />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
