import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import {
  getDailyAffirmation,
  getDailyQuote,
  MOOD_OPTIONS,
  PRACTICE_LIBRARY,
  type PracticeItem,
} from '../constants/dailyContent';
import { useLocalStorage } from '../hooks/useLocalStorage';
import './Daily.css';

interface MoodEntry {
  mood: string;
  timestamp: string;
  note?: string;
}

export function Daily() {
  const navigate = useNavigate();
  const [todayMood, setTodayMood] = useLocalStorage<MoodEntry | null>('today_mood', null);
  const [favorites, setFavorites] = useLocalStorage<string[]>('favorite_practices', []);
  const [selectedMood, setSelectedMood] = useState<string | null>(
    todayMood?.mood || null
  );

  const dailyAffirmation = getDailyAffirmation();
  const dailyQuote = getDailyQuote();
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const handleMoodSelect = (moodId: string) => {
    setSelectedMood(moodId);
    setTodayMood({
      mood: moodId,
      timestamp: new Date().toISOString(),
    });
  };

  const toggleFavorite = (practiceId: string) => {
    if (favorites.includes(practiceId)) {
      setFavorites(favorites.filter((id: string) => id !== practiceId));
    } else {
      setFavorites([...favorites, practiceId]);
    }
  };

  const handlePracticePress = (practice: PracticeItem) => {
    if (practice.chapterRef) {
      navigate(`/chapter/${practice.chapterRef.chapterId}/${practice.chapterRef.sectionId}`);
    }
  };

  const favoritePractices = PRACTICE_LIBRARY.filter((p) =>
    favorites.includes(p.id)
  );

  return (
    <div className="daily">
      <div className="daily__header">
        <h1 className="daily__greeting">{getGreeting()}</h1>
        <p className="daily__date">{today}</p>
      </div>

      {/* Mood Check-in */}
      <Card className="daily__section">
        <h2 className="daily__section-title">How are you feeling today?</h2>
        <div className="daily__mood-grid">
          {MOOD_OPTIONS.map((mood) => (
            <button
              key={mood.id}
              className={`daily__mood-button ${
                selectedMood === mood.id ? 'daily__mood-button--selected' : ''
              }`}
              style={
                selectedMood === mood.id
                  ? {
                      backgroundColor: `${mood.color}20`,
                      borderColor: mood.color,
                    }
                  : undefined
              }
              onClick={() => handleMoodSelect(mood.id)}
            >
              <span className="daily__mood-emoji">{mood.emoji}</span>
              <span className="daily__mood-label">{mood.label}</span>
            </button>
          ))}
        </div>
      </Card>

      {/* Daily Affirmation */}
      <Card className="daily__section">
        <div className="daily__section-header">
          <span className="daily__icon">✨</span>
          <h2 className="daily__section-title">Today's Affirmation</h2>
        </div>
        <div className="daily__inspiration-card">
          <p className="daily__affirmation-text">{dailyAffirmation.text}</p>
          <div className="daily__category-badge">
            {dailyAffirmation.category.toUpperCase()}
          </div>
        </div>
      </Card>

      {/* Daily Quote */}
      <Card className="daily__section">
        <div className="daily__section-header">
          <span className="daily__icon">📖</span>
          <h2 className="daily__section-title">Quote of the Day</h2>
        </div>
        <div className="daily__quote-card">
          <p className="daily__quote-text">"{dailyQuote.text}"</p>
          <p className="daily__quote-author">— {dailyQuote.author}</p>
        </div>
      </Card>

      {/* Favorite Practices */}
      {favoritePractices.length > 0 && (
        <Card className="daily__section">
          <div className="daily__section-header">
            <span className="daily__icon">❤️</span>
            <h2 className="daily__section-title">Your Favorites</h2>
          </div>
          <div className="daily__practices-grid">
            {favoritePractices.map((practice) => (
              <button
                key={practice.id}
                className="daily__practice-card"
                onClick={() => handlePracticePress(practice)}
              >
                <div className="daily__practice-header">
                  <span className="daily__practice-icon">{practice.icon}</span>
                  <button
                    className="daily__favorite-button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(practice.id);
                    }}
                  >
                    ❤️
                  </button>
                </div>
                <h3 className="daily__practice-title">{practice.title}</h3>
                {practice.duration && (
                  <p className="daily__practice-duration">{practice.duration}</p>
                )}
              </button>
            ))}
          </div>
        </Card>
      )}

      {/* Quick Practices */}
      <Card className="daily__section">
        <div className="daily__section-header">
          <span className="daily__icon">⭐</span>
          <h2 className="daily__section-title">Quick Practices</h2>
        </div>
        <button
          className="daily__view-all-button"
          onClick={() => navigate('/practices')}
        >
          View All Practices →
        </button>
        <div className="daily__practices-grid">
          {PRACTICE_LIBRARY.slice(0, 6).map((practice) => (
            <button
              key={practice.id}
              className="daily__practice-card"
              onClick={() => handlePracticePress(practice)}
            >
              <div className="daily__practice-header">
                <span className="daily__practice-icon">{practice.icon}</span>
                <button
                  className="daily__favorite-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(practice.id);
                  }}
                >
                  {favorites.includes(practice.id) ? '❤️' : '🤍'}
                </button>
              </div>
              <h3 className="daily__practice-title">{practice.title}</h3>
              {practice.duration && (
                <p className="daily__practice-duration">{practice.duration}</p>
              )}
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}

