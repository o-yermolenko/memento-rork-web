import { useState } from 'react';
import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './Part1Content.css';

export function GratitudeAndSelfAppreciation() {
  return (
    <div className="part1-content">
      <Section>
        <h2 className="section-title">Gratitude and Self-Appreciation</h2>
        <p className="paragraph">
          Gratitude isn't just about being polite or thankful—it's a scientifically-backed practice that rewires your brain to notice the good in your life. When practiced consistently, gratitude creates new neural pathways that help you naturally focus on positive experiences, creating an upward spiral of well-being, resilience, and fulfillment.
        </p>
        <p className="paragraph">
          But here's what most people miss: gratitude without self-appreciation is incomplete. You can't truly appreciate life while constantly criticizing yourself. Learning to appreciate your own efforts, growth, and worth is just as important as being grateful for external blessings.
        </p>
      </Section>

      <HighlightBox title="🌟 Key Insight">
        <p>
          Gratitude is like a mental muscle—the more you exercise it, the stronger it gets. With consistent practice, noticing the good becomes automatic, shifting your default mindset from scarcity to abundance.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The Science Behind Gratitude</h2>
        <p className="paragraph">
          Neuroscience research shows that gratitude literally changes your brain:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">🧠</span>
            <div>
              <strong>Neurochemical boost:</strong> Practicing gratitude releases dopamine and serotonin, the brain's natural mood elevators
            </div>
          </li>
          <li>
            <span className="icon">🔄</span>
            <div>
              <strong>Neuroplasticity:</strong> Regular practice creates new neural pathways that make positive thinking more automatic over time
            </div>
          </li>
          <li>
            <span className="icon">🛡️</span>
            <div>
              <strong>Stress reduction:</strong> Gratitude lowers cortisol levels by up to 23%, helping you manage stress more effectively
            </div>
          </li>
          <li>
            <span className="icon">❤️</span>
            <div>
              <strong>Emotional regulation:</strong> Strengthens the prefrontal cortex, improving your ability to manage difficult emotions
            </div>
          </li>
        </ul>
      </Section>

      <Section>
        <h2 className="section-title">Proven Benefits of Gratitude</h2>
        <p className="paragraph">
          Research shows that a consistent gratitude practice leads to measurable improvements:
        </p>
        
        <BenefitCard
          icon="💚"
          category="Mental Health"
          benefits={[
            "25% increase in overall life satisfaction",
            "Reduced symptoms of depression and anxiety",
            "Improved self-esteem and emotional well-being",
            "Greater optimism and positive thinking patterns"
          ]}
        />
        
        <BenefitCard
          icon="😴"
          category="Physical Health"
          benefits={[
            "Better sleep quality and faster sleep onset",
            "Stronger immune system function",
            "Lower blood pressure and heart rate",
            "Increased energy levels throughout the day"
          ]}
        />
        
        <BenefitCard
          icon="🤝"
          category="Relationships"
          benefits={[
            "Deeper connections and intimacy",
            "More willingness to forgive others",
            "Increased empathy and compassion",
            "Better conflict resolution skills"
          ]}
        />
        
        <BenefitCard
          icon="💪"
          category="Productivity & Resilience"
          benefits={[
            "Greater motivation and goal achievement",
            "Enhanced resilience in facing challenges",
            "Improved focus and decision-making",
            "Reduced burnout and compassion fatigue"
          ]}
        />
      </Section>

      <HighlightBox title="📊 Research Note">
        <p>
          A landmark UC Davis study found that participants who wrote gratitude letters for just three weeks showed significantly better mental health that lasted up to 12 weeks after the practice ended. The effects compound over time.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The Power of Specificity</h2>
        <p className="paragraph">
          Generic gratitude has minimal impact. Specific, detailed gratitude creates lasting change. Compare these approaches:
        </p>
      </Section>

      <GratitudeComparison
        emoji="☕"
        generic="I'm grateful for coffee"
        specific="I'm grateful for the ritual of my morning coffee—the warmth of the mug in my hands, the quiet moment before the day begins, and how it helps me feel grounded and present"
      />
      
      <GratitudeComparison
        emoji="👥"
        generic="I'm grateful for my friends"
        specific="I'm grateful that Sarah listened without judgment last night when I needed to process my work stress. Her presence made me feel less alone"
      />
      
      <GratitudeComparison
        emoji="🏠"
        generic="I'm grateful for my home"
        specific="I'm grateful for the cozy reading nook by the window where I can escape into books and recharge after long days"
      />
      
      <GratitudeComparison
        emoji="🌱"
        generic="I'm grateful for growth"
        specific="I'm grateful that I had the courage to speak up in today's meeting, even though I was nervous. It showed me I'm growing beyond my comfort zone"
      />

      <Section>
        <h2 className="section-title">How to Practice Gratitude Daily</h2>
        <p className="paragraph">
          The most effective gratitude practice is simple, consistent, and specific:
        </p>
        
        <GratitudePracticeCard
          number="1"
          title="Set a Consistent Time"
          description="Choose a specific time each day for your practice. Evening works well because you can reflect on the day"
          tip="Link it to an existing habit: after dinner, before bed, or during your morning coffee"
        />
        
        <GratitudePracticeCard
          number="2"
          title="Write Three Specific Things"
          description="List three things you're grateful for, being as specific and detailed as possible"
          tip="Include why each matters to you and how it made you feel"
        />
        
        <GratitudePracticeCard
          number="3"
          title="Vary Your Focus"
          description="Rotate through different areas: relationships, personal qualities, simple pleasures, challenges, nature, opportunities"
          tip="This prevents your practice from becoming mechanical or repetitive"
        />
        
        <GratitudePracticeCard
          number="4"
          title="Feel the Gratitude"
          description="Don't just list—pause to actually feel appreciation as you write. Let it sink in emotionally"
          tip="Close your eyes and recall the moment. Feel it in your body. This deepens the neural impact"
        />
      </Section>

      <HighlightBox title="⏰ Consistency Over Quantity">
        <p>
          Three items daily for 21 days creates more change than 20 items once a week. Your brain learns through repetition and pattern, not intensity. Make it a non-negotiable part of your routine.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Your Daily Gratitude Practice</h2>
        <p className="paragraph">
          Start your practice now. Write three specific things you're grateful for today:
        </p>
        <GratitudeJournalExercise />
      </Section>

      <Section>
        <h2 className="section-title">The Missing Piece: Self-Appreciation</h2>
        <p className="paragraph">
          We're often taught to be grateful for external things—other people, opportunities, circumstances. But we rarely turn that same appreciation inward. Self-appreciation isn't arrogance or narcissism—it's acknowledging your own efforts, growth, strengths, and worth.
        </p>
        <p className="paragraph">
          Think about it: if you're constantly criticizing yourself while being grateful for everything else, you're creating an internal contradiction. You're saying "life is good, but I'm not." That undermines the entire practice.
        </p>
      </Section>

      <HighlightBox title="💎 Truth Bomb">
        <p>
          You cannot fully receive and appreciate the good in your life if you don't believe you deserve it. Self-appreciation is the foundation that allows gratitude to flourish.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Why Self-Appreciation Is Difficult</h2>
        <p className="paragraph">
          Most people resist self-appreciation for understandable reasons:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">⚠️</span>
            <div>
              <strong>Fear of arrogance:</strong> You worry that acknowledging your strengths makes you conceited or self-absorbed
            </div>
          </li>
          <li>
            <span className="icon">👥</span>
            <div>
              <strong>Cultural conditioning:</strong> Many of us were taught that self-praise is inappropriate or that we should always be humble
            </div>
          </li>
          <li>
            <span className="icon">🎭</span>
            <div>
              <strong>Imposter syndrome:</strong> You believe you don't deserve credit because you feel like you're "faking it" or got lucky
            </div>
          </li>
          <li>
            <span className="icon">🔍</span>
            <div>
              <strong>Focusing on gaps:</strong> You're so fixated on where you're falling short that you can't see where you're excelling
            </div>
          </li>
          <li>
            <span className="icon">⚖️</span>
            <div>
              <strong>Conditional self-worth:</strong> You believe you'll appreciate yourself when you finally achieve X, but that day never comes
            </div>
          </li>
        </ul>
      </Section>

      <Section>
        <h2 className="section-title">Self-Appreciation vs. Arrogance</h2>
        <p className="paragraph">
          Let's clear up the confusion once and for all:
        </p>
        
        <ComparisonCard
          type="Arrogance"
          traits={[
            "Believes they're better than others",
            "Dismisses feedback and refuses to learn",
            "Takes credit for others' contributions",
            "Defensive when challenged or questioned"
          ]}
        />
        
        <ComparisonCard
          type="Self-Appreciation"
          traits={[
            "Recognizes their strengths without comparison",
            "Open to feedback and continuous growth",
            "Acknowledges their efforts and progress",
            "Can hold both self-worth and humility"
          ]}
        />
      </Section>

      <HighlightBox title="✅ The Truth">
        <p>
          Appreciating yourself doesn't mean you think you're perfect or better than others. It means you recognize your inherent worth, your efforts, and your growth—regardless of where you are in your journey.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">What to Appreciate About Yourself</h2>
        <p className="paragraph">
          Self-appreciation isn't just about achievements. It's about honoring all of who you are:
        </p>
        
        <SelfAppreciationCategoryCard
          emoji="💪"
          category="Your Efforts"
          examples={[
            "Showing up even when you didn't feel like it",
            "Trying something new despite fear or uncertainty",
            "Working on yourself even when progress feels slow",
            "Pushing through when things got difficult"
          ]}
        />
        
        <SelfAppreciationCategoryCard
          emoji="🌱"
          category="Your Growth"
          examples={[
            "Handling a situation better than you would have before",
            "Recognizing patterns and making different choices",
            "Learning from mistakes instead of repeating them",
            "Becoming more self-aware and intentional"
          ]}
        />
        
        <SelfAppreciationCategoryCard
          emoji="❤️"
          category="Your Character"
          examples={[
            "The kindness you show to others and yourself",
            "Your resilience in the face of challenges",
            "Your honesty and integrity, even when it's hard",
            "Your willingness to be vulnerable and authentic"
          ]}
        />
        
        <SelfAppreciationCategoryCard
          emoji="🎯"
          category="Your Strengths"
          examples={[
            "Natural talents you bring to your work and relationships",
            "Skills you've developed through practice and dedication",
            "The unique perspective you offer",
            "Qualities others appreciate about you"
          ]}
        />
        
        <SelfAppreciationCategoryCard
          emoji="🔥"
          category="Your Courage"
          examples={[
            "Times you set boundaries, even when uncomfortable",
            "Moments you chose yourself despite guilt or pressure",
            "Asking for help when you needed it",
            "Saying no to what doesn't serve you"
          ]}
        />
      </Section>

      <Section>
        <h2 className="section-title">Self-Appreciation Practice</h2>
        <p className="paragraph">
          Build self-appreciation into your daily gratitude routine. Answer these prompts:
        </p>
        <SelfAppreciationExercise />
      </Section>

      <HighlightBox title="💫 Challenge This Week">
        <p>
          Every evening for seven days, write at least one self-appreciation statement alongside your gratitude list. Notice how it feels. Notice resistance if it comes up. Keep going anyway.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Combining Gratitude and Self-Appreciation</h2>
        <p className="paragraph">
          The most powerful practice integrates both external gratitude and self-appreciation:
        </p>
        
        <IntegratedExampleCard
          gratitude="I'm grateful my colleague offered to help with the project when I was overwhelmed"
          selfAppreciation="I'm proud of myself for asking for help instead of struggling alone like I used to"
          why="This connects external blessing with internal growth, reinforcing both the kindness you received and your own development"
        />
        
        <IntegratedExampleCard
          gratitude="I'm grateful for the beautiful weather during my walk today"
          selfAppreciation="I appreciate that I prioritized taking that walk even when I had a million things to do"
          why="Acknowledges both the gift of the moment and your wise choice to experience it"
        />
        
        <IntegratedExampleCard
          gratitude="I'm grateful my friend listened without judgment when I shared my struggles"
          selfAppreciation="I'm grateful I was vulnerable enough to open up instead of pretending everything was fine"
          why="Honors both the support you received and your courage in seeking it"
        />
      </Section>

      <Section>
        <h2 className="section-title">Gratitude Journaling Prompts</h2>
        <p className="paragraph">
          Use these prompts when you need inspiration for your practice:
        </p>
        
        <PromptCard
          emoji="👀"
          prompt="What did I see today that brought me joy or peace?"
        />
        <PromptCard
          emoji="💬"
          prompt="What conversation or interaction am I grateful for?"
        />
        <PromptCard
          emoji="🎁"
          prompt="What unexpected gift or surprise did today bring?"
        />
        <PromptCard
          emoji="🌈"
          prompt="What challenge am I grateful for because of what it taught me?"
        />
        <PromptCard
          emoji="🏆"
          prompt="What personal quality did I demonstrate today that I'm proud of?"
        />
        <PromptCard
          emoji="📚"
          prompt="What did I learn today that I'm grateful to now know?"
        />
        <PromptCard
          emoji="🤗"
          prompt="Who made my life better today, and how?"
        />
        <PromptCard
          emoji="✨"
          prompt="What simple pleasure did I enjoy that I often take for granted?"
        />
      </Section>

      <Section>
        <h2 className="section-title">When Gratitude Feels Fake or Forced</h2>
        <p className="paragraph">
          If gratitude practice feels inauthentic, especially during difficult times, here's how to work through it:
        </p>
        
        <ol className="numbered-list">
          <li>
            <strong>Acknowledge what's hard first:</strong> Don't bypass pain to get to gratitude. Write "Today was really hard because..." before listing what you're grateful for
          </li>
          <li>
            <strong>Find gratitude in resilience:</strong> "I'm grateful I got through today even though it was difficult"
          </li>
          <li>
            <strong>Go smaller and simpler:</strong> Clean water, a hot shower, a bed to sleep in—these basics matter
          </li>
          <li>
            <strong>Appreciate the hard:</strong> "I'm grateful this challenge is revealing where I need to grow"
          </li>
          <li>
            <strong>Don't force positivity:</strong> If you can't find gratitude today, write "I'm struggling to feel grateful, and that's okay"
          </li>
        </ol>
      </Section>

      <HighlightBox title="🌧️ Important">
        <p>
          Gratitude isn't about toxic positivity or ignoring pain. It's about training your brain to notice good alongside the hard. Both can be true at the same time. You don't have to choose between them.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Advanced Gratitude Practices</h2>
        <p className="paragraph">
          Once daily journaling becomes a habit, try these deeper practices:
        </p>
        
        <AdvancedPracticeCard
          title="Gratitude Letters"
          description="Write a detailed letter to someone who impacted your life, expressing specific ways they helped you. Send it or keep it—either way, it deepens appreciation"
          frequency="Monthly"
        />
        
        <AdvancedPracticeCard
          title="Gratitude Walks"
          description="During a walk, mentally note everything you're grateful for as you notice it. Combine movement, mindfulness, and gratitude for powerful effect"
          frequency="2-3x per week"
        />
        
        <AdvancedPracticeCard
          title="Gratitude Meditation"
          description="Sit quietly and bring to mind people, experiences, and qualities you're grateful for. Let the feeling of appreciation wash over you"
          frequency="Weekly"
        />
        
        <AdvancedPracticeCard
          title="Past-Self Gratitude"
          description="Write a thank-you letter to your past self for choices and actions that led you to where you are now. Powerful for self-compassion"
          frequency="Monthly"
        />
        
        <AdvancedPracticeCard
          title="Gratitude Sharing"
          description="Share one thing you're grateful for with someone daily. Vocalizing gratitude amplifies its impact and strengthens relationships"
          frequency="Daily"
        />
      </Section>

      <Section>
        <h2 className="section-title">Measuring Your Progress</h2>
        <p className="paragraph">
          Gratitude creates gradual but profound shifts. Watch for these signs:
        </p>
        
        <ul className="checklist">
          <li>✓ You notice positive things more quickly and naturally</li>
          <li>✓ Setbacks feel less catastrophic; you bounce back faster</li>
          <li>✓ You feel more content with what you have, even while pursuing goals</li>
          <li>✓ You're kinder to yourself and less caught in self-criticism</li>
          <li>✓ Relationships feel deeper and more meaningful</li>
          <li>✓ Your baseline mood is more stable and positive</li>
          <li>✓ You feel genuinely happier for others' success</li>
        </ul>
      </Section>

      <HighlightBox title="🎯 The Long Game">
        <p>
          You won't notice huge changes after one week. But after 30 days? 90 days? Six months? Your entire outlook will have shifted. Trust the process. Consistency is everything.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Your Commitment to Gratitude</h2>
        <p className="paragraph">
          Make a specific commitment to yourself about how you'll practice gratitude and self-appreciation:
        </p>
        <GratitudeCommitmentCard />
      </Section>

      <HighlightBox title="🌟 Final Thought">
        <p>
          Gratitude isn't about pretending life is perfect. It's about choosing to notice the light, even when there's darkness. And self-appreciation isn't about ego—it's about honoring your journey, your efforts, and your worth. Together, they create a foundation for lasting well-being and resilience.
        </p>
      </HighlightBox>
    </div>
  );
}

// Gratitude Helper Components

interface BenefitCardProps {
  icon: string;
  category: string;
  benefits: string[];
}

function BenefitCard({ icon, category, benefits }: BenefitCardProps) {
  return (
    <div className="benefit-card">
      <div className="benefit-header">
        <span className="benefit-icon">{icon}</span>
        <h3 className="benefit-category">{category}</h3>
      </div>
      <ul className="benefit-list">
        {benefits.map((benefit, index) => (
          <li key={index} className="benefit-item">
            <span className="benefit-bullet">•</span>
            <span className="benefit-text">{benefit}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface GratitudeComparisonProps {
  emoji: string;
  generic: string;
  specific: string;
}

function GratitudeComparison({ emoji, generic, specific }: GratitudeComparisonProps) {
  return (
    <div className="gratitude-comparison-card">
      <div className="comparison-header">
        <span className="comparison-emoji">{emoji}</span>
        <div className="comparison-content">
          <div className="comparison-row">
            <span className="comparison-label">❌ Generic:</span>
            <span className="comparison-generic">{generic}</span>
          </div>
          <div className="comparison-arrow">↓</div>
          <div className="comparison-row">
            <span className="comparison-label">✅ Specific:</span>
            <span className="comparison-specific">{specific}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

interface GratitudePracticeCardProps {
  number: string;
  title: string;
  description: string;
  tip: string;
}

function GratitudePracticeCard({ number, title, description, tip }: GratitudePracticeCardProps) {
  return (
    <div className="gratitude-practice-card">
      <div className="practice-header">
        <div className="practice-number">{number}</div>
        <div className="practice-content">
          <h3 className="practice-title">{title}</h3>
          <p className="practice-description">{description}</p>
        </div>
      </div>
      <div className="practice-tip">
        <span className="practice-tip-label">💡 Tip:</span>
        <span className="practice-tip-text">{tip}</span>
      </div>
    </div>
  );
}

function GratitudeJournalExercise() {
  const [entry1, setEntry1] = useState('');
  const [entry2, setEntry2] = useState('');
  const [entry3, setEntry3] = useState('');

  return (
    <div className="gratitude-journal-card">
      <div className="journal-section">
        <label className="journal-label">1. I'm grateful for...</label>
        <textarea
          className="journal-input"
          placeholder="Be specific. Why does this matter to you?"
          value={entry1}
          onChange={(e) => setEntry1(e.target.value)}
          rows={3}
        />
      </div>
      <div className="journal-section">
        <label className="journal-label">2. I'm grateful for...</label>
        <textarea
          className="journal-input"
          placeholder="What details made this special?"
          value={entry2}
          onChange={(e) => setEntry2(e.target.value)}
          rows={3}
        />
      </div>
      <div className="journal-section">
        <label className="journal-label">3. I'm grateful for...</label>
        <textarea
          className="journal-input"
          placeholder="How did this make you feel?"
          value={entry3}
          onChange={(e) => setEntry3(e.target.value)}
          rows={3}
        />
      </div>
    </div>
  );
}

interface ComparisonCardProps {
  type: string;
  traits: string[];
}

function ComparisonCard({ type, traits }: ComparisonCardProps) {
  return (
    <div className="comparison-trait-card">
      <h3 className="trait-type-title">{type}</h3>
      <ul className="trait-list">
        {traits.map((trait, index) => (
          <li key={index} className="trait-item">
            <span className="trait-bullet">•</span>
            <span className="trait-text">{trait}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface SelfAppreciationCategoryCardProps {
  emoji: string;
  category: string;
  examples: string[];
}

function SelfAppreciationCategoryCard({ emoji, category, examples }: SelfAppreciationCategoryCardProps) {
  return (
    <div className="self-appreciation-card">
      <div className="self-appreciation-header">
        <span className="self-appreciation-emoji">{emoji}</span>
        <h3 className="self-appreciation-category">{category}</h3>
      </div>
      <ul className="self-appreciation-list">
        {examples.map((example, index) => (
          <li key={index} className="self-appreciation-item">
            <span className="self-appreciation-bullet">✦</span>
            <span className="self-appreciation-text">{example}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SelfAppreciationExercise() {
  const [effort, setEffort] = useState('');
  const [growth, setGrowth] = useState('');
  const [quality, setQuality] = useState('');

  return (
    <div className="self-appreciation-exercise">
      <div className="exercise-section">
        <label className="exercise-label">What effort or action am I proud of today?</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., I showed up even when I didn't feel like it..."
          value={effort}
          onChange={(e) => setEffort(e.target.value)}
          rows={3}
        />
      </div>
      <div className="exercise-section">
        <label className="exercise-label">How did I grow or show progress?</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., I handled a situation better than I would have before..."
          value={growth}
          onChange={(e) => setGrowth(e.target.value)}
          rows={3}
        />
      </div>
      <div className="exercise-section">
        <label className="exercise-label">What quality or strength did I demonstrate?</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., I showed kindness, courage, patience..."
          value={quality}
          onChange={(e) => setQuality(e.target.value)}
          rows={3}
        />
      </div>
    </div>
  );
}

interface IntegratedExampleCardProps {
  gratitude: string;
  selfAppreciation: string;
  why: string;
}

function IntegratedExampleCard({ gratitude, selfAppreciation, why }: IntegratedExampleCardProps) {
  return (
    <div className="integrated-example-card">
      <div className="integrated-row">
        <span className="integrated-label">🙏 Gratitude:</span>
        <p className="integrated-text">{gratitude}</p>
      </div>
      <div className="integrated-row">
        <span className="integrated-label">💪 Self-Appreciation:</span>
        <p className="integrated-text">{selfAppreciation}</p>
      </div>
      <div className="integrated-why">
        <span className="integrated-why-label">Why this pairing works:</span>
        <p className="integrated-why-text">{why}</p>
      </div>
    </div>
  );
}

interface PromptCardProps {
  emoji: string;
  prompt: string;
}

function PromptCard({ emoji, prompt }: PromptCardProps) {
  return (
    <div className="prompt-card">
      <span className="prompt-emoji">{emoji}</span>
      <p className="prompt-text">{prompt}</p>
    </div>
  );
}

interface AdvancedPracticeCardProps {
  title: string;
  description: string;
  frequency: string;
}

function AdvancedPracticeCard({ title, description, frequency }: AdvancedPracticeCardProps) {
  return (
    <div className="advanced-practice-card">
      <div className="advanced-header">
        <h3 className="advanced-title">{title}</h3>
        <div className="frequency-badge">
          <span className="frequency-text">{frequency}</span>
        </div>
      </div>
      <p className="advanced-description">{description}</p>
    </div>
  );
}

function GratitudeCommitmentCard() {
  const [commitment, setCommitment] = useState('');

  return (
    <div className="commitment-card">
      <label className="commitment-prompt">
        I commit to practicing gratitude and self-appreciation by:
      </label>
      <textarea
        className="commitment-input"
        placeholder="e.g., Writing three gratitudes and one self-appreciation every evening before bed for the next 30 days..."
        value={commitment}
        onChange={(e) => setCommitment(e.target.value)}
        rows={4}
      />
    </div>
  );
}

