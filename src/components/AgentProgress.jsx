import React from "react";
import { Circle, CheckCircle2, LoaderCircle } from "lucide-react";
const steps = ["Flight routes", "Hotels", "Itinerary", "Trip summary"];
export function AgentProgress({ agentStates, loading }) {
  const values = Object.values(agentStates);
  return (
    <ol className="progress" aria-live="polite">
      {steps.map((name, i) => {
        const running =
          loading && !values[i] && (i < 2 || i === values.findIndex((v) => !v));
        return (
          <li key={name} className={values[i] || running ? "done" : ""}>
            {values[i] ? (
              <CheckCircle2 />
            ) : running ? (
              <LoaderCircle className="spin" />
            ) : (
              <Circle />
            )}
            {name}
          </li>
        );
      })}
    </ol>
  );
}
