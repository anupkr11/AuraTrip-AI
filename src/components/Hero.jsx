import React from "react";

export function Hero() {
  return (
    <div className="hero-wrapper">
      <img
        className="hero-bg"
        src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1400&q=80"
        alt="airplane above clouds"
      />
      <div className="hero-content">
        <div className="hero-badge">✦ Multi-Agent MERN AI System</div>
        <h1 className="hero-title">✈️ AI Travel Booking System</h1>
        <p className="hero-sub">
          Four specialized agents work together — searching flights, hotels, building an itinerary, and delivering your perfect trip plan.
        </p>
      </div>
    </div>
  );
}
