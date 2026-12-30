import { Currency } from "./Currency";
import { displayPrices } from "../money";
import { API_BASE_URL } from "../config";
import remarkGfm from "remark-gfm";
import { Download } from "lucide-react";
import React from "react";
import ReactMarkdown from "react-markdown";

export function FinalPlanCard({
  finalResponse: rawResponse,
  currency,
  onCurrency,
  original,
  query,
  userId,
  llmCalls,
  agentStates: rawStates,
}) {
  const [fx, setFx] = React.useState(null);
  const [attempt, retry] = React.useState(0);
  React.useEffect(() => {
    if (!rawResponse) return;
    const controller = new AbortController();
    setFx(null);
    fetch(API_BASE_URL + "/api/rates", {
      signal: AbortSignal.any([controller.signal, AbortSignal.timeout(15000)]),
    })
      .then((r) => r.json())
      .then((data) => {
        if (!controller.signal.aborted) setFx(data.rates?.INR ? data : false);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFx(false);
      });
    return () => controller.abort();
  }, [rawResponse, attempt]);
  if (!rawResponse) return null;
  const convert = (text) => displayPrices(text, currency, fx?.rates, original);
  const finalResponse = convert(rawResponse);
  const agentStates = Object.fromEntries(
    Object.entries(rawStates).map(([key, text]) => [key, convert(text || "")]),
  );
  const note = fx
    ? "Estimated prices in " +
      currency +
      " · ECB rates " +
      fx.date +
      ". Unmarked or unsupported prices stay in their original currency."
    : fx === false
      ? "Exchange rates unavailable. Original amounts are shown."
      : "Loading exchange rates…";

  const handleDownload = () => {
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `travel_plan_${timestamp}.md`;

    const fileContent = `# Travel Plan
**Original request:** ${query}

${note}
**Generated:** ${new Date().toLocaleString()}
**User ID:** ${userId}

---

## ✈️ Flight Information
${agentStates.flight_agent || "N/A"}

---

## 🏨 Hotel Information
${agentStates.hotel_agent || "N/A"}

---

${agentStates.itinerary_agent && !finalResponse.includes(agentStates.itinerary_agent) ? "## Draft itinerary\n" + agentStates.itinerary_agent + "\n\n---" : ""}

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
        <button
          disabled={fx === null}
          className="btn-download primary"
          onClick={handleDownload}
        >
          <Download />
          Download plan
        </button>
      </div>
      <div className="money-row">
        <Currency currency={currency} onCurrency={onCurrency} />
        <small role="status">
          {note}{" "}
          {fx === false && (
            <button onClick={() => retry((n) => n + 1)}>Retry rates</button>
          )}
        </small>
      </div>
      <p>Original request · {query}</p>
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
          ...(!finalResponse.includes(agentStates.itinerary_agent)
            ? [["Draft itinerary", agentStates.itinerary_agent]]
            : []),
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
