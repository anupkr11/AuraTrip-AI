import React from "react";

const AGENT_META = {
  flight_agent: { icon: "✈️", name: "Flight Agent" },
  hotel_agent: { icon: "🏨", name: "Hotel Agent" },
  itinerary_agent: { icon: "🗓️", name: "Itinerary Agent" },
  final_agent: { icon: "🧠", name: "Final Agent" },
};

export function AgentProgress({ agentStates, activeAgent }) {
  const agents = ["flight_agent", "hotel_agent", "itinerary_agent", "final_agent"];

  return (
    <div>
      <div className="sec-head">
        <span>🤖 Agent Pipeline — Live Progress</span>
      </div>

      {agents.map((key) => {
        const meta = AGENT_META[key];
        const content = agentStates[key];
        const isRunning = activeAgent === key;
        const isComplete = Boolean(content);
        const isPending = !isComplete && !isRunning;

        let badgeClass = "badge-pending";
        let statusText = "Pending";
        if (isComplete) {
          badgeClass = "badge-complete";
          statusText = "Completed";
        } else if (isRunning) {
          badgeClass = "badge-running";
          statusText = "Running...";
        }

        return (
          <div key={key} className="agent-status-card">
            <div className="agent-status-header">
              <div>
                <span style={{ marginRight: "0.5rem" }}>{meta.icon}</span>
                <span>{meta.name}</span>
              </div>
              <span className={`badge-status ${badgeClass}`}>{statusText}</span>
            </div>
            {(isComplete || isRunning) && (
              <div className="agent-status-content">
                {content || (isRunning ? "Executing agent node and processing API response..." : "No data.")}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
