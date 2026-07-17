import React, { useEffect, useState } from "react";
import api from "../../services/api";
import StatusBadge from "../../components/StatusBadge";
import "../shared.css";

export default function Reports() {
  const [summary, setSummary] = useState(null);
  const [leaves, setLeaves] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const [sumRes, leavesRes] = await Promise.all([
          api.get("/admin/reports/summary"),
          api.get("/admin/leaves"),
        ]);
        setSummary(sumRes.data);
        setLeaves(leavesRes.data);
      } catch (err) {
        setError("Failed to load reports.");
      }
    })();
  }, []);

  return (
    <div className="page">
      <h1>Reports</h1>
      {error && <div className="error-text">{error}</div>}

      {summary && (
        <div className="grid-3" style={{ marginBottom: 20 }}>
          <div className="stat-box">
            <div className="value">{summary.totalRequests}</div>
            <div className="label">Total Leave Requests</div>
          </div>
          <div className="stat-box">
            <div className="value">{summary.totalDaysApproved}</div>
            <div className="label">Total Approved Days</div>
          </div>
          <div className="stat-box">
            <div className="value">{summary.byStatus?.PENDING || 0}</div>
            <div className="label">Pending Requests</div>
          </div>
        </div>
      )}

      <div className="card">
        <h2 style={{ fontSize: 16 }}>All Leave Requests</h2>
        <table>
          <thead>
            <tr><th>Employee</th><th>Type</th><th>From</th><th>To</th><th>Days</th><th>Status</th></tr>
          </thead>
          <tbody>
            {leaves.map((l) => (
              <tr key={l.id}>
                <td>{l.employeeName}</td>
                <td>{l.leaveType}</td>
                <td>{l.startDate}</td>
                <td>{l.endDate}</td>
                <td>{l.numberOfDays}</td>
                <td><StatusBadge status={l.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
