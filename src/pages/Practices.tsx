import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { PRACTICE_LIBRARY, type PracticeItem } from '../constants/dailyContent';
import { useLocalStorage } from '../hooks/useLocalStorage';
import './Practices.css';

type CategoryFilter = 'all' | 'grounding' | 'breathing' | 'meditation' | 'journaling' | 'exercise';

const CATEGORY_LABELS: Record<CategoryFilter, string> = {
  all: 'All',
  grounding: 'Grounding',
  breathing: 'Breathing',
  meditation: 'Meditation',
  journaling: 'Journaling',
  exercise: 'Exercises',
};

export function Practices() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useLocalStorage<string[]>('favorite_practices', []);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');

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

  const filteredPractices =
    selectedCategory === 'all'
      ? PRACTICE_LIBRARY
      : PRACTICE_LIBRARY.filter((p) => p.category === selectedCategory);

  const categoryCounts = PRACTICE_LIBRARY.reduce(
    (acc, practice) => {
      acc[practice.category] = (acc[practice.category] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className="practices">
      <div className="practices__header">
        <h1 className="practices__title">Practice Library</h1>
        <p className="practices__subtitle">
          Quick access to all wellness practices from your curriculum
        </p>
      </div>

      {/* Category Filter */}
      <div className="practices__filter-section">
        <div className="practices__filter-header">
          <span className="practices__filter-icon">🔍</span>
          <h2 className="practices__filter-title">Filter by Category</h2>
        </div>
        <div className="practices__filter-scroll">
          <button
            className={`practices__filter-chip ${
              selectedCategory === 'all' ? 'practices__filter-chip--active' : ''
            }`}
            onClick={() => setSelectedCategory('all')}
          >
            All ({PRACTICE_LIBRARY.length})
          </button>
          {(Object.keys(CATEGORY_LABELS) as CategoryFilter[])
            .filter((cat) => cat !== 'all')
            .map((category) => (
              <button
                key={category}
                className={`practices__filter-chip ${
                  selectedCategory === category ? 'practices__filter-chip--active' : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {CATEGORY_LABELS[category]} ({categoryCounts[category] || 0})
              </button>
            ))}
        </div>
      </div>

      {/* Practices List */}
      <div className="practices__list">
        {filteredPractices.map((practice) => (
          <Card
            key={practice.id}
            className="practices__card"
            onClick={() => handlePracticePress(practice)}
          >
            <div className="practices__card-content">
              <div className="practices__icon-container">
                <span className="practices__icon">{practice.icon}</span>
              </div>
              <div className="practices__info">
                <h3 className="practices__practice-title">{practice.title}</h3>
                <p className="practices__description">{practice.description}</p>
                <div className="practices__meta">
                  {practice.duration && (
                    <span className="practices__duration-badge">
                      {practice.duration}
                    </span>
                  )}
                  <span className="practices__category-badge">
                    {practice.category.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
            <button
              className="practices__favorite-button"
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(practice.id);
              }}
            >
              {favorites.includes(practice.id) ? '❤️' : '🤍'}
            </button>
          </Card>
        ))}
      </div>

      {filteredPractices.length === 0 && (
        <div className="practices__empty">
          <p className="practices__empty-text">
            No practices found in this category
          </p>
        </div>
      )}
    </div>
  );
}

