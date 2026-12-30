import React, { useState } from "react";
import {
  ArrowUpRight,
  LogOut,
  Menu,
  X,
  Map,
  BriefcaseBusiness,
} from "lucide-react";
export function Navbar({ currentUser, ops, onToggle, onLogout, onOpenAuth }) {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="navbar-container"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="bar wrap">
        <a
          className="navbar-logo"
          href="#top"
          onClick={() => {
            setOpen(false);
            if (ops) onToggle();
          }}
        >
          <img src="/mark.svg" alt="" width="37" height="37" />
          AuraTrip AI
        </a>
        {!currentUser ? (
          <>
            <nav
              id="site-links"
              className={open ? "links open" : "links"}
              onClick={() => setOpen(false)}
            >
              <a href="#destinations">Destinations</a>
              <a href="#how-it-works">How it works</a>
              <a href="#business">For teams</a>
            </nav>
            <div className="actions">
              <button
                className="btn-signin"
                onClick={() => {
                  setOpen(false);
                  onOpenAuth();
                }}
              >
                Sign in <ArrowUpRight size={17} />
              </button>
              <button
                className="menu"
                aria-label="Navigation"
                aria-expanded={open}
                aria-controls="site-links"
                onClick={() => setOpen(!open)}
              >
                {open ? <X /> : <Menu />}
              </button>
            </div>
          </>
        ) : (
          <>
            <nav className="switch">
              <button aria-pressed={!ops} onClick={() => ops && onToggle()}>
                <Map /> Trip planner
              </button>
              <button aria-pressed={ops} onClick={() => !ops && onToggle()}>
                <BriefcaseBusiness />
                Travel operations
              </button>
            </nav>
            <div className="profile">
              <span className="user-name" title={currentUser.username}>
                {currentUser.username}
              </span>
              <button
                className="btn-logout"
                aria-label="Sign Out"
                title="Sign Out"
                onClick={onLogout}
              >
                <LogOut size={18} />
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
