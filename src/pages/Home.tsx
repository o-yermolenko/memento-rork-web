import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useUserProfile } from "../hooks/useUserProfile";
import { StreakBadge } from "../components/StreakBadge";
import { SCHEMA_RESULTS } from "../constants/schemaResults";
import type { SchemaType } from "../constants/schemaResults";
import {
  CHAPTERS,
  isChapterCompleted,
  getNextIncompleteChapter,
  getCompletedChapterCount,
} from "../constants/chapters";
import {
  Play,
  BookOpen,
  Sparkles,
  LogIn,
  ChevronRight,
  CheckCircle,
  Lock,
} from "lucide-react";
import "./Home.css";

export function Home() {
  const navigate = useNavigate();
  const { isAuthenticated, loading: authLoading } = useAuth();
  const {
    profile,
    loading: profileLoading,
    sessionsCompleted,
    currentStreak,
    schemaType,
  } = useUserProfile();

  const loading = authLoading || profileLoading;

  // Not authenticated - show login prompt
  if (!loading && !isAuthenticated) {
    return (
      <div className="home">
        <div className="home__welcome">
          <div className="home__welcome-badge">
            <Sparkles size={14} />
            <span>Welcome to Memento</span>
          </div>
          <h1 className="home__welcome-title">
            Your Daily Practice for
            <br />
            <span className="home__welcome-highlight">Mental Clarity</span>
          </h1>
          <p className="home__welcome-subtitle">
            5-minute daily sessions to understand your patterns, calm your mind,
            and build lasting emotional resilience.
          </p>

          <button
            className="home__login-button"
            onClick={() => navigate("/auth/login")}
          >
            <LogIn size={18} />
            Sign in to continue
          </button>

          <p className="home__welcome-note">
            Use the email from your purchase to access your personalized
            program.
          </p>
        </div>
      </div>
    );
  }

  // Loading
  if (loading) {
    return (
      <div className="home home--loading">
        <div className="home__loading-spinner" />
        <p>Loading your practice...</p>
      </div>
    );
  }

  // Authenticated but no profile yet (shouldn't happen normally)
  if (!profile) {
    return (
      <div className="home">
        <p>Setting up your profile...</p>
      </div>
    );
  }

  // New user - needs onboarding
  if (sessionsCompleted === 0) {
    return (
      <div className="home">
        <div className="home__onboarding-prompt">
          <div className="home__welcome-badge">
            <Sparkles size={14} />
            <span>Let's get started</span>
          </div>
          <h1 className="home__welcome-title">
            Discover Your
            <br />
            <span className="home__welcome-highlight">Thinking Pattern</span>
          </h1>
          <p className="home__welcome-subtitle">
            Before diving into the chapters, let's uncover the mental pattern
            that's been shaping how you see yourself and the world.
          </p>

          <button
            className="home__start-button"
            onClick={() => navigate("/onboarding")}
          >
            <Play size={18} />
            <span>Discover My Pattern</span>
          </button>

          <p className="home__welcome-note">~2 minutes</p>
        </div>
      </div>
    );
  }

  // Returning user - show chapters
  const schema = schemaType ? SCHEMA_RESULTS[schemaType as SchemaType] : null;
  const nextChapter = getNextIncompleteChapter();
  const completedChapters = getCompletedChapterCount();

  return (
    <div className="home">
      {/* Header with streak */}
      <div className="home__header">
        <div className="home__greeting">
          <h1 className="home__greeting-text">Welcome back</h1>
          <p className="home__greeting-sub">Continue your journey</p>
        </div>
        <StreakBadge streak={currentStreak} />
      </div>

      {/* Chapters Section - Main Hero */}
      <div className="home__chapters">
        <div className="home__section-header">
          <h2 className="home__section-title">
            <BookOpen size={18} />
            Your Journey
          </h2>
          <span className="home__chapter-progress">
            {completedChapters}/{CHAPTERS.length} completed
          </span>
        </div>

        {/* Next Chapter CTA - if there's one to continue */}
        {nextChapter && (
          <div
            className="home__chapter-hero"
            onClick={() => navigate(nextChapter.route)}
          >
            <div className="home__chapter-hero-badge">
              Chapter {nextChapter.number}
            </div>
            <h2 className="home__chapter-hero-title">{nextChapter.title}</h2>
            <p className="home__chapter-hero-subtitle">{nextChapter.subtitle}</p>
            <p className="home__chapter-hero-desc">{nextChapter.description}</p>
            <div className="home__chapter-hero-footer">
              <span className="home__chapter-duration">{nextChapter.duration}</span>
              <button className="home__chapter-start-btn">
                <Play size={16} />
                {completedChapters === 0 ? "Start Chapter" : "Continue"}
              </button>
            </div>
          </div>
        )}

        {/* Chapter List */}
        <div className="home__chapter-list">
          {CHAPTERS.map((chapter) => {
            const completed = isChapterCompleted(chapter);
            const isCurrent = nextChapter?.id === chapter.id;
            const isLocked = !completed && !isCurrent;

            return (
              <div
                key={chapter.id}
                className={`home__chapter-card ${completed ? "completed" : ""} ${isCurrent ? "current" : ""} ${isLocked ? "locked" : ""}`}
                onClick={() => !isLocked && navigate(chapter.route)}
              >
                <div className="home__chapter-number">
                  {completed ? (
                    <CheckCircle size={20} className="home__chapter-check" />
                  ) : isLocked ? (
                    <Lock size={16} className="home__chapter-lock" />
                  ) : (
                    chapter.number
                  )}
                </div>
                <div className="home__chapter-info">
                  <h3 className="home__chapter-title">{chapter.title}</h3>
                  <p className="home__chapter-subtitle">{chapter.subtitle}</p>
                </div>
                <ChevronRight size={18} className="home__chapter-arrow" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Your Schema Card (only after onboarding) */}
      {schema && (
        <div className="home__schema-card">
          <span className="home__schema-label">Your Pattern</span>
          <h3 className="home__schema-title">{schema.title}</h3>
          <p className="home__schema-tagline">{schema.tagline}</p>
        </div>
      )}

      {/* Progress Stats */}
      <div className="home__stats">
        <div className="home__stat">
          <span className="home__stat-value">{completedChapters}/{CHAPTERS.length}</span>
          <span className="home__stat-label">Chapters</span>
        </div>
        <div className="home__stat">
          <span className="home__stat-value">{currentStreak}</span>
          <span className="home__stat-label">Day Streak</span>
        </div>
      </div>
    </div>
  );
}
