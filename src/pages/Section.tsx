import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Section } from '../components/Section';
import { PodcastPlayer } from '../components/PodcastPlayer';
import { getChapterById, getSectionById, getNextSection, getPreviousSection } from '../constants/curriculum';
import { getAudioUrl } from '../constants/audioFiles';
import { useLocalProgress } from '../hooks/useLocalStorage';

// Introduction sections
import { UnderstandingSelfProductivity } from '../components/sections/UnderstandingSelfProductivity';
import { HowItWorks } from '../components/sections/HowItWorks';

// Part 1 sections
import { PositiveSelfTalk } from '../components/sections/PositiveSelfTalk';
import { DailyAffirmations } from '../components/sections/DailyAffirmations';
import { GratitudeAndSelfAppreciation } from '../components/sections/GratitudeAndSelfAppreciation';

// Part 2 sections
import { WhatAreMaladaptiveSchemas } from '../components/sections/WhatAreMaladaptiveSchemas';
import { IdentifyingYourOwnSchemas } from '../components/sections/IdentifyingYourOwnSchemas';
import { ChallengingMaladaptiveSchemas } from '../components/sections/ChallengingMaladaptiveSchemas';

// Part 3 sections
import { SettingHealthyBoundaries } from '../components/sections/SettingHealthyBoundaries';
import { UnderstandingSelfSabotage } from '../components/sections/UnderstandingSelfSabotage';
import { SelfForgivenessAndCompassion } from '../components/sections/SelfForgivenessAndCompassion';

// Part 4 sections
import { WhatAreGroundingTechniques } from '../components/sections/WhatAreGroundingTechniques';
import { MentalGroundingTechniques } from '../components/sections/MentalGroundingTechniques';
import { EmotionalGroundingTechniques } from '../components/sections/EmotionalGroundingTechniques';
import { EmotionalSelfRegulation } from '../components/sections/EmotionalSelfRegulation';

// Part 5 sections
import { TheScienceOfHabitFormation } from '../components/sections/TheScienceOfHabitFormation';
import { MeditationAndMindfulness } from '../components/sections/MeditationAndMindfulness';
import { BreathworkForEnergy } from '../components/sections/BreathworkForEnergy';
import { RitualsAndTimeManagement } from '../components/sections/RitualsAndTimeManagement';

// Part 6 sections
import { ProductivityStrategies } from '../components/sections/ProductivityStrategies';
import { MinimalismAndMentalClarity } from '../components/sections/MinimalismAndMentalClarity';
import { DigitalDetoxAndFocusEnhancement } from '../components/sections/DigitalDetoxAndFocusEnhancement';

// Part 7 sections
import { SettingMeaningfulGoals } from '../components/sections/SettingMeaningfulGoals';
import { YourProductivityActionPlan } from '../components/sections/YourProductivityActionPlan';
import { FinalReflections } from '../components/sections/FinalReflections';

// Conclusion sections
import { JourneySummary } from '../components/sections/JourneySummary';
import { YourNextSteps } from '../components/sections/YourNextSteps';

import './Section.css';

export function SectionPage() {
  const { id, sectionId } = useParams<{ id: string; sectionId: string }>();
  const navigate = useNavigate();
  const { markSectionComplete, unmarkSectionComplete, isSectionCompleted } = useLocalProgress();

  // Scroll to top whenever the section changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id, sectionId]);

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

  const handleNext = async () => {
    // Mark current section as complete before navigating
    await markSectionComplete(id, sectionId);
    
    if (next) {
      if (next.sectionId) {
        navigate(`/chapter/${next.chapterId}/${next.sectionId}`);
      } else {
        navigate(`/chapter/${next.chapterId}`);
      }
      } else {
      // If no next section, go back to home
      navigate('/');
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

  const handleToggleComplete = async () => {
    if (completed) {
      await unmarkSectionComplete(id, sectionId);
    } else {
      await markSectionComplete(id, sectionId);
    }
  };

  const renderContent = () => {
    // Map chapter and section IDs to their components
    const sectionComponents: Record<string, Record<string, React.ComponentType>> = {
      'introduction': {
        'understanding': UnderstandingSelfProductivity,
        'how-it-works': HowItWorks,
      },
      'part-1': {
        'positive-self-talk': PositiveSelfTalk,
        'daily-affirmations': DailyAffirmations,
        'gratitude': GratitudeAndSelfAppreciation,
      },
      'part-2': {
        'understanding': WhatAreMaladaptiveSchemas,
        'identifying': IdentifyingYourOwnSchemas,
        'challenging': ChallengingMaladaptiveSchemas,
      },
      'part-3': {
        'boundaries': SettingHealthyBoundaries,
        'self-sabotage': UnderstandingSelfSabotage,
        'self-forgiveness': SelfForgivenessAndCompassion,
      },
      'part-4': {
        'introduction': WhatAreGroundingTechniques,
        'mental': MentalGroundingTechniques,
        'emotional': EmotionalGroundingTechniques,
        'emotional-regulation': EmotionalSelfRegulation,
      },
      'part-5': {
        'habit-formation': TheScienceOfHabitFormation,
        'meditation': MeditationAndMindfulness,
        'breathwork': BreathworkForEnergy,
        'rituals': RitualsAndTimeManagement,
      },
      'part-6': {
        'strategies': ProductivityStrategies,
        'minimalism': MinimalismAndMentalClarity,
        'digital-detox': DigitalDetoxAndFocusEnhancement,
      },
      'part-7': {
        'meaningful-goals': SettingMeaningfulGoals,
        'action-plan': YourProductivityActionPlan,
        'reflections': FinalReflections,
      },
      'conclusion': {
        'summary': JourneySummary,
        'next-steps': YourNextSteps,
      },
    };

    const chapterSections = sectionComponents[id];
    if (chapterSections) {
      const SectionComponent = chapterSections[sectionId];
      if (SectionComponent) {
        return <SectionComponent />;
      }
    }

    // Fallback for sections without content
        return (
          <Section>
            <p>Content for this section is coming soon. Check back later for detailed lessons and exercises.</p>
          </Section>
        );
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

      <PodcastPlayer 
        title={section.title}
        audioUrl={getAudioUrl(id, sectionId)}
        duration="~5 min"
      />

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
              ← Previous Topic
            </button>
          )}
          <div style={{ flex: 1 }} />
          {completed && (
            <button 
              className="section-page__completed-badge"
              onClick={handleToggleComplete}
              title="Click to mark as incomplete"
            >
              ✓ Completed
            </button>
          )}
          {next && (
            <button 
              className="section-page__nav-button section-page__nav-button--primary"
              onClick={handleNext}
            >
              Next Topic →
            </button>
          )}
          {!next && (
          <button 
              className="section-page__nav-button section-page__nav-button--primary"
              onClick={handleNext}
          >
              Complete & Return Home
          </button>
        )}
          </div>
      </div>
    </div>
  );
}

