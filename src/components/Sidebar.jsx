import React from "react";

export function Sidebar({ userId, setUserId, history }) {
  const techStack = [
    "🔗 LangGraph JS",
    "🧠 Groq · LLaMA 3.3 70B",
    "🍃 MongoDB / Express",
    "⚛️ React.js (Vite)",
    "🔍 Tavily Search",
    "✈️ AviationStack"
  ];

  const agentPipeline = [
    "① Flight Agent",
    "② Hotel Agent",
    "③ Itinerary Agent",
    "④ Final Agent"
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-title">
        <span>🌍 AI Travel Planner</span>
      </div>

      <hr style={{ borderColor: "#141f30" }} />

      <div>
        <div className="sidebar-section-title">👤 User Session ID</div>
        <input
          type="text"
          className="sidebar-input"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          placeholder="e.g. Anup_user"
        />
      </div>

      <div>
        <div className="sidebar-section-title">Powered by (MERN Stack)</div>
        {techStack.map((tech, idx) => (
          <div key={idx} className="sidebar-chip">{tech}</div>
        ))}
      </div>

      <div>
        <div className="sidebar-section-title">Agent Pipeline</div>
        {agentPipeline.map((step, idx) => (
          <div key={idx} className="sidebar-chip">{step}</div>
        ))}
      </div>

      {history && history.length > 0 && (
        <div>
          <div className="sidebar-section-title">📜 Travel History</div>
          {history.slice(0, 5).map((item, idx) => (
            <div key={idx} className="sidebar-chip" style={{ fontSize: "0.78rem" }}>
              {item.userQuery.length > 25 ? item.userQuery.slice(0, 25) + "..." : item.userQuery}
            </div>
          ))}
        </div>
      )}
    </aside>
  );
}
