import React, { useState } from "react";
import {
  MapPin,
  ArrowRight,
  Sparkles,
  Plane,
  Hotel,
  CalendarDays,
  FileDown,
  BriefcaseBusiness,
} from "lucide-react";
import { QuickDestinations, Arrows, places } from "./QuickDestinations";
const slides = [places[5], places[0], places[1], places[2]];
const steps = [
  [
    Plane,
    "Flight routes",
    "Include airport codes like DEL to BOM to check available flight records.",
  ],
  [
    Hotel,
    "Places to stay",
    "Get hotel suggestions based on your destination and budget.",
  ],
  [
    CalendarDays,
    "Daily itinerary",
    "Turn your dates and interests into a day-by-day plan.",
  ],
  [
    FileDown,
    "Saved plans",
    "Revisit past trips or download your itinerary as a Markdown file.",
  ],
];
export function LandingPage({ onOpenAuth, query, setQuery, currency }) {
  const [index, change] = useState(0);
  const slide = slides[index];
  function start(prompt = query) {
    setQuery(prompt);
    onOpenAuth();
  }
  return (
    <main className="landing-wrapper">
      <section className="landing-hero">
        <img
          className="panorama"
          src={slide.photo}
          alt=""
          fetchPriority="high"
        />
        <div className="intro">
          <div className="eyebrow">
            <Sparkles size={17} />
            AI travel planner
          </div>
          <h1 className="landing-title">
            Where to <em>next?</em>
          </h1>
          <p>
            Tell us your dates, budget and travel style. Get a day-by-day
            itinerary built around you.
          </p>
          <form
            className="prompt"
            onSubmit={(e) => {
              e.preventDefault();
              start();
            }}
          >
            <MapPin size={22} />
            <input
              value={query}
              aria-label="Describe your trip"
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                currency === "INR"
                  ? "5 days in Bali under ₹80,000"
                  : "5 days in Bali, costs in " + currency
              }
              maxLength={2000}
            />
            <button className="primary btn-hero-primary">
              Plan my trip <ArrowRight size={18} />
            </button>
          </form>
        </div>
        <div className="scene">
          <button className="location" onClick={() => start(slide.prompt)}>
            <MapPin size={16} />
            {slide.city}, {slide.country}
          </button>
          <Arrows
            label="scene"
            move={(d) => change((index + d + slides.length) % slides.length)}
          />
        </div>
      </section>
      <div className="wrap">
        <QuickDestinations onSelect={start} />
        <section className="block" id="how-it-works">
          <h2>How it works</h2>
          <div className="feature-grid">
            {steps.map(([Icon, title, copy]) => (
              <article key={title}>
                <Icon />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="business">
          <div>
            <div className="eyebrow">
              <BriefcaseBusiness size={17} />
              For teams
            </div>
            <h2>Manage business travel</h2>
            <p>
              Review requests, check policy limits and test new rules against
              past expenses.
            </p>
          </div>
          <button onClick={() => onOpenAuth(true)}>
            Open travel operations <ArrowRight size={18} />
          </button>
        </section>
        <footer>
          <span>AuraTrip AI</span>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </main>
  );
}
