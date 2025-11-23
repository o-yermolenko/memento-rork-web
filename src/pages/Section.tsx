import { useNavigate, useParams } from 'react-router-dom';
import { Section } from '../components/Section';
import { getChapterById, getSectionById, getNextSection, getPreviousSection } from '../constants/curriculum';
import { useLocalProgress } from '../hooks/useLocalStorage';
import { IntroductionContent } from '../components/content/IntroductionContent';
import './Section.css';

export function SectionPage() {
  const { id, sectionId } = useParams<{ id: string; sectionId: string }>();
  const navigate = useNavigate();
  const { markSectionComplete, isSectionCompleted } = useLocalProgress();

  if (!id || !sectionId) {
    return (
      <div className="section-error">
        <h2>Section not found</h2>
      </div>
    );
  }

  const chapter = getChapterById(id);
  const section = getSectionById(id, sectionId);

  if (!chapter || !section) {
    return (
      <div className="section-error">
        <h2>Section not found</h2>
      </div>
    );
  }

  const next = getNextSection(id, sectionId);
  const previous = getPreviousSection(id, sectionId);
  const completed = isSectionCompleted(id, sectionId);

  const handleComplete = async () => {
    await markSectionComplete(id, sectionId);
    if (next) {
      if (next.sectionId) {
        navigate(`/chapter/${next.chapterId}/${next.sectionId}`);
      } else {
        navigate(`/chapter/${next.chapterId}`);
      }
    }
  };

  const handleNext = () => {
    if (next) {
      if (next.sectionId) {
        navigate(`/chapter/${next.chapterId}/${next.sectionId}`);
      } else {
        navigate(`/chapter/${next.chapterId}`);
      }
    }
  };

  const handlePrevious = () => {
    if (previous) {
      if (previous.sectionId) {
        navigate(`/chapter/${previous.chapterId}/${previous.sectionId}`);
      } else {
        navigate(`/chapter/${previous.chapterId}`);
      }
    }
  };

  const renderContent = () => {
    switch (id) {
      case 'introduction':
        return <IntroductionContent sectionId={sectionId} />;
      default:
        return (
          <Section>
            <p>Content for this section is coming soon. Check back later for detailed lessons and exercises.</p>
          </Section>
        );
    }
  };

  return (
    <div className="section-page">
      <div className="section-page__header">
        <button 
          className="section-page__nav-button"
          onClick={() => navigate(`/chapter/${id}`)}
        >
          ← Back to Chapter
        </button>
        <h1 className="section-page__title">{section.title}</h1>
        {section.description && (
          <p className="section-page__description">{section.description}</p>
        )}
      </div>

      <div className="section-page__content">
        {renderContent()}
      </div>

      <div className="section-page__footer">
        <div className="section-page__nav">
          {previous && (
            <button 
              className="section-page__nav-button"
              onClick={handlePrevious}
            >
              ← Previous
            </button>
          )}
          <div style={{ flex: 1 }} />
          {next && (
            <button 
              className="section-page__nav-button section-page__nav-button--primary"
              onClick={handleNext}
            >
              Next →
            </button>
          )}
        </div>
        {!completed && (
          <button 
            className="section-page__complete-button"
            onClick={handleComplete}
            style={{ backgroundColor: chapter.color }}
          >
            Mark as Complete
          </button>
        )}
        {completed && (
          <div className="section-page__completed-badge">
            ✓ Completed
          </div>
        )}
      </div>
    </div>
  );
}

