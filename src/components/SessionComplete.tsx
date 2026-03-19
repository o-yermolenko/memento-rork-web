import { useNavigate } from "react-router-dom";
import { Check, Flame, Home } from "lucide-react";
import "./SessionComplete.css";

interface SessionCompleteProps {
  sessionNumber: number;
  currentStreak: number;
  onClose?: () => void;
}

export function SessionComplete({
  sessionNumber,
  currentStreak,
  onClose,
}: SessionCompleteProps) {
  const navigate = useNavigate();

  const handleGoHome = () => {
    if (onClose) {
      onClose();
    } else {
      navigate("/");
    }
  };

  const getMessage = () => {
    if (sessionNumber === 1) {
      return "You've completed your first session. This is the beginning of something powerful.";
    }
    if (currentStreak >= 7) {
      return `${currentStreak} days in a row. You're building something real here.`;
    }
    if (currentStreak >= 3) {
      return "You're showing up for yourself. That takes courage.";
    }
    return "Another day of choosing yourself. Well done.";
  };

  return (
    <div className="session-complete">
      <div className="session-complete-card">
        <div className="session-complete-icon">
          <Check size={40} strokeWidth={3} />
        </div>

        <h1 className="session-complete-title">Session Complete</h1>
        <p className="session-complete-message">{getMessage()}</p>

        <div className="session-complete-stats">
          <div className="session-stat">
            <span className="session-stat-value">{sessionNumber}</span>
            <span className="session-stat-label">
              {sessionNumber === 1 ? "Session" : "Sessions"}
            </span>
          </div>
          <div className="session-stat session-stat-streak">
            <div className="session-stat-value">
              <Flame size={20} />
              {currentStreak}
            </div>
            <span className="session-stat-label">Day Streak</span>
          </div>
        </div>

        <button className="session-complete-button" onClick={handleGoHome}>
          <Home size={18} />
          Back to Home
        </button>
      </div>
    </div>
  );
}
