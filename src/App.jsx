import React, { useState, useEffect } from "react";
import { API_BASE_URL } from "./config";
import { Navbar } from "./components/Navbar";
import { AuthModal } from "./components/AuthModal";
import { LandingPage } from "./components/LandingPage";
import { Sidebar } from "./components/Sidebar";
import { Hero } from "./components/Hero";
import { QuickDestinations } from "./components/QuickDestinations";
import { TripForm } from "./components/TripForm";
import { AgentProgress } from "./components/AgentProgress";
import { MetricsDashboard } from "./components/MetricsDashboard";
import { FinalPlanCard } from "./components/FinalPlanCard";

import Operations from "./ops/Operations";

export default function App() {
  const [ops, setOps] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [userId, setUserId] = useState("");
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [planError, setPlanError] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeAgent, setActiveAgent] = useState(null);
  const [history, setHistory] = useState([]);
  const [agentStates, setAgentStates] = useState({
    flight_agent: "",
    hotel_agent: "",
    itinerary_agent: "",
    final_agent: "",
  });
  const [finalResponse, setFinalResponse] = useState("");
  const [llmCalls, setLlmCalls] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Check saved login token on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("travel_user");
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        if (parsed && parsed.username) {
          setCurrentUser(parsed);
          setUserId(parsed.username);
        }
      } catch (e) {
        console.warn("Failed to parse saved user.");
      }
    }
  }, []);

  // Sync userId with currentUser if logged in
  useEffect(() => {
    if (currentUser && currentUser.username) {
      setUserId(currentUser.username);
    }
  }, [currentUser]);

  // Fetch travel history whenever userId changes
  useEffect(() => {
    if (userId) {
      fetchHistory();
    }
  }, [userId]);

  const fetchHistory = async () => {
    const token = localStorage.getItem("travel_user_token");
    if (!userId || !token) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/history`, { headers: { Authorization: `Bearer ${token}` } });
      if (token !== localStorage.getItem("travel_user_token")) return;
      if (res.status === 401) { handleLogout(); return; }
      const data = await res.json();
      if (data.success && token === localStorage.getItem("travel_user_token")) {
        setHistory(data.history || []);
      }
    } catch (err) {
      console.warn("History fetch skipped:", err.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("travel_user_token");
    localStorage.removeItem("travel_user");
    setPlanError("");
    setLoading(false);
    setIsFinished(false);
    setActiveAgent(null);
    setQuery("");
    setOps(false);
    setCurrentUser(null);
    setUserId("");
    setHistory([]);
    setFinalResponse("");
    setAgentStates({
      flight_agent: "",
      hotel_agent: "",
      itinerary_agent: "",
      final_agent: "",
    });
  };

  const handleGenerate = async () => {
    if (!query.trim() || !userId) return;

    setPlanError("");
    const token = localStorage.getItem("travel_user_token");
    const active = () => token === localStorage.getItem("travel_user_token");
    setLoading(true);
    setIsFinished(false);
    setFinalResponse("");
    setLlmCalls(0);
    setAgentStates({
      flight_agent: "",
      hotel_agent: "",
      itinerary_agent: "",
      final_agent: "",
    });

    try {
      const headers = { "Content-Type": "application/json" };
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const response = await fetch(`${API_BASE_URL}/api/plan-trip/stream`, {
        method: "POST",
        headers,
        body: JSON.stringify({ userQuery: query }),
      });

      if (!active()) return;
      if (response.status === 401) { handleLogout(); return; }
      if (!response.ok) throw new Error("Trip request failed");
      if (!response.body) {
        throw new Error("ReadableStream not supported.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (!active()) { await reader.cancel(); return; }
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n\n");
        buffer = lines.pop();

        for (const block of lines) {
          const eventMatch = block.match(/^event:\s*(.+)$/m);
          const dataMatch = block.match(/^data:\s*(.+)$/m);

          if (eventMatch && dataMatch) {
            const eventType = eventMatch[1].trim();
            const payload = JSON.parse(dataMatch[1].trim());

            if (eventType === "error") { setPlanError("Trip generation failed. Try again."); return; }
            if (eventType === "update") {
              const { agentName, state } = payload;
              setActiveAgent(agentName);
              setLlmCalls(state.llmCalls || 0);

              if (agentName === "flight_agent") {
                setAgentStates((prev) => ({ ...prev, flight_agent: state.flightResults }));
              } else if (agentName === "hotel_agent") {
                setAgentStates((prev) => ({ ...prev, hotel_agent: state.hotelResults }));
              } else if (agentName === "itinerary_agent") {
                setAgentStates((prev) => ({ ...prev, itinerary_agent: state.itinerary }));
              } else if (agentName === "final_agent") {
                setAgentStates((prev) => ({ ...prev, final_agent: state.finalResponse }));
                setFinalResponse(state.finalResponse);
              }
            } else if (eventType === "complete") {
              const { finalState } = payload;
              setFinalResponse(finalState.finalResponse);
              setLlmCalls(finalState.llmCalls);
              setIsFinished(true);
              setActiveAgent(null);
            }
          }
        }
      }
    } catch (error) {
      if (!active()) return;
      console.warn("Streaming fallback to standard API:", error.message);
      try {
        const headers = { "Content-Type": "application/json" };
        if (token) headers["Authorization"] = `Bearer ${token}`;

        const res = await fetch(`${API_BASE_URL}/api/plan-trip`, {
          method: "POST",
          headers,
          body: JSON.stringify({ userQuery: query }),
        });
        const data = await res.json();
        if (!active()) return;
        if (res.status === 401) { handleLogout(); return; }
        if (!data.success) throw new Error("Planner unavailable");
        if (data.success) {
          const st = data.data;
          setAgentStates({
            flight_agent: st.flightResults,
            hotel_agent: st.hotelResults,
            itinerary_agent: st.itinerary,
            final_agent: st.finalResponse,
          });
          setFinalResponse(st.finalResponse);
          setLlmCalls(st.llmCalls);
          setIsFinished(true);
        }
      } catch (fallbackErr) {
        if (active()) setPlanError("Trip generation failed. Try again.");
        console.error("Error generating travel plan:", fallbackErr);
      }
    } finally {
      if (active()) {
        setLoading(false);
        setActiveAgent(null);
        fetchHistory();
      }
    }
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "var(--bg-primary)" }}>
      <Navbar
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        ops={ops} onToggle={() => setOps(!ops)}
        onLogout={handleLogout}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          setUserId(user.username);
        }}
      />

      {!currentUser ? (
        <LandingPage onOpenAuth={() => setIsAuthOpen(true)} />
      ) : ops ? <Operations user={currentUser} /> : (
        <div className="app-container">
          <Sidebar userId={userId} history={history} />
          <main className="main-content">
            <Hero />
            <QuickDestinations onSelect={(dest) => setQuery(`Trip to ${dest}`)} />
            <TripForm
              query={query}
              setQuery={setQuery}
              onGenerate={handleGenerate}
              loading={loading}
            />
            {planError && <p role="alert">{planError}</p>}
            {(loading || isFinished || agentStates.flight_agent) && (
              <>
                <AgentProgress agentStates={agentStates} activeAgent={activeAgent} />
                <MetricsDashboard llmCalls={llmCalls} isFinished={isFinished} />
                <FinalPlanCard
                  finalResponse={finalResponse}
                  query={query}
                  userId={userId}
                  llmCalls={llmCalls}
                  agentStates={agentStates}
                />
              </>
            )}
          </main>
        </div>
      )}
    </div>
  );
}
