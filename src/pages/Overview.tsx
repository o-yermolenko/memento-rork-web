import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { CURRICULUM } from '../constants/curriculum';
import { useLocalProgress } from '../hooks/useLocalStorage';
import './Overview.css';

export function Overview() {
  const navigate = useNavigate();
  const { getChapterProgress } = useLocalProgress();

  return (
    <div className="overview">
      <div className="overview__header">
        <h1 className="overview__title">Complete Curriculum</h1>
        <p className="overview__subtitle">
          8 chapters designed to guide your mental wellness journey
        </p>
      </div>

      <div className="overview__chapters">
        {CURRICULUM.map((chapter, index) => {
          const progress = getChapterProgress(chapter.id);
          return (
            <Card
              key={chapter.id}
              className="overview__chapter-card clickable"
              onClick={() => navigate(`/chapter/${chapter.id}`)}
            >
              <div className="overview__chapter-header">
                <div
                  className="overview__chapter-icon"
                  style={{ backgroundColor: chapter.color + '20' }}
                >
                  <span style={{ color: chapter.color }}>📖</span>
                </div>
                <div className="overview__chapter-number">
                  {index + 1}
                </div>
              </div>

              <h2 className="overview__chapter-title">{chapter.title}</h2>
              <p className="overview__chapter-description">{chapter.description}</p>

              {chapter.sections.length > 0 && (
                <div className="overview__sections-info">
                  <span className="overview__sections-count">
                    {chapter.sections.length} sections
                  </span>
                </div>
              )}

              {progress > 0 && (
                <div className="overview__progress-container">
                  <div className="overview__progress-bar-bg">
                    <div
                      className="overview__progress-bar-fill"
                      style={{
                        width: `${progress}%`,
                        backgroundColor: chapter.color,
                      }}
                    />
                  </div>
                  <span className="overview__progress-text">{progress}%</span>
                </div>
              )}

              {progress === 100 && (
                <div className="overview__completed-badge">
                  <span>✓ Completed</span>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

