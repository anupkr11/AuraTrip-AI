import React from "react";
import { Bookmark, Plus, ChevronRight } from "lucide-react";
export function Sidebar({ history, openTrip, loading }) {
  return (
    <aside id="saved-trips" className="sidebar">
      <div className="heading">
        <h2>
          <Bookmark /> My trips
        </h2>
        <button
          disabled={loading}
          onClick={() => openTrip(null)}
          title="New trip"
          aria-label="New trip"
        >
          <Plus />
        </button>
      </div>
      {!history.length ? (
        <p>Your saved itineraries will appear here.</p>
      ) : (
        <div className="saved">
          {history.map((t) => (
            <button disabled={loading} onClick={() => openTrip(t)} key={t._id}>
              <span>
                {t.userQuery}
                <small>
                  {new Date(t.createdAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </small>
              </span>
              <ChevronRight />
            </button>
          ))}
        </div>
      )}
    </aside>
  );
}
