import React, { useEffect, useState } from "react";
import api from "../../services/api";
import "../shared.css";

const LEAVE_TYPES = ["CASUAL", "SICK", "EARNED", "MATERNITY", "PATERNITY", "UNPAID"];

export default function ApplyLeave() {
  const [form, setForm] = useState({ leaveType: "CASUAL", startDate: "", endDate: "", reason: "" });
  const [balances, setBalances] = useState([]);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadBalances = async () => {
    try {
      const { data } = await api.get("/employee/leaves/balance");
      setBalances(data);
    } catch (err) {
      // balances are supplementary; ignore failure
    }
  };

  useEffect(() => {
    loadBalances();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage(null);
    setLoading(true);
    try {
      await api.post("/employee/leaves/apply", form);
      setMessage("Leave request submitted successfully.");
      setForm({ leaveType: "CASUAL", startDate: "", endDate: "", reason: "" });
      loadBalances();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit leave request.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h1>Apply for Leave</h1>

      <div className="card">
        <h2 style={{ fontSize: 16 }}>Your Leave Balances</h2>
        {balances.length === 0 ? (
          <p style={{ color: "#6b7280", fontSize: 14 }}>No balances found yet.</p>
        ) : (
          <table>
            <thead>
              <tr><th>Leave Type</th><th>Allotted</th><th>Used</th><th>Remaining</th></tr>
            </thead>
            <tbody>
              {balances.map((b) => (
                <tr key={b.leaveType}>
                  <td>{b.leaveType}</td>
                  <td>{b.totalAllotted}</td>
                  <td>{b.used}</td>
                  <td>{b.remaining}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <form className="card" onSubmit={handleSubmit} style={{ maxWidth: 480 }}>
        <div className="form-row">
          <label>Leave Type</label>
          <select name="leaveType" value={form.leaveType} onChange={handleChange}>
            {LEAVE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="form-row">
          <label>Start Date</label>
          <input type="date" name="startDate" value={form.startDate} onChange={handleChange} required />
        </div>
        <div className="form-row">
          <label>End Date</label>
          <input type="date" name="endDate" value={form.endDate} onChange={handleChange} required />
        </div>
        <div className="form-row">
          <label>Reason</label>
          <textarea name="reason" rows={3} value={form.reason} onChange={handleChange} />
        </div>

        {error && <div className="error-text">{error}</div>}
        {message && <div className="success-text">{message}</div>}

        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Request"}
        </button>
      </form>
    </div>
  );
}
