import React from "react";
import { Sparkles, LoaderCircle } from "lucide-react";
export function TripForm({ query, setQuery, onGenerate, loading }) {
  return (
    <section className="input-card">
      <label htmlFor="trip">Describe your trip</label>
      <textarea
        className="query-textarea"
        id="trip"
        rows={3}
        value={query}
        disabled={loading}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="DEL to BOM for 3 days, ₹25,000 for two. We love street food and architecture."
      />
      <div className="quick-pills">
        {[
          "7-day Japan under ₹2L",
          "Paris trip for 5 days",
          "Dubai weekend trip",
        ].map((q) => (
          <button
            key={q}
            disabled={loading}
            className="quick-pill-btn"
            onClick={() => setQuery(q)}
          >
            {q}
          </button>
        ))}
      </div>
      <div className="submit-row">
        <small>For flight routes, use airport codes like DEL to BOM.</small>
        <button
          className="btn-generate primary"
          disabled={loading || !query.trim()}
          onClick={onGenerate}
        >
          {loading ? (
            <>
              <LoaderCircle className="spin" />
              Planning…
            </>
          ) : (
            <>
              <Sparkles /> Generate plan
            </>
          )}
        </button>
      </div>
    </section>
  );
}
