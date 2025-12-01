import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { CURRICULUM } from '../constants/curriculum';
import { useLocalProgress } from '../hooks/useLocalStorage';
import './Home.css';

export function Home() {
  const navigate = useNavigate();
  const { getOverallProgress, getChapterProgress, getNextIncompleteSection } = useLocalProgress();
  const progress = getOverallProgress();
  const nextSection = getNextIncompleteSection();
  const [activeCarouselIndex, setActiveCarouselIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  let nextChapter = CURRICULUM[0];
  let chapterNumber = 1;
  let sectionTitle = '';
  let sectionDescription = '';
  
  if (nextSection) {
    const chapter = CURRICULUM.find(c => c.id === nextSection.chapterId);
    if (chapter) {
      nextChapter = chapter;
      chapterNumber = CURRICULUM.findIndex((c) => c.id === nextChapter.id) + 1;
      const section = chapter.sections.find(s => s.id === nextSection.sectionId);
      if (section) {
        sectionTitle = section.title;
        sectionDescription = section.description || '';
      }
    }
  } else {
    nextChapter = CURRICULUM[0];
    chapterNumber = 1;
    if (nextChapter.sections.length > 0) {
      const firstSection = nextChapter.sections[0];
      sectionTitle = firstSection.title;
      sectionDescription = firstSection.description || '';
    }
  }

  const handleStart = () => {
    // Always start from the first section for new users
    navigate(`/chapter/${CURRICULUM[0].id}/${CURRICULUM[0].sections[0].id}`);
  };

  const handleContinue = () => {
    if (nextSection) {
      navigate(`/chapter/${nextSection.chapterId}/${nextSection.sectionId}`);
    } else if (nextChapter.sections.length > 0) {
      navigate(`/chapter/${nextChapter.id}/${nextChapter.sections[0].id}`);
    } else {
      navigate(`/chapter/${nextChapter.id}`);
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollPosition = e.currentTarget.scrollLeft;
    const cardWidth = 340 + 12;
    const index = Math.round(scrollPosition / cardWidth);
    setActiveCarouselIndex(index);
  };

  const numberColors = [
    '#D97757',
    '#5B9BD5',
    '#70AD47',
    '#FFC000',
    '#9966CC',
    '#FF6B9D',
    '#4ECDC4',
    '#FFB347',
    '#C77DFF',
  ];

  const isNewUser = progress === 0;
  const isComplete = progress >= 100;

  // First-time user experience
  if (isNewUser) {
    return (
      <div className="home">
        <div className="home__welcome">
          <div className="home__welcome-badge">
            <span>Welcome to Memento</span>
          </div>
          <h1 className="home__welcome-title">
            Your Journey to<br />
            <span className="home__welcome-highlight">Mental Wellness</span><br />
            Starts Here
          </h1>
          <p className="home__welcome-subtitle">
            A science-backed program to build lasting productivity, 
            emotional resilience, and inner peace — one step at a time.
          </p>
          
          <div className="home__welcome-features">
            <div className="home__feature">
              <span className="home__feature-icon">🎧</span>
              <span className="home__feature-text">Audio lessons you can listen anywhere</span>
            </div>
            <div className="home__feature">
              <span className="home__feature-icon">📝</span>
              <span className="home__feature-text">Practical exercises & reflections</span>
            </div>
            <div className="home__feature">
              <span className="home__feature-icon">🎯</span>
              <span className="home__feature-text">8 chapters of structured learning</span>
            </div>
          </div>

          <button className="home__start-button" onClick={handleStart}>
            <span>Begin Your Journey</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
            </svg>
          </button>

          <p className="home__welcome-note">
            ~5 min to complete your first lesson
          </p>
        </div>

        <div className="home__preview-section">
          <h2 className="home__preview-title">What You'll Learn</h2>
          <div className="home__preview-chapters">
            {CURRICULUM.slice(0, 4).map((chapter, index) => (
              <div key={chapter.id} className="home__preview-chapter">
                <span 
                  className="home__preview-number"
                  style={{ color: numberColors[index] }}
                >
                  {index + 1}
                </span>
                <div className="home__preview-info">
                  <h3 className="home__preview-chapter-title">{chapter.title}</h3>
                  <p className="home__preview-chapter-desc">{chapter.description}</p>
                </div>
              </div>
            ))}
          </div>
          <button 
            className="home__preview-more"
            onClick={() => navigate('/overview')}
          >
            View all 8 chapters →
          </button>
        </div>
      </div>
    );
  }

  // Returning user experience
  return (
    <div className="home">
      <div className="home__hero">
        <h1 className="home__title">
          {isComplete ? 'Journey Complete!' : 'Welcome Back'}
        </h1>
        <div className="home__progress">
          <div className="home__progress-circle">
            <svg className="home__progress-ring" viewBox="0 0 120 120">
              <circle
                className="home__progress-ring-background"
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="rgba(255, 255, 255, 0.1)"
                strokeWidth="10"
              />
              <circle
                className="home__progress-ring-fill"
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke={isComplete ? "#63ff84" : "#FF6B35"}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 52}`}
                strokeDashoffset={`${2 * Math.PI * 52 * (1 - progress / 100)}`}
                transform="rotate(-90 60 60)"
              />
            </svg>
            <div className="home__progress-content">
              {isComplete ? (
                <>
                  <span className="home__progress-icon">🎉</span>
                  <span className="home__progress-label">COMPLETE</span>
                </>
              ) : (
                <>
                  <span className="home__progress-number">{progress}%</span>
                  <span className="home__progress-label">COMPLETE</span>
                </>
              )}
            </div>
          </div>
          {isComplete && (
            <div className="home__completion-badge">
              <span className="home__completion-badge-icon">✨</span>
              <span className="home__completion-badge-text">New chapters coming soon!</span>
            </div>
          )}
        </div>
        <p className="home__subtitle">
          {isComplete 
            ? "Congratulations! You've completed all available content. Stay tuned for more!"
            : "Continue building your mental wellness toolkit"
          }
        </p>
      </div>

      {!isComplete && (
        <div className="home__section">
          <h2 className="home__section-title">Continue Learning</h2>
          <Card className="home__continue-card clickable" onClick={handleContinue}>
            <div className="home__continue-content">
              <span className="home__chapter-label">CHAPTER {chapterNumber}</span>
              <h3 className="home__continue-title">{sectionTitle || nextChapter.title}</h3>
              <p className="home__continue-subtitle">{sectionDescription || nextChapter.description}</p>
            </div>
            <div className="home__play-button">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </Card>
        </div>
      )}

      <div className="home__section">
        <h2 className="home__section-title">Quick Actions</h2>
        <div className="home__quick-actions">
          <button 
            className="home__quick-action"
            onClick={() => navigate('/daily')}
          >
            <span className="home__quick-action-icon">📅</span>
            <span className="home__quick-action-label">Daily Check-in</span>
          </button>
          <button 
            className="home__quick-action"
            onClick={() => navigate('/practices')}
          >
            <span className="home__quick-action-icon">🧘</span>
            <span className="home__quick-action-label">Practices</span>
          </button>
          <button 
            className="home__quick-action"
            onClick={() => navigate('/overview')}
          >
            <span className="home__quick-action-icon">📚</span>
            <span className="home__quick-action-label">All Chapters</span>
          </button>
        </div>
      </div>

      <div className="home__section">
        <div className="home__section-header">
          <h2 className="home__section-title">Your Progress</h2>
          <button 
            className="home__view-all"
            onClick={() => navigate('/overview')}
          >
            View All
          </button>
        </div>
        <div 
          className="home__carousel"
          ref={carouselRef}
          onScroll={handleScroll}
        >
          {CURRICULUM.map((chapter, index) => {
            const chapterProg = getChapterProgress(chapter.id);
            const chapterNum = index + 1;
            
            return (
              <Card
                key={chapter.id}
                className="home__carousel-card clickable"
                onClick={() => navigate(`/chapter/${chapter.id}`)}
              >
                <div className="home__carousel-content">
                  <span 
                    className="home__carousel-number"
                    style={{ color: numberColors[index % numberColors.length] }}
                  >
                    {chapterNum}
                  </span>
                  <h3 className="home__carousel-title">{chapter.title}</h3>
                  <p className="home__carousel-progress">
                    {chapterProg > 0 ? `${chapterProg}% complete` : 'Not started'}
                  </p>
                </div>
                {chapterProg > 0 && (
                  <div 
                    className="home__carousel-dot"
                    style={{ backgroundColor: numberColors[index % numberColors.length] }}
                  />
                )}
              </Card>
            );
          })}
        </div>
        <div className="home__carousel-dots">
          {CURRICULUM.map((_, index) => (
            <div
              key={index}
              className={`home__carousel-dot-indicator ${
                index === activeCarouselIndex ? 'active' : ''
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
