import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import "./shared.css";

const HOME_BY_ROLE = {
  EMPLOYEE: "/employee/apply",
  MANAGER: "/manager/approvals",
  ADMIN: "/admin/employees",
};

const ROLES = [
  { value: "EMPLOYEE", label: "Employee" },
  { value: "MANAGER", label: "Manager" },
  { value: "ADMIN", label: "Admin" },
];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "EMPLOYEE",
    department: "",
    managerId: "",
  });
  const [managers, setManagers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Best-effort: only works if a manager list is publicly reachable for an
    // authenticated admin session; harmless no-op otherwise for self-service sign-up.
    api.get("/admin/managers").then((res) => setManagers(res.data)).catch(() => {});
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        fullName: form.fullName,
        username: form.username,
        email: form.email,
        password: form.password,
        role: form.role,
        department: form.department || null,
        managerId: form.role === "EMPLOYEE" && form.managerId ? Number(form.managerId) : null,
      };
      const user = await register(payload);
      navigate(HOME_BY_ROLE[user.role] || "/login");
    } catch (err) {
      const fieldErrors = err.response?.data?.fieldErrors;
      const firstFieldError = fieldErrors && Object.values(fieldErrors)[0];
      setError(err.response?.data?.message || firstFieldError || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <form onSubmit={handleSubmit} className="auth-card" style={{ maxWidth: 460 }}>
        <div className="auth-brand">
          <div className="logo-dot" />
          <h1>Create your account</h1>
        </div>
        <p className="subtitle">Register as an Employee, Manager, or Admin</p>

        <div className="form-row">
          <label>Full Name</label>
          <input name="fullName" value={form.fullName} onChange={handleChange} required />
        </div>
        <div className="form-row">
          <label>Username</label>
          <input name="username" value={form.username} onChange={handleChange} autoComplete="username" required />
        </div>
        <div className="form-row">
          <label>Email</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} required />
        </div>
        <div className="form-row">
          <label>Password</label>
          <input type="password" name="password" value={form.password} onChange={handleChange}
                 autoComplete="new-password" required minLength={6} />
        </div>
        <div className="form-row">
          <label>Confirm Password</label>
          <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange}
                 autoComplete="new-password" required minLength={6} />
        </div>
        <div className="form-row">
          <label>Role</label>
          <select name="role" value={form.role} onChange={handleChange}>
            {ROLES.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
          </select>
        </div>
        <div className="form-row">
          <label>Department</label>
          <input name="department" value={form.department} onChange={handleChange} placeholder="Optional" />
        </div>

        {form.role === "EMPLOYEE" && managers.length > 0 && (
          <div className="form-row">
            <label>Reporting Manager</label>
            <select name="managerId" value={form.managerId} onChange={handleChange}>
              <option value="">— None —</option>
              {managers.map((m) => <option key={m.id} value={m.id}>{m.fullName}</option>)}
            </select>
          </div>
        )}

        {error && <div className="error-text">{error}</div>}

        <button className="btn" type="submit" disabled={loading} style={{ width: "100%", marginTop: 8 }}>
          {loading ? "Creating account..." : "Register"}
        </button>

        <div className="auth-footer-link">
          Already have an account? <Link to="/login">Sign in</Link>
        </div>
      </form>
    </div>
  );
}
