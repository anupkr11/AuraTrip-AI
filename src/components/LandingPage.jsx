import React from "react";

export function LandingPage({ onOpenAuth }) {
  const features = [
    {
      icon: "✈️",
      title: "1. Flight Search Agent",
      desc: "Queries real-time flight routes, departure times, carriers, and price estimations via AviationStack integration.",
      color: "#3a7bd5"
    },
    {
      icon: "🏨",
      title: "2. Hotel Search Agent",
      desc: "Scours top accommodation stays, luxury resorts, and boutique hotels matching your budget using Tavily AI Search.",
      color: "#4ea8f0"
    },
    {
      icon: "🗓️",
      title: "3. Itinerary Planner Agent",
      desc: "Drafts comprehensive day-by-day sight-seeing activities, dining spots, and hidden local gems powered by Groq LLaMA 3.3 70B.",
      color: "#2ecc71"
    },
    {
      icon: "🧠",
      title: "4. Final Synthesis Agent",
      desc: "Synthesizes flights, hotels, and daily schedules into a beautifully formatted, downloadable travel plan.",
      color: "#f1c40f"
    }
  ];

  const highlights = [
    { title: "⚡ Sub-Second AI Speed", text: "Instant multi-agent response generation using Groq's high-speed LPU infrastructure." },
    { title: "🍃 Cloud Persistence", text: "Every plan is saved securely under your MongoDB Atlas account to access anytime." },
    { title: "📥 One-Click Export", text: "Download your complete travel itinerary as a formatted Markdown file for offline travel." },
    { title: "🔒 Personal Workspace", text: "Isolated user sessions ensuring your travel history is private and organized." }
  ];

  return (
    <div className="landing-wrapper">
      {/* Hero Header */}
      <section className="landing-hero">
        <div className="landing-hero-overlay"></div>
        <div className="landing-hero-content">
          <div className="landing-badge">✦ Autonomous Multi-Agent MERN AI System</div>
          <h1 className="landing-title">
            Plan Your Dream Trip in Seconds with <span className="gradient-text">Autonomous AI Agents</span>
          </h1>
          <p className="landing-subtitle">
            Say goodbye to endless browser tabs. Four specialized AI agents work together in real-time to find your flights, discover top hotels, build daily itineraries, and store your travel plans securely.
          </p>
          <div className="landing-hero-actions">
            <button className="btn-hero-primary" onClick={onOpenAuth}>
              🚀 Launch AI Travel Planner
            </button>
            <a href="#how-it-works" className="btn-hero-secondary">
              📖 Learn How It Works
            </a>
          </div>
        </div>
      </section>

      {/* Tech Stack Banner */}
      <div className="tech-banner">
        <span>POWERED BY MODERN TECH STACK</span>
        <div className="tech-chips-row">
          <span className="tech-pill">🧠 Groq LLaMA 3.3 70B</span>
          <span className="tech-pill">🔗 LangGraph JS</span>
          <span className="tech-pill">🍃 MongoDB Atlas</span>
          <span className="tech-pill">⚛️ React.js (Vite)</span>
          <span className="tech-pill">✈️ AviationStack</span>
          <span className="tech-pill">🔍 Tavily Web AI</span>
        </div>
      </div>

      {/* How it works section */}
      <section id="how-it-works" className="landing-section">
        <div className="section-header">
          <span className="section-tag">MULTI-AGENT PIPELINE</span>
          <h2>Four AI Agents. One Complete Trip Plan.</h2>
          <p>Unlike simple chatbots, our multi-agent graph architecture delegates tasks to domain-specific agents.</p>
        </div>

        <div className="feature-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card" style={{ borderTop: `3px solid ${f.color}` }}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="landing-section bg-surface-alt">
        <div className="section-header">
          <span className="section-tag">KEY FEATURES</span>
          <h2>Built for Seamless Travel Experience</h2>
        </div>

        <div className="highlights-grid">
          {highlights.map((h, i) => (
            <div key={i} className="highlight-box">
              <h4>{h.title}</h4>
              <p>{h.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section className="landing-cta">
        <div className="cta-content">
          <h2>Ready to Experience AI Travel Planning?</h2>
          <p>Sign in or create a free account to unlock your personal AI travel planner workspace.</p>
          <button className="btn-hero-primary" onClick={onOpenAuth}>
            👤 Sign In / Create Free Account
          </button>
        </div>
      </section>
    </div>
  );
}
