import "./StepProgress.css";

interface StepProgressProps {
  totalSteps: number;
  currentStep: number;
  labels?: string[];
}

export function StepProgress({ totalSteps, currentStep, labels }: StepProgressProps) {
  return (
    <div className="step-progress">
      <div className="step-progress-dots">
        {Array.from({ length: totalSteps }).map((_, idx) => (
          <div
            key={idx}
            className={`step-progress-dot ${idx < currentStep ? "completed" : ""} ${idx === currentStep ? "active" : ""}`}
            title={labels?.[idx]}
          />
        ))}
      </div>
      <span className="step-progress-text">
        Step {currentStep + 1} of {totalSteps}
      </span>
    </div>
  );
}
