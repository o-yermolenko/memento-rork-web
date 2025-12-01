import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import { AffirmationTracker } from '../AffirmationTracker';
import './Part1Content.css';
export function DailyAffirmations() {
  return (
    <div className="part1-content">
      <Section>
        <h2 className="section-title">Daily Affirmations for Productivity</h2>
        <p className="paragraph">
          Affirmations are more than just positive thinking—they're a scientifically-supported tool for rewiring your brain. When you consistently speak empowering words to yourself, you create new neural pathways that support confidence, resilience, and sustained motivation.
        </p>
        <p className="paragraph">
          Unlike wishful thinking, affirmations work by directing your attention to possibilities rather than limitations. They don't deny reality—they reshape how you relate to it.
        </p>
      </Section>

      <HighlightBox title="🧠 Key Insight">
        <p>
          Your brain has a negativity bias—it's hardwired to focus on threats and problems as a survival mechanism. Affirmations counteract this bias by deliberately training your mind to notice strengths, opportunities, and growth.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The Science Behind Affirmations</h2>
        <p className="paragraph">
          Research in neuroscience and psychology shows that affirmations work through several mechanisms:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">🔄</span>
            <div>
              <strong>Neuroplasticity:</strong> Repeated thoughts create and strengthen neural pathways, making new patterns of thinking more automatic
            </div>
          </li>
          <li>
            <span className="icon">🛡️</span>
            <div>
              <strong>Self-affirmation theory:</strong> Affirmations reduce stress and defensive reactions by reinforcing your sense of self-integrity
            </div>
          </li>
          <li>
            <span className="icon">🎯</span>
            <div>
              <strong>Reticular activating system (RAS):</strong> Your brain filters information based on what you focus on. Affirmations prime your RAS to notice opportunities aligned with your goals
            </div>
          </li>
          <li>
            <span className="icon">💪</span>
            <div>
              <strong>Self-efficacy:</strong> Affirmations strengthen your belief in your capability to achieve goals, which directly impacts your actual performance
            </div>
          </li>
        </ul>
      </Section>

      <Section>
        <h2 className="section-title">What Makes an Affirmation Effective?</h2>
        <p className="paragraph">
          Not all affirmations are created equal. The most powerful ones share specific characteristics:
        </p>
        
        <AffirmationPrincipleCard
          principle="Present Tense"
          description="State affirmations as if they're already true, not something you hope will happen"
          weak="I will be confident"
          strong="I am confident in my abilities"
        />
        
        <AffirmationPrincipleCard
          principle="Positive Language"
          description="Focus on what you want, not what you're trying to avoid"
          weak="I'm not going to procrastinate anymore"
          strong="I take action on important tasks with ease"
        />
        
        <AffirmationPrincipleCard
          principle="Personal & Specific"
          description="Use 'I' statements and be specific about what you're affirming"
          weak="Things will get better"
          strong="I am creating positive changes in my life through consistent effort"
        />
        
        <AffirmationPrincipleCard
          principle="Believable"
          description="The affirmation should feel like a stretch, but not impossible"
          weak="I'm the best in the world at everything"
          strong="I am developing my skills and getting better every day"
        />
        
        <AffirmationPrincipleCard
          principle="Action-Oriented"
          description="Include behaviors and processes, not just outcomes"
          weak="I am rich and successful"
          strong="I consistently take actions that move me toward my financial goals"
        />
      </Section>

      <HighlightBox title="⚠️ Common Pitfall">
        <p>
          If an affirmation feels completely false, your brain will reject it, creating cognitive dissonance. Start with affirmations you can at least partially believe, then build from there.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Affirmations by Area</h2>
        <p className="paragraph">
          Choose affirmations based on what you need most right now:
        </p>
      </Section>

      <AffirmationCategorySection
        category="Productivity & Focus"
        affirmations={[
          "I am fully present and engaged with my current task",
          "I make steady progress on my goals every day",
          "I have the discipline to follow through on what matters",
          "I manage my time effectively and honor my priorities",
          "I focus deeply when I work, and I rest fully when I rest",
          "I complete what I start and celebrate each accomplishment",
        ]}
      />

      <AffirmationCategorySection
        category="Confidence & Self-Efficacy"
        affirmations={[
          "I trust my judgment and make decisions with confidence",
          "I am capable of learning whatever I need to succeed",
          "I handle challenges with resourcefulness and creativity",
          "I grow stronger through every obstacle I overcome",
          "I am enough, exactly as I am, while continuing to grow",
          "My unique perspective and abilities add value",
        ]}
      />

      <AffirmationCategorySection
        category="Overcoming Procrastination"
        affirmations={[
          "I take action even when I don't feel motivated",
          "Starting is more important than perfection",
          "I break large tasks into small, manageable steps",
          "I choose progress over perfection in all I do",
          "I am in control of how I spend my time and energy",
          "I do the hard things first, and the rest becomes easier",
        ]}
      />

      <AffirmationCategorySection
        category="Resilience & Persistence"
        affirmations={[
          "Setbacks are temporary—my determination is permanent",
          "I learn and grow from every mistake I make",
          "I am persistent in pursuing what truly matters to me",
          "Challenges strengthen me and prove my capability",
          "I don't give up when things get difficult",
          "Every step forward, no matter how small, is progress",
        ]}
      />

      <AffirmationCategorySection
        category="Balance & Self-Care"
        affirmations={[
          "My worth is not determined by my productivity",
          "I give myself permission to rest without guilt",
          "Taking care of myself makes me more effective, not less",
          "I honor my energy levels and work with them, not against them",
          "Balance is a practice, not a destination, and I'm learning",
          "I am allowed to have limits and to say no",
        ]}
      />

      <AffirmationCategorySection
        category="Growth Mindset"
        affirmations={[
          "I am always learning, growing, and evolving",
          "Mistakes are proof that I'm trying and learning",
          "I am not defined by my past—I create my future daily",
          "My potential is not fixed; it expands with effort",
          "I embrace challenges as opportunities to develop",
          "I am becoming the person I want to be, one day at a time",
        ]}
      />

      <HighlightBox title="💡 Pro Tip">
        <p>
          Don't try to memorize all of these. Pick 3-5 that resonate most deeply with you right now. Use them consistently for at least 21 days before switching or adding new ones.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Your 7-Day Affirmation Practice</h2>
        <p className="paragraph">
          Choose your affirmations and track your practice for one week. Notice how your mindset and self-talk shift:
        </p>
        <AffirmationTracker />
      </Section>

      <HighlightBox title="🌟 Remember">
        <p>
          Affirmations aren't magic spells—they won't make things happen without action. But they're powerful tools that change your mindset, which changes your behavior, which changes your outcomes. Give them time to work.
        </p>
      </HighlightBox>

      <HighlightBox title="🎯 The Goal">
        <p>
          The ultimate goal of affirmations is not to need them anymore—it's for the affirming thoughts to become your automatic inner voice. With consistent practice, what starts as intentional effort becomes natural self-talk.
        </p>
      </HighlightBox>

      <HighlightBox title="💪 Final Thought">
        <p>
          Words shape thoughts. Thoughts shape actions. Actions shape results. By choosing empowering affirmations and speaking them consistently, you're not just changing your self-talk—you're changing your trajectory.
        </p>
      </HighlightBox>
    </div>
  );
}

interface AffirmationPrincipleCardProps {
  principle: string;
  description: string;
  weak: string;
  strong: string;
}

function AffirmationPrincipleCard({ principle, description, weak, strong }: AffirmationPrincipleCardProps) {
  return (
    <div className="principle-card">
      <h3 className="principle-title">{principle}</h3>
      <p className="principle-description">{description}</p>
      <div className="principle-comparison">
        <div className="principle-weak">
          <div className="principle-label">❌ Weak:</div>
          <div className="principle-weak-text">{weak}</div>
        </div>
        <div className="principle-strong">
          <div className="principle-label">✅ Strong:</div>
          <div className="principle-strong-text">{strong}</div>
        </div>
      </div>
    </div>
  );
}

interface AffirmationCategorySectionProps {
  category: string;
  affirmations: string[];
}

function AffirmationCategorySection({ category, affirmations }: AffirmationCategorySectionProps) {
  return (
    <div className="affirmation-category-section">
      <h3 className="category-title">{category}</h3>
      <ul className="affirmation-list">
        {affirmations.map((affirmation, index) => (
          <li key={index} className="affirmation-item">
            <span className="affirmation-bullet">✦</span>
            <span className="affirmation-text">{affirmation}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

