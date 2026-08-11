import React from "react";
import ReactMarkdown from "react-markdown";

export function FinalPlanCard({ finalResponse, query, userId, llmCalls, agentStates }) {
  if (!finalResponse) return null;

  const handleDownload = () => {
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `travel_plan_${timestamp}.md`;
    
    const fileContent = `# Travel Plan
**Query:** ${query}
**Generated:** ${new Date().toLocaleString()}
**User ID:** ${userId}

---

## ✈️ Flight Information
${agentStates.flight_agent || "N/A"}

---

## 🏨 Hotel Information
${agentStates.hotel_agent || "N/A"}

---

## 🗓️ Itinerary
${agentStates.itinerary_agent || "N/A"}

---

## 🧠 Final Travel Plan
${finalResponse}

---
*LLM Calls: ${llmCalls}*
`;

    const blob = new Blob([fileContent], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="sec-head">
        <span>🧠 Final Travel Plan</span>
      </div>

      <div className="final-card">
        <ReactMarkdown>{finalResponse}</ReactMarkdown>
      </div>

      <div className="save-bar">
        <span>📁 Plan Ready &amp; Synchronized to Database</span>
        <button className="btn-download" onClick={handleDownload}>
          ⬇️ Download Markdown Plan
        </button>
      </div>
    </div>
  );
}
