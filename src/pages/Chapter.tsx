import { useNavigate, useParams } from 'react-router-dom';
import { Card } from '../components/Card';
import { getChapterById, getNextSection } from '../constants/curriculum';
import { useLocalProgress } from '../hooks/useLocalStorage';
import './Chapter.css';

export function Chapter() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getChapterProgress } = useLocalProgress();

  const chapter = id ? getChapterById(id) : undefined;
  const progress = chapter ? getChapterProgress(chapter.id) : 0;

  if (!chapter) {
    return (
      <div className="chapter-error">
        <h2>Chapter not found</h2>
      </div>
    );
  }

  const handleStartChapter = () => {
    if (chapter.sections.length > 0) {
      navigate(`/chapter/${id}/${chapter.sections[0].id}`);
    } else {
      const next = getNextSection(id!);
      if (next) {
        if (next.sectionId) {
          navigate(`/chapter/${next.chapterId}/${next.sectionId}`);
        } else {
          navigate(`/chapter/${next.chapterId}`);
        }
      }
    }
  };

  const handleSectionPress = (sectionId: string) => {
    navigate(`/chapter/${id}/${sectionId}`);
  };

  return (
    <div className="chapter">
      <div 
        className="chapter__header"
        style={{ 
          background: `linear-gradient(135deg, ${chapter.color}, ${chapter.color}CC)`
        }}
      >
        <div className="chapter__header-icon">
          <span style={{ fontSize: '48px' }}>📖</span>
        </div>
        <h1 className="chapter__title">{chapter.title}</h1>
        <p className="chapter__description">{chapter.description}</p>

        {progress > 0 && (
          <Card className="chapter__progress-card">
            <div className="chapter__progress-header">
              <span className="chapter__progress-label">Chapter Progress</span>
              <span className="chapter__progress-percentage">{progress}%</span>
            </div>
            <div className="chapter__progress-bar-bg">
              <div 
                className="chapter__progress-bar-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            {progress === 100 && (
              <div className="chapter__completed-row">
                <span>✓</span>
                <span>Chapter Completed!</span>
              </div>
            )}
          </Card>
        )}

        <button 
          className="chapter__start-button"
          onClick={handleStartChapter}
        >
          <span style={{ color: chapter.color }}>
            {progress > 0 ? 'Continue Learning' : 'Start Chapter'}
          </span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z" />
          </svg>
        </button>
      </div>

      {chapter.sections.length > 0 && (
        <div className="chapter__sections">
          <h2 className="chapter__sections-title">
            {chapter.sections.length} Section{chapter.sections.length !== 1 ? 's' : ''}
          </h2>
          <div className="chapter__sections-list">
            {chapter.sections.map((section, index) => (
              <Card
                key={section.id}
                className="chapter__section-card clickable"
                onClick={() => handleSectionPress(section.id)}
              >
                <div className="chapter__section-number">{index + 1}</div>
                <div className="chapter__section-info">
                  <h3 className="chapter__section-title">{section.title}</h3>
                  {section.description && (
                    <p className="chapter__section-description">{section.description}</p>
                  )}
                </div>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z" />
                </svg>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

