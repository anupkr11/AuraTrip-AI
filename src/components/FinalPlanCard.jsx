import remarkGfm from "remark-gfm";
import { Download } from "lucide-react";
import React from "react";
import ReactMarkdown from "react-markdown";

export function FinalPlanCard({
  finalResponse,
  query,
  userId,
  llmCalls,
  agentStates,
}) {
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
    <section className="result">
      <div className="heading">
        <h2>Your itinerary</h2>
        <button className="btn-download primary" onClick={handleDownload}>
          <Download />
          Download plan
        </button>
      </div>
      <p>{query}</p>
      <div className="final-card">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {finalResponse}
        </ReactMarkdown>
      </div>
      <details>
        <summary>Planning details · {llmCalls} AI calls</summary>
        {[
          ["Flight routes", agentStates.flight_agent],
          ["Hotels", agentStates.hotel_agent],
          ["Draft itinerary", agentStates.itinerary_agent],
        ].map(([title, content]) => (
          <div key={title}>
            <h3>{title}</h3>
            <div className="raw">{content}</div>
          </div>
        ))}
      </details>
    </section>
  );
}
