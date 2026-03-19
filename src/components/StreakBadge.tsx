import { Flame } from "lucide-react";
import "./StreakBadge.css";

interface StreakBadgeProps {
  streak: number;
  size?: "small" | "medium" | "large";
  showLabel?: boolean;
}

export function StreakBadge({
  streak,
  size = "medium",
  showLabel = true,
}: StreakBadgeProps) {
  const isActive = streak > 0;

  return (
    <div className={`streak-badge streak-badge-${size} ${isActive ? "active" : ""}`}>
      <Flame
        size={size === "small" ? 14 : size === "large" ? 24 : 18}
        className="streak-icon"
      />
      <span className="streak-count">{streak}</span>
      {showLabel && <span className="streak-label">day streak</span>}
    </div>
  );
}
