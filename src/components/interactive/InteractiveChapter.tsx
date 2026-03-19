import { useState, useEffect, useCallback } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { StepProgress } from "./StepProgress";
import { ChevronRight } from "lucide-react";
import "./InteractiveChapter.css";

export interface ChapterStep {
  id: string;
  type: "read" | "exercise" | "takeaway";
  content: ReactNode;
  /** Returns true if step is complete and user can proceed */
  isComplete?: () => boolean;
}

interface InteractiveChapterProps {
  chapterId: string;
  title: string;
  steps: ChapterStep[];
  onComplete: () => void;
}

const STORAGE_KEY_PREFIX = "chapter_progress_";

interface SavedProgress {
  currentStep: number;
  responses: Record<string, string>;
}

export function InteractiveChapter({
  chapterId,
  title,
  steps,
  onComplete,
}: InteractiveChapterProps) {
  const [currentStep, setCurrentStep] = useState(0);

  // Load saved progress from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PREFIX + chapterId);
      if (saved) {
        const progress: SavedProgress = JSON.parse(saved);
        if (progress.currentStep < steps.length) {
          setCurrentStep(progress.currentStep);
        }
      }
    } catch {
      // Ignore localStorage errors (private browsing, etc.)
    }
  }, [chapterId, steps.length]);

  // Save progress on step change
  useEffect(() => {
    try {
      const progress: SavedProgress = {
        currentStep,
        responses: {},
      };
      localStorage.setItem(STORAGE_KEY_PREFIX + chapterId, JSON.stringify(progress));
    } catch {
      // Ignore localStorage errors
    }
  }, [chapterId, currentStep]);

  const step = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;

  // Check if current step allows proceeding
  const canProceed = step.isComplete ? step.isComplete() : true;

  const handleNext = useCallback(() => {
    if (!canProceed) return;

    if (isLastStep) {
      // Mark chapter as complete
      try {
        localStorage.setItem(
          STORAGE_KEY_PREFIX + chapterId + "_completed",
          new Date().toISOString()
        );
      } catch {
        // Ignore
      }
      onComplete();
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  }, [canProceed, isLastStep, chapterId, onComplete]);

  return (
    <div className="interactive-chapter">
      <Link to="/" className="interactive-chapter-logo">
        <span className="interactive-chapter-logo-dot"></span>
        <span className="interactive-chapter-logo-text">MEMENTO</span>
      </Link>

      <div className="interactive-chapter-header">
        <StepProgress
          totalSteps={steps.length}
          currentStep={currentStep}
        />
        <h1 className="interactive-chapter-title">{title}</h1>
      </div>

      <div className="interactive-chapter-content">
        {step.content}
      </div>

      <div className="interactive-chapter-footer">
        <button
          className={`interactive-chapter-btn ${canProceed ? "" : "disabled"}`}
          onClick={handleNext}
          disabled={!canProceed}
          aria-disabled={!canProceed}
        >
          {isLastStep ? "Complete Chapter" : "Continue"}
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

const RESPONSES_KEY_PREFIX = "chapter_responses_";

/**
 * Hook to track and persist responses within a chapter.
 * Responses are saved to localStorage so users don't lose input on refresh.
 */
export function useChapterResponses(chapterId: string) {
  const [responses, setResponses] = useState<Record<string, string>>(() => {
    // Load saved responses on mount
    try {
      const saved = localStorage.getItem(RESPONSES_KEY_PREFIX + chapterId);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Persist responses whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(
        RESPONSES_KEY_PREFIX + chapterId,
        JSON.stringify(responses)
      );
    } catch {
      // Ignore localStorage errors (private browsing, etc.)
    }
  }, [chapterId, responses]);

  const setResponse = useCallback((key: string, value: string) => {
    setResponses((prev) => ({ ...prev, [key]: value }));
  }, []);

  const getResponse = useCallback(
    (key: string) => responses[key] ?? "",
    [responses]
  );

  return { responses, setResponse, getResponse };
}
