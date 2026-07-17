import React, { useEffect, useState } from "react";
import api from "../../services/api";
import "../shared.css";

const ROLES = ["EMPLOYEE", "MANAGER", "ADMIN"];

export default function EmployeeManagement() {
  const [employees, setEmployees] = useState([]);
  const [managers, setManagers] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    fullName: "", username: "", email: "", password: "", role: "EMPLOYEE", department: "", managerId: "",
  });

  const load = async () => {
    try {
      const [empRes, mgrRes] = await Promise.all([
        api.get("/admin/employees"),
        api.get("/admin/managers"),
      ]);
      setEmployees(empRes.data);
      setManagers(mgrRes.data);
    } catch (err) {
      setError("Failed to load users.");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAdd = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      const payload = { ...form, managerId: form.managerId ? Number(form.managerId) : null };
      await api.post("/admin/employees", payload);
      setMessage("User added.");
      setForm({ fullName: "", username: "", email: "", password: "", role: "EMPLOYEE", department: "", managerId: "" });
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add user.");
    }
  };

  const toggleActive = async (emp) => {
    try {
      await api.put(`/admin/employees/${emp.id}/status`, null, { params: { active: !emp.active } });
      load();
    } catch (err) {
      setError("Failed to update status.");
    }
  };

  return (
    <div className="page">
      <h1>User Management</h1>

      <form className="card" onSubmit={handleAdd}>
        <h2 style={{ fontSize: 16 }}>Add Employee / Manager / Admin</h2>
        <div className="grid-3">
          <div className="form-row">
            <label>Full Name</label>
            <input name="fullName" value={form.fullName} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <label>Username</label>
            <input name="username" value={form.username} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <label>Temporary Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <label>Role</label>
            <select name="role" value={form.role} onChange={handleChange}>
              {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div className="form-row">
            <label>Department</label>
            <input name="department" value={form.department} onChange={handleChange} />
          </div>
          <div className="form-row">
            <label>Reporting Manager</label>
            <select name="managerId" value={form.managerId} onChange={handleChange}>
              <option value="">— None —</option>
              {managers.map((m) => <option key={m.id} value={m.id}>{m.fullName}</option>)}
            </select>
          </div>
        </div>
        {error && <div className="error-text">{error}</div>}
        {message && <div className="success-text">{message}</div>}
        <button className="btn" type="submit">Add</button>
      </form>

      <div className="card">
        <h2 style={{ fontSize: 16 }}>All Users</h2>
        <table>
          <thead>
            <tr><th>Name</th><th>Username</th><th>Email</th><th>Role</th><th>Department</th><th>Manager</th><th>Status</th><th></th></tr>
          </thead>
          <tbody>
            {employees.map((e) => (
              <tr key={e.id}>
                <td>{e.fullName}</td>
                <td>{e.username}</td>
                <td>{e.email}</td>
                <td><span className={`role-pill ${e.role}`}>{e.role}</span></td>
                <td>{e.department || "—"}</td>
                <td>{e.managerName || "—"}</td>
                <td>{e.active ? "Active" : "Inactive"}</td>
                <td>
                  <button className="btn secondary" style={{ padding: "4px 10px", fontSize: 12 }}
                          onClick={() => toggleActive(e)}>
                    {e.active ? "Deactivate" : "Activate"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
