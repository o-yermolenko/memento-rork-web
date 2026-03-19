import { useState } from "react";
import "./CheckIn.css";

interface CheckInProps {
  onComplete: (mood: number) => void;
}

const MOOD_OPTIONS = [
  { value: 1, emoji: "😔", label: "Struggling" },
  { value: 2, emoji: "😕", label: "Low" },
  { value: 3, emoji: "😐", label: "Okay" },
  { value: 4, emoji: "🙂", label: "Good" },
  { value: 5, emoji: "😊", label: "Great" },
];

export function CheckIn({ onComplete }: CheckInProps) {
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = (value: number) => {
    setSelected(value);
  };

  const handleContinue = () => {
    if (selected !== null) {
      onComplete(selected);
    }
  };

  return (
    <div className="checkin">
      <div className="checkin-card">
        <h1 className="checkin-title">How are you feeling right now?</h1>
        <p className="checkin-subtitle">
          There's no right answer. Just notice where you're at.
        </p>

        <div className="checkin-options">
          {MOOD_OPTIONS.map((option) => (
            <button
              key={option.value}
              className={`checkin-option ${selected === option.value ? "selected" : ""}`}
              onClick={() => handleSelect(option.value)}
              type="button"
            >
              <span className="checkin-emoji">{option.emoji}</span>
              <span className="checkin-label">{option.label}</span>
            </button>
          ))}
        </div>

        <button
          className="checkin-button"
          onClick={handleContinue}
          disabled={selected === null}
          aria-disabled={selected === null}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
