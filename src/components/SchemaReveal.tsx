import { useState } from "react";
import type { SchemaType } from "../constants/schemaResults";
import {
  SCHEMA_RESULTS,
  getDay1Affirmation,
  getGroundingExercise,
} from "../constants/schemaResults";
import { Sparkles, Heart, ArrowRight } from "lucide-react";
import "./SchemaReveal.css";

interface SchemaRevealProps {
  schemaType: SchemaType;
  onComplete: () => void;
}

type RevealStep = "intro" | "reveal" | "affirmation" | "exercise";

export function SchemaReveal({ schemaType, onComplete }: SchemaRevealProps) {
  const [step, setStep] = useState<RevealStep>("intro");
  const schema = SCHEMA_RESULTS[schemaType];
  const affirmation = getDay1Affirmation(schemaType);
  const exercise = getGroundingExercise(schemaType);

  const handleNext = () => {
    switch (step) {
      case "intro":
        setStep("reveal");
        break;
      case "reveal":
        setStep("affirmation");
        break;
      case "affirmation":
        setStep("exercise");
        break;
      case "exercise":
        onComplete();
        break;
    }
  };

  if (step === "intro") {
    return (
      <div className="schema-reveal">
        <div className="schema-reveal-card">
          <div className="schema-icon">
            <Sparkles size={32} />
          </div>
          <h1 className="schema-title">Your Personalized Insight</h1>
          <p className="schema-subtitle">
            Based on your responses, we've identified a pattern that explains
            why your mind works the way it does.
          </p>
          <p className="schema-note">
            This isn't a label—it's a starting point for understanding yourself
            with more compassion.
          </p>
          <button className="schema-button" onClick={handleNext}>
            Show me
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  if (step === "reveal") {
    return (
      <div className="schema-reveal">
        <div className="schema-reveal-card schema-reveal-large">
          <span className="schema-badge">{schema.tagline}</span>
          <h1 className="schema-type-title">{schema.title}</h1>
          <p className="schema-description">{schema.description}</p>

          <div className="schema-details">
            <div className="schema-detail">
              <span className="schema-detail-label">What triggers this</span>
              <ul className="schema-triggers">
                {schema.triggers.map((trigger) => (
                  <li key={trigger}>{trigger}</li>
                ))}
              </ul>
            </div>
            <div className="schema-detail">
              <span className="schema-detail-label">Your healing focus</span>
              <p className="schema-focus">{schema.healingFocus}</p>
            </div>
          </div>

          <button className="schema-button" onClick={handleNext}>
            Continue
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  if (step === "affirmation") {
    return (
      <div className="schema-reveal">
        <div className="schema-reveal-card">
          <div className="schema-icon schema-icon-heart">
            <Heart size={32} />
          </div>
          <h1 className="schema-title">Your Daily Affirmation</h1>
          <p className="schema-subtitle">
            This is personalized for your pattern. Say it aloud or in your head.
          </p>
          <blockquote className="schema-affirmation">
            "{affirmation}"
          </blockquote>
          <button className="schema-button" onClick={handleNext}>
            Let's practice
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  // Exercise step
  return (
    <div className="schema-reveal">
      <div className="schema-reveal-card">
        <span className="schema-duration">{exercise.duration}</span>
        <h1 className="schema-title">{exercise.title}</h1>
        <p className="schema-instruction">{exercise.instruction}</p>
        <p className="schema-encouragement">
          Take your time. There's no rush.
        </p>
        <button className="schema-button schema-button-complete" onClick={handleNext}>
          I'm done
        </button>
      </div>
    </div>
  );
}
