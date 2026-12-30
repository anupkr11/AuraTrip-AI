import React from "react";

export function Navbar({ currentUser, ops, onToggle, onOpenAuth, onLogout }) {
  return (
    <header className="navbar-container">
      <div className="navbar-left">
        <div className="navbar-logo">
          <span className="logo-icon">✈️</span>
          <span className="logo-text">AuraTrip AI</span>
          <span className="stack-badge">MERN Stack</span>
        </div>
      </div>

      {currentUser && <button className="ops-switch" onClick={onToggle}>{ops ? "Trip planner" : "Travel operations"}</button>}
      <div className="navbar-right">
        <div className="db-status-pill">
          <span className="status-dot"></span>
          MongoDB Atlas (`chats`)
        </div>

        {currentUser ? (
          <div className="user-profile-badge">
            <div className="avatar">{currentUser.username ? currentUser.username[0].toUpperCase() : "A"}</div>
            <div className="user-info">
              <span className="user-name">{currentUser.username || "Anup_user"}</span>
              <span className="user-email">{currentUser.email || "MongoDB Authenticated"}</span>
            </div>
            <button className="btn-logout" onClick={onLogout} title="Sign Out">
              Sign Out
            </button>
          </div>
        ) : (
          <button className="btn-signin" onClick={onOpenAuth}>
            👤 Sign In / Register
          </button>
        )}
      </div>
    </header>
  );
}
