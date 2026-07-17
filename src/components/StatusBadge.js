import React from "react";

const STYLES = {
  PENDING: { bg: "#fef3c7", color: "#b45309" },
  APPROVED: { bg: "#d1fae5", color: "#047857" },
  REJECTED: { bg: "#ffe4e6", color: "#be123c" },
  CANCELLED: { bg: "#e2e8f0", color: "#475569" },
};

export default function StatusBadge({ status }) {
  const s = STYLES[status] || STYLES.CANCELLED;
  return (
    <span
      style={{
        background: s.bg,
        color: s.color,
        padding: "3px 12px",
        borderRadius: 999,
        fontSize: 11.5,
        fontWeight: 800,
        letterSpacing: "0.03em",
        textTransform: "uppercase",
        display: "inline-block",
      }}
    >
      {status}
    </span>
  );
}
