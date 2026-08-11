import React from "react";

const QUICK_PROMPTS = [
  "7-day Japan under ₹2L",
  "Paris trip for 5 days",
  "Dubai weekend trip",
  "Bali backpacking 10 days"
];

export function TripForm({ query, setQuery, onGenerate, loading }) {
  return (
    <div className="input-card">
      <div className="input-label">🗺️ Describe your trip</div>
      
      <div className="quick-pills">
        {QUICK_PROMPTS.map((prompt, idx) => (
          <button
            key={idx}
            type="button"
            className="quick-pill-btn"
            onClick={() => setQuery(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>

      <textarea
        className="query-textarea"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="e.g. Plan a complete 7-day Japan trip including flights, hotels and sightseeing under ₹2 lakhs"
        rows={3}
      />

      <button
        className="btn-generate"
        onClick={onGenerate}
        disabled={loading || !query.trim()}
      >
        {loading ? "⏳ Multi-Agent Execution in Progress..." : "🚀 Generate My Travel Plan"}
      </button>
    </div>
  );
}
