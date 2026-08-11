import React from "react";

const DESTINATIONS = [
  { name: "🇯🇵 Tokyo", img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=300&q=70" },
  { name: "🇫🇷 Paris", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=300&q=70" },
  { name: "🇹🇭 Bangkok", img: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=300&q=70" },
  { name: "🇮🇹 Rome", img: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=300&q=70" },
  { name: "🇦🇪 Dubai", img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=300&q=70" },
];

export function QuickDestinations({ onSelect }) {
  return (
    <div className="dest-row">
      {DESTINATIONS.map((dest, idx) => (
        <div key={idx} className="dest-card" onClick={() => onSelect(dest.name)}>
          <img src={dest.img} alt={dest.name} />
          <span>{dest.name}</span>
        </div>
      ))}
    </div>
  );
}
