import React, { useEffect, useState } from "react";
import api from "../../services/api";
import "../shared.css";

const LEAVE_TYPES = ["CASUAL", "SICK", "EARNED", "MATERNITY", "PATERNITY", "UNPAID"];

export default function LeavePolicyPage() {
  const [policies, setPolicies] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    leaveType: "CASUAL", annualQuota: 12, carryForwardAllowed: false, maxCarryForwardDays: 0, description: "",
  });

  const load = async () => {
    try {
      const { data } = await api.get("/admin/leave-policies");
      setPolicies(data);
    } catch (err) {
      setError("Failed to load leave policies.");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      await api.post("/admin/leave-policies", {
        ...form,
        annualQuota: Number(form.annualQuota),
        maxCarryForwardDays: Number(form.maxCarryForwardDays || 0),
      });
      setMessage("Leave policy saved.");
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save policy.");
    }
  };

  const remove = async (id) => {
    try {
      await api.delete(`/admin/leave-policies/${id}`);
      load();
    } catch (err) {
      setError("Failed to delete policy.");
    }
  };

  return (
    <div className="page">
      <h1>Leave Policy</h1>

      <form className="card" onSubmit={handleSubmit}>
        <h2 style={{ fontSize: 16 }}>Create / Update Policy</h2>
        <div className="grid-3">
          <div className="form-row">
            <label>Leave Type</label>
            <select name="leaveType" value={form.leaveType} onChange={handleChange}>
              {LEAVE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="form-row">
            <label>Annual Quota (days)</label>
            <input type="number" name="annualQuota" value={form.annualQuota} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <label>Max Carry Forward Days</label>
            <input type="number" name="maxCarryForwardDays" value={form.maxCarryForwardDays} onChange={handleChange} />
          </div>
        </div>
        <div className="form-row" style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <input type="checkbox" name="carryForwardAllowed" checked={form.carryForwardAllowed} onChange={handleChange} style={{ width: "auto" }} />
          <label style={{ margin: 0 }}>Allow carry forward</label>
        </div>
        <div className="form-row">
          <label>Description</label>
          <textarea name="description" rows={2} value={form.description} onChange={handleChange} />
        </div>
        {error && <div className="error-text">{error}</div>}
        {message && <div className="success-text">{message}</div>}
        <button className="btn" type="submit">Save Policy</button>
      </form>

      <div className="card">
        <h2 style={{ fontSize: 16 }}>Existing Policies</h2>
        <table>
          <thead>
            <tr><th>Type</th><th>Annual Quota</th><th>Carry Forward</th><th>Max CF Days</th><th>Description</th><th></th></tr>
          </thead>
          <tbody>
            {policies.map((p) => (
              <tr key={p.id}>
                <td>{p.leaveType}</td>
                <td>{p.annualQuota}</td>
                <td>{p.carryForwardAllowed ? "Yes" : "No"}</td>
                <td>{p.maxCarryForwardDays ?? "—"}</td>
                <td>{p.description}</td>
                <td>
                  <button className="btn danger" style={{ padding: "4px 10px", fontSize: 12 }} onClick={() => remove(p.id)}>
                    Delete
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
