import React from "react";

export function MetricsDashboard({ llmCalls, isFinished }) {
  return (
    <div className="metric-row">
      <div className="metric-box">
        <div className="metric-val">4</div>
        <div className="metric-lbl">Agents Run</div>
      </div>
      <div className="metric-box">
        <div className="metric-val">{llmCalls || 0}</div>
        <div className="metric-lbl">LLM Calls</div>
      </div>
      <div className="metric-box">
        <div className="metric-val">{isFinished ? "✅" : "⏳"}</div>
        <div className="metric-lbl">Status</div>
      </div>
    </div>
  );
}
