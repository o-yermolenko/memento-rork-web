import { useState } from "react";
import type { ReactNode } from "react";
import { CheckIn } from "./CheckIn";
import { SessionComplete } from "./SessionComplete";
import "./DailySession.css";

interface DailySessionProps {
  sessionNumber: number;
  currentStreak: number;
  children: ReactNode;
  onComplete: (mood: number) => void;
}

type SessionPhase = "checkin" | "content" | "complete";

export function DailySession({
  sessionNumber,
  currentStreak,
  children,
  onComplete,
}: DailySessionProps) {
  const [phase, setPhase] = useState<SessionPhase>("checkin");
  const [mood, setMood] = useState<number | null>(null);

  const handleCheckInComplete = (selectedMood: number) => {
    setMood(selectedMood);
    setPhase("content");
  };

  const handleContentComplete = () => {
    setPhase("complete");
    if (mood !== null) {
      onComplete(mood);
    }
  };

  if (phase === "checkin") {
    return <CheckIn onComplete={handleCheckInComplete} />;
  }

  if (phase === "complete") {
    return (
      <SessionComplete
        sessionNumber={sessionNumber}
        currentStreak={currentStreak}
      />
    );
  }

  // Content phase - render children with complete button
  return (
    <div className="daily-session">
      <div className="daily-session-header">
        <span className="daily-session-day">Day {sessionNumber}</span>
        {mood && (
          <span className="daily-session-mood">
            Feeling: {["", "😔", "😕", "😐", "🙂", "😊"][mood]}
          </span>
        )}
      </div>
      <div className="daily-session-content">{children}</div>
      <div className="daily-session-footer">
        <button
          className="daily-session-complete-btn"
          onClick={handleContentComplete}
        >
          Complete Session
        </button>
      </div>
    </div>
  );
}
