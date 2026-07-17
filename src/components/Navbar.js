import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

const LINKS = {
  EMPLOYEE: [
    { to: "/employee/apply", label: "Apply Leave" },
    { to: "/employee/history", label: "Leave History" },
  ],
  MANAGER: [
    { to: "/manager/approvals", label: "Approve / Reject" },
    { to: "/manager/calendar", label: "Team Calendar" },
  ],
  ADMIN: [
    { to: "/admin/employees", label: "User Management" },
    { to: "/admin/policy", label: "Leave Policy" },
    { to: "/admin/reports", label: "Reports" },
  ],
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">Leave Portal</div>
      <div className="navbar-links">
        {(LINKS[user.role] || []).map((link) => (
          <Link key={link.to} to={link.to}>
            {link.label}
          </Link>
        ))}
      </div>
      <div className="navbar-user">
        <span>{user.fullName}</span>
        <span className="badge">{user.role}</span>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}
