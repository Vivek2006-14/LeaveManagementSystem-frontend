import React, { useState } from "react";
import api from "../../services/api";
import "../shared.css";

function defaultRange() {
  const now = new Date();
  const first = new Date(now.getFullYear(), now.getMonth(), 1);
  const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const fmt = (d) => d.toISOString().slice(0, 10);
  return { from: fmt(first), to: fmt(last) };
}

export default function TeamCalendar() {
  const [range, setRange] = useState(defaultRange());
  const [leaves, setLeaves] = useState([]);
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);

  const load = async (e) => {
    if (e) e.preventDefault();
    setError("");
    try {
      const { data } = await api.get("/manager/team-calendar", { params: range });
      setLeaves(data);
      setLoaded(true);
    } catch (err) {
      setError("Failed to load team calendar.");
    }
  };

  return (
    <div className="page">
      <h1>Team Calendar</h1>
      <form className="card" onSubmit={load} style={{ display: "flex", gap: 16, alignItems: "flex-end" }}>
        <div className="form-row">
          <label>From</label>
          <input type="date" value={range.from} onChange={(e) => setRange({ ...range, from: e.target.value })} />
        </div>
        <div className="form-row">
          <label>To</label>
          <input type="date" value={range.to} onChange={(e) => setRange({ ...range, to: e.target.value })} />
        </div>
        <button className="btn" type="submit">View</button>
      </form>

      {error && <div className="error-text">{error}</div>}

      <div className="card">
        <table>
          <thead>
            <tr><th>Employee</th><th>Leave Type</th><th>From</th><th>To</th><th>Days</th></tr>
          </thead>
          <tbody>
            {leaves.map((l) => (
              <tr key={l.id}>
                <td>{l.employeeName}</td>
                <td>{l.leaveType}</td>
                <td>{l.startDate}</td>
                <td>{l.endDate}</td>
                <td>{l.numberOfDays}</td>
              </tr>
            ))}
            {loaded && leaves.length === 0 && (
              <tr><td colSpan={5} style={{ color: "#6b7280" }}>No approved leaves in this range.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
