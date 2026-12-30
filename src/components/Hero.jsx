import React from "react";
export function Hero() {
  return (
    <div className="planner-title">
      <h1 className="hero-title">Plan your next trip</h1>
      <a className="mobile-history" href="#saved-trips">
        My trips ↓
      </a>
      <p>Include dates, a budget and what you love to do.</p>
    </div>
  );
}
