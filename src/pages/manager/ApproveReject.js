import React, { useEffect, useState } from "react";
import api from "../../services/api";
import StatusBadge from "../../components/StatusBadge";
import "../shared.css";

export default function ApproveReject() {
  const [pending, setPending] = useState([]);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [comments, setComments] = useState({});

  const load = async () => {
    try {
      const { data } = await api.get("/manager/leaves/pending");
      setPending(data);
    } catch (err) {
      setError("Failed to load pending requests.");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const act = async (id, action) => {
    setBusyId(id);
    try {
      await api.put(`/manager/leaves/${id}/${action}`, { comment: comments[id] || "" });
      load();
    } catch (err) {
      setError(err.response?.data?.message || `Could not ${action} leave.`);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="page">
      <h1>Pending Leave Requests</h1>
      <div className="card">
        {error && <div className="error-text">{error}</div>}
        <table>
          <thead>
            <tr>
              <th>Employee</th><th>Type</th><th>From</th><th>To</th><th>Days</th><th>Reason</th><th>Status</th><th>Comment</th><th></th>
            </tr>
          </thead>
          <tbody>
            {pending.map((l) => (
              <tr key={l.id}>
                <td>{l.employeeName}</td>
                <td>{l.leaveType}</td>
                <td>{l.startDate}</td>
                <td>{l.endDate}</td>
                <td>{l.numberOfDays}</td>
                <td>{l.reason}</td>
                <td><StatusBadge status={l.status} /></td>
                <td>
                  <input
                    type="text"
                    placeholder="optional comment"
                    style={{ padding: 6, fontSize: 12, width: 140 }}
                    value={comments[l.id] || ""}
                    onChange={(e) => setComments({ ...comments, [l.id]: e.target.value })}
                  />
                </td>
                <td style={{ display: "flex", gap: 6 }}>
                  <button className="btn success" style={{ padding: "4px 10px", fontSize: 12 }}
                          disabled={busyId === l.id} onClick={() => act(l.id, "approve")}>
                    Approve
                  </button>
                  <button className="btn danger" style={{ padding: "4px 10px", fontSize: 12 }}
                          disabled={busyId === l.id} onClick={() => act(l.id, "reject")}>
                    Reject
                  </button>
                </td>
              </tr>
            ))}
            {pending.length === 0 && (
              <tr><td colSpan={9} style={{ color: "#6b7280" }}>No pending requests.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
