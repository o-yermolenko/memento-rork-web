import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './ConclusionSections.css';

export function JourneySummary() {
  return (
    <div className="journey-summary-content">
      <Section>
        <h2 className="section-title">Journey Summary</h2>
        <p className="paragraph">
          You&apos;ve completed a comprehensive journey through the psychology, neuroscience, and practical strategies of personal transformation. From understanding maladaptive schemas to mastering emotional regulation, from building powerful habits to setting meaningful goals—you now possess a toolkit that most people never access.
        </p>
        <p className="paragraph">
          This isn&apos;t just a collection of tips and techniques. You&apos;ve explored the deep foundations of human behavior and learned how to work with your brain rather than against it. Take a moment to celebrate how far you&apos;ve come.
        </p>
      </Section>

      <HighlightBox title="🎉 Key Insight">
        <p>
          Completing this program places you in a rare category: someone willing to do the inner work that genuine transformation requires. Most people read about change; you&apos;ve engaged with it. That willingness is the foundation of everything that follows.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">What You&apos;ve Accomplished</h2>
        <p className="paragraph">
          Let&apos;s review the ground you&apos;ve covered—each chapter building on the last to create comprehensive self-understanding and capability:
        </p>
      </Section>

      <ChapterSummaryCard
        chapter="Part 1: Introduction"
        title="Foundation & Understanding"
        icon="📚"
        keyLearnings={[
          'Understanding the science behind habit formation and behavior change',
          'Learning how your brain creates and maintains patterns',
          'Recognizing that change is a skill that can be developed'
        ]}
        transformation="From confused about why change is hard → To understanding the mechanisms of transformation"
      />

      <ChapterSummaryCard
        chapter="Part 2: Understanding Your Patterns"
        title="Self-Awareness & Schema Work"
        icon="🔍"
        keyLearnings={[
          'Identifying maladaptive schemas formed in childhood that still influence you',
          'Understanding your unique patterns of self-sabotage',
          'Learning to challenge limiting beliefs with evidence-based techniques'
        ]}
        transformation="From unconsciously repeating patterns → To aware of and actively healing core wounds"
      />

      <ChapterSummaryCard
        chapter="Part 3: Emotional Mastery"
        title="Regulation & Grounding"
        icon="🧘"
        keyLearnings={[
          'Mastering techniques for emotional self-regulation',
          'Understanding your window of tolerance and how to return to it',
          'Learning mental and physical grounding techniques for difficult moments'
        ]}
        transformation="From reactive and overwhelmed → To regulated and resilient"
      />

      <ChapterSummaryCard
        chapter="Part 4: Positive Psychology"
        title="Gratitude, Self-Talk & Boundaries"
        icon="💚"
        keyLearnings={[
          'Cultivating gratitude as a daily practice',
          'Transforming negative self-talk into self-compassion',
          'Setting and maintaining healthy boundaries'
        ]}
        transformation="From self-critical and over-extended → To self-compassionate with clear boundaries"
      />

      <ChapterSummaryCard
        chapter="Part 5: Mindfulness & Energy"
        title="Presence & Vitality"
        icon="✨"
        keyLearnings={[
          'Establishing a sustainable meditation and mindfulness practice',
          'Using breathwork for energy regulation and stress relief',
          'Practicing rituals and time management for balanced living'
        ]}
        transformation="From scattered and depleted → To present and energized"
      />

      <ChapterSummaryCard
        chapter="Part 6: Productivity & Focus"
        title="Systems & Clarity"
        icon="🎯"
        keyLearnings={[
          'Implementing evidence-based productivity strategies',
          'Creating environments that support deep focus',
          'Digital detox practices for reclaiming attention'
        ]}
        transformation="From distracted and inefficient → To focused and high-performing"
      />

      <ChapterSummaryCard
        chapter="Part 7: Goal Setting"
        title="Action & Planning"
        icon="🚀"
        keyLearnings={[
          'Setting meaningful goals aligned with your values',
          'Creating actionable plans with accountability systems',
          'Building sustainable routines that support your aspirations'
        ]}
        transformation="From vague wishes → To clear plans with momentum"
      />

      <Section>
        <h2 className="section-title">The Skills You&apos;ve Developed</h2>
        <p className="paragraph">
          Beyond information, you&apos;ve developed practical capabilities that will serve you for life:
        </p>
      </Section>

      <SkillCategoryCard
        category="Self-Awareness Skills"
        icon="🔮"
        skills={[
          'Recognizing your emotional states before they escalate',
          'Identifying triggers that lead to unproductive patterns',
          'Understanding the root causes of your behaviors',
          'Noticing when old schemas are being activated'
        ]}
      />

      <SkillCategoryCard
        category="Regulation Skills"
        icon="⚖️"
        skills={[
          'Using breathing techniques to shift your nervous system state',
          'Applying grounding exercises when feeling overwhelmed',
          'Processing difficult emotions without suppression or explosion',
          'Returning to your window of tolerance when triggered'
        ]}
      />

      <SkillCategoryCard
        category="Cognitive Skills"
        icon="🧠"
        skills={[
          'Challenging negative thought patterns with evidence',
          'Reframing situations for more helpful perspectives',
          'Separating thoughts from facts',
          'Generating compassionate self-talk in difficult moments'
        ]}
      />

      <SkillCategoryCard
        category="Behavioral Skills"
        icon="⚡"
        skills={[
          'Designing environments that support desired behaviors',
          'Implementing habit stacking and cue-routine-reward loops',
          'Creating friction for unwanted behaviors',
          'Maintaining focus in the face of distraction'
        ]}
      />

      <SkillCategoryCard
        category="Planning Skills"
        icon="📋"
        skills={[
          'Breaking large goals into actionable steps',
          'Identifying and addressing potential obstacles',
          'Building accountability systems',
          'Tracking progress and adjusting strategies'
        ]}
      />

      <HighlightBox title="💎 Skills Are Forever">
        <p>
          Unlike information that can be forgotten, skills become part of who you are. The ability to regulate your emotions, challenge limiting thoughts, and design supportive environments will compound over your lifetime. These aren&apos;t things you know—they&apos;re things you can do.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The Transformation Arc</h2>
        <p className="paragraph">
          Look at the journey from beginning to now—how far you&apos;ve traveled:
        </p>
      </Section>

      <TransformationCard
        stage="Before This Journey"
        characteristics={[
          'Repeating patterns without understanding why',
          'Feeling at the mercy of emotions and reactions',
          'Setting goals but struggling to follow through',
          'Distracted, depleted, and often overwhelmed',
          'Harsh inner critic with little self-compassion'
        ]}
        arrow="↓"
      />

      <TransformationCard
        stage="After This Journey"
        characteristics={[
          'Understanding the roots of your patterns and how to change them',
          'Equipped with tools to regulate emotions and respond thoughtfully',
          'Clear goals with actionable plans and accountability',
          'Strategies for focus, energy, and sustainable productivity',
          'Self-compassionate inner voice that supports growth'
        ]}
        arrow=""
      />

      <Section>
        <h2 className="section-title">Celebrating Your Commitment</h2>
        <p className="paragraph">
          Completing this program required:
        </p>
      </Section>

      <CommitmentCard
        quality="Time"
        description="You invested hours in learning, reflecting, and practicing"
        acknowledgment="In a world of infinite distractions, you chose growth"
      />

      <CommitmentCard
        quality="Courage"
        description="You explored uncomfortable truths about yourself"
        acknowledgment="Facing our shadows takes bravery—you showed up anyway"
      />

      <CommitmentCard
        quality="Vulnerability"
        description="You engaged honestly with challenging material"
        acknowledgment="Authentic self-examination requires openness—you embraced it"
      />

      <CommitmentCard
        quality="Persistence"
        description="You kept going through every chapter and exercise"
        acknowledgment="Finishing what you start is rare—you demonstrated consistency"
      />

      <Section>
        <h2 className="section-title">Your Personal Summary</h2>
        <p className="paragraph">
          Create your own summary of this journey:
        </p>
      </Section>

      <PersonalSummaryExercise />

      <Section>
        <h2 className="section-title">Integration: Connecting All the Pieces</h2>
        <p className="paragraph">
          The power of this program comes from how the pieces connect. Each element supports and reinforces the others:
        </p>
      </Section>

      <IntegrationDiagram />

      <HighlightBox title="🔄 The Reinforcing Loop">
        <p>
          Self-awareness reveals patterns. Understanding patterns enables regulation. Regulation creates space for better thinking. Better thinking leads to better behavior. Better behavior builds better habits. Better habits create better outcomes. Better outcomes reinforce positive self-concept. Positive self-concept deepens self-awareness. The cycle continues, compounding with each revolution.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">A Moment of Gratitude</h2>
        <p className="paragraph">
          Before moving to your next steps, take a moment to acknowledge yourself:
        </p>
      </Section>

      <GratitudeMoment />

      <HighlightBox title="🌟 Final Celebration">
        <p>
          You did it. You showed up. You did the work. You&apos;ve transformed from someone who wanted to change into someone with the knowledge, skills, and plans to actually do it. That&apos;s not small. That&apos;s everything. Now, let&apos;s ensure this transformation continues with your next steps.
        </p>
      </HighlightBox>
    </div>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

interface ChapterSummaryCardProps {
  chapter: string;
  title: string;
  icon: string;
  keyLearnings: string[];
  transformation: string;
}

function ChapterSummaryCard({ chapter, title, icon, keyLearnings, transformation }: ChapterSummaryCardProps) {
  return (
    <div className="chapter-summary-card">
      <div className="chapter-summary-header">
        <span className="chapter-summary-icon">{icon}</span>
        <div className="chapter-summary-titles">
          <span className="chapter-summary-chapter">{chapter}</span>
          <h3 className="chapter-summary-title">{title}</h3>
        </div>
      </div>
      <div className="chapter-summary-learnings">
        <div className="chapter-summary-learnings-label">Key Learnings:</div>
        {keyLearnings.map((learning, index) => (
          <div key={index} className="chapter-summary-learning-item">
            <span className="chapter-summary-bullet">✓</span>
            <span className="chapter-summary-learning-text">{learning}</span>
          </div>
        ))}
      </div>
      <div className="chapter-summary-transformation">
        <div className="chapter-summary-transformation-label">Transformation:</div>
        <p className="chapter-summary-transformation-text">{transformation}</p>
      </div>
    </div>
  );
}

interface SkillCategoryCardProps {
  category: string;
  icon: string;
  skills: string[];
}

function SkillCategoryCard({ category, icon, skills }: SkillCategoryCardProps) {
  return (
    <div className="skill-category-card">
      <div className="skill-category-header">
        <span className="skill-category-icon">{icon}</span>
        <h3 className="skill-category-title">{category}</h3>
      </div>
      <div className="skill-category-skills">
        {skills.map((skill, index) => (
          <div key={index} className="skill-item">
            <span className="skill-bullet">•</span>
            <span className="skill-text">{skill}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface TransformationCardProps {
  stage: string;
  characteristics: string[];
  arrow: string;
}

function TransformationCard({ stage, characteristics, arrow }: TransformationCardProps) {
  return (
    <div className="transformation-card">
      <h3 className="transformation-stage">{stage}</h3>
      <div className="transformation-characteristics">
        {characteristics.map((char, index) => (
          <div key={index} className="transformation-item">
            <span className="transformation-bullet">{stage.includes('Before') ? '✗' : '✓'}</span>
            <span className="transformation-text">{char}</span>
          </div>
        ))}
      </div>
      {arrow && <div className="transformation-arrow">{arrow}</div>}
    </div>
  );
}

interface CommitmentCardProps {
  quality: string;
  description: string;
  acknowledgment: string;
}

function CommitmentCard({ quality, description, acknowledgment }: CommitmentCardProps) {
  return (
    <div className="commitment-card">
      <h3 className="commitment-quality">{quality}</h3>
      <p className="commitment-description">{description}</p>
      <div className="commitment-acknowledgment">
        <span className="commitment-acknowledgment-icon">💫</span>
        <span className="commitment-acknowledgment-text">{acknowledgment}</span>
      </div>
    </div>
  );
}

function PersonalSummaryExercise() {
  return (
    <div className="personal-summary-card">
      <h3 className="personal-summary-title">My Journey Summary</h3>
      
      <div className="personal-summary-section">
        <label className="personal-summary-label">The most important thing I learned about myself:</label>
        <textarea
          className="personal-summary-input"
          placeholder="What key insight about yourself will you carry forward?"
        />
      </div>

      <div className="personal-summary-section">
        <label className="personal-summary-label">The skill I&apos;m most grateful to have developed:</label>
        <textarea
          className="personal-summary-input"
          placeholder="Which new capability feels most valuable?"
        />
      </div>

      <div className="personal-summary-section">
        <label className="personal-summary-label">The change I&apos;m most committed to sustaining:</label>
        <textarea
          className="personal-summary-input"
          placeholder="What transformation do you most want to maintain?"
        />
      </div>

      <div className="personal-summary-section">
        <label className="personal-summary-label">How I will remember this journey:</label>
        <textarea
          className="personal-summary-input"
          placeholder="What will you tell yourself about what you've accomplished here?"
        />
      </div>
    </div>
  );
}

function IntegrationDiagram() {
  return (
    <div className="integration-diagram">
      <h3 className="integration-title">How Everything Connects</h3>
      <div className="integration-elements">
        <div className="integration-element">
          <span className="integration-element-icon">🔍</span>
          <span className="integration-element-label">Self-Awareness</span>
        </div>
        <div className="integration-arrow">→</div>
        <div className="integration-element">
          <span className="integration-element-icon">⚖️</span>
          <span className="integration-element-label">Regulation</span>
        </div>
        <div className="integration-arrow">→</div>
        <div className="integration-element">
          <span className="integration-element-icon">🧠</span>
          <span className="integration-element-label">Clear Thinking</span>
        </div>
        <div className="integration-arrow">→</div>
        <div className="integration-element">
          <span className="integration-element-icon">⚡</span>
          <span className="integration-element-label">Better Behavior</span>
        </div>
        <div className="integration-arrow">→</div>
        <div className="integration-element">
          <span className="integration-element-icon">🎯</span>
          <span className="integration-element-label">Goal Achievement</span>
        </div>
      </div>
      <div className="integration-cycle-arrow">↩ Cycle Continues</div>
    </div>
  );
}

function GratitudeMoment() {
  return (
    <div className="gratitude-moment-card">
      <h3 className="gratitude-moment-title">A Moment to Acknowledge Yourself</h3>
      <p className="gratitude-moment-instruction">
        Close your eyes for a moment. Take a deep breath. And say to yourself:
      </p>
      <div className="gratitude-moment-quote">
        <p>&quot;I showed up for myself. I did the work. I am capable of change.&quot;</p>
      </div>
      <p className="gratitude-moment-reflection">
        How does it feel to acknowledge your commitment to growth?
      </p>
      <textarea
        className="gratitude-moment-input"
        placeholder="Describe what comes up for you..."
      />
    </div>
  );
}

