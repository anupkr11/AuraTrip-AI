import React, { useState } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
export const places = [
  ["Tokyo", "Japan", 5, "street food and gardens"],
  ["Paris", "France", 4, "art and neighbourhood cafés"],
  ["Rome", "Italy", 3, "ancient ruins and local markets"],
  ["Bangkok", "Thailand", 5, "temples and street food"],
  ["Dubai", "UAE", 4, "architecture and desert excursions"],
  ["Positano", "Italy", 3, "coastal walks and local seafood"],
].map(([city, country, days, theme]) => ({
  city,
  country,
  photo: "/" + (city === "Positano" ? "positano" : city) + ".webp",
  prompt: days + " days in " + city + ", " + country + " with " + theme,
  days,
}));
export function Arrows({ move, label }) {
  return (
    <div className="arrows">
      <button aria-label={"Previous " + label} onClick={() => move(-1)}>
        <ArrowLeft />
      </button>
      <button aria-label={"Next " + label} onClick={() => move(1)}>
        <ArrowRight />
      </button>
    </div>
  );
}
export function QuickDestinations({ onSelect }) {
  const [start, setStart] = useState(0);
  return (
    <section id="destinations" className="block">
      <div className="heading">
        <h2>Popular destinations</h2>
        <Arrows
          label="destinations"
          move={(d) =>
            setStart((start + d * 2 + places.length) % places.length)
          }
        />
      </div>
      <div className="dest-row" aria-live="polite">
        {[...places, ...places].slice(start, start + 4).map((p) => (
          <button
            className="dest-card"
            key={p.city}
            onClick={() => onSelect(p.prompt)}
          >
            <img alt="" src={p.photo} />
            <span className="round">
              <ArrowUpRight size={17} />
            </span>
            <span className="caption">
              <strong>{p.city}</strong>
              {p.country} · {p.days} days
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
