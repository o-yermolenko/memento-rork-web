import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DailySession } from "../components/DailySession";
import { MementoLogo } from "../components/MementoLogo";
import { useAuth } from "../hooks/useAuth";
import { useUserProfile } from "../hooks/useUserProfile";
import { getSessionContent, getSessionDuration } from "../constants/dailySessions";
import type { SchemaType } from "../constants/schemaResults";
import { Loader2, Clock, ChevronRight } from "lucide-react";
import "./Session.css";

export function Session() {
  const navigate = useNavigate();
  const { isAuthenticated, loading: authLoading } = useAuth();
  const {
    profile,
    loading: profileLoading,
    completeSession,
    sessionsCompleted,
    currentStreak,
    schemaType,
  } = useUserProfile();

  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [saveError, setSaveError] = useState(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate("/auth/login", { replace: true });
    }
  }, [authLoading, isAuthenticated, navigate]);

  // Redirect to onboarding if hasn't completed it
  useEffect(() => {
    if (profile && sessionsCompleted === 0) {
      navigate("/onboarding", { replace: true });
    }
  }, [profile, sessionsCompleted, navigate]);

  const handleSessionComplete = async (_mood: number) => {
    setSaveError(false);
    const result = await completeSession();
    if (result?.error) {
      setSaveError(true);
    }
    // Note: mood could be persisted here for analytics if needed
  };

  // Loading state
  if (authLoading || profileLoading) {
    return (
      <div className="session-loading">
        <Loader2 size={40} className="session-spinner" />
        <p>Loading today's session...</p>
      </div>
    );
  }

  if (!profile) {
    return null;
  }

  // Get next session (current sessions + 1)
  const nextSessionNumber = sessionsCompleted + 1;
  const sessionContent = getSessionContent(
    nextSessionNumber,
    schemaType as SchemaType | undefined
  );

  if (!sessionContent) {
    // Shouldn't happen, but handle gracefully
    navigate("/");
    return null;
  }

  const totalDuration = getSessionDuration(sessionContent);
  const currentExercise = sessionContent.exercises[exerciseIndex];
  const isLastExercise = exerciseIndex === sessionContent.exercises.length - 1;

  const handleNextExercise = () => {
    if (isLastExercise) {
      // DailySession will handle completion
      return;
    }
    setExerciseIndex((prev) => prev + 1);
  };

  // Session content to render inside DailySession
  const SessionContent = (
    <div className="session-content">
      <div className="session-header-info">
        <h1 className="session-title">{sessionContent.title}</h1>
        <p className="session-theme">{sessionContent.theme}</p>
        <div className="session-meta">
          <Clock size={14} />
          <span>{totalDuration}</span>
        </div>
      </div>

      <div className="session-affirmation">
        <span className="session-affirmation-label">Today's Affirmation</span>
        <p className="session-affirmation-text">
          "{sessionContent.affirmation}"
        </p>
      </div>

      <div className="session-exercises">
        <div className="session-progress-dots">
          {sessionContent.exercises.map((_, idx) => (
            <div
              key={idx}
              className={`session-progress-dot ${idx === exerciseIndex ? "active" : ""} ${idx < exerciseIndex ? "completed" : ""}`}
            />
          ))}
        </div>

        <div className="session-exercise-card">
          <span className="session-exercise-duration">{currentExercise.duration}</span>
          <h2 className="session-exercise-title">{currentExercise.title}</h2>
          <p className="session-exercise-instruction">{currentExercise.instruction}</p>

          {!isLastExercise && (
            <button className="session-next-btn" onClick={handleNextExercise}>
              Next Exercise
              <ChevronRight size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="session-wrapper">
      <MementoLogo className="session-logo" />
      {saveError && (
        <div className="session-error-banner">
          Unable to save your progress. Please check your connection and try again.
        </div>
      )}
      <DailySession
        sessionNumber={nextSessionNumber}
        currentStreak={currentStreak}
        onComplete={handleSessionComplete}
      >
        {SessionContent}
      </DailySession>
    </div>
  );
}
