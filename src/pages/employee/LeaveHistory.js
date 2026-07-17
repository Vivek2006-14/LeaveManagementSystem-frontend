import React, { useEffect, useState } from "react";
import api from "../../services/api";
import StatusBadge from "../../components/StatusBadge";
import "../shared.css";

export default function LeaveHistory() {
  const [leaves, setLeaves] = useState([]);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  const load = async () => {
    try {
      const { data } = await api.get("/employee/leaves/history");
      setLeaves(data);
    } catch (err) {
      setError("Failed to load leave history.");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const cancelLeave = async (id) => {
    setBusyId(id);
    try {
      await api.put(`/employee/leaves/${id}/cancel`);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not cancel leave.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="page">
      <h1>Leave History</h1>
      <div className="card">
        {error && <div className="error-text">{error}</div>}
        <table>
          <thead>
            <tr>
              <th>Type</th><th>From</th><th>To</th><th>Days</th><th>Status</th><th>Applied On</th><th></th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((l) => (
              <tr key={l.id}>
                <td>{l.leaveType}</td>
                <td>{l.startDate}</td>
                <td>{l.endDate}</td>
                <td>{l.numberOfDays}</td>
                <td><StatusBadge status={l.status} /></td>
                <td>{new Date(l.appliedOn).toLocaleDateString()}</td>
                <td>
                  {(l.status === "PENDING" || l.status === "APPROVED") && (
                    <button
                      className="btn danger"
                      style={{ padding: "4px 10px", fontSize: 12 }}
                      disabled={busyId === l.id}
                      onClick={() => cancelLeave(l.id)}
                    >
                      Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {leaves.length === 0 && (
              <tr><td colSpan={7} style={{ color: "#6b7280" }}>No leave requests yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
