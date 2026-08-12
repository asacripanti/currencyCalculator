import React from "react";

function StatCard({ label, value, tone }) {
  // tone is optional: "positive" | "negative" | undefined (neutral)
  return (
    <div className="statCard">
      <div className="statLabel">{label}</div>
      <div className={`statValue ${tone ?? ''}`}>{value}</div>
    </div>
  );
}

export default StatCard;