import { useState } from 'react';
import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './Part3Content.css';

export function SelfForgivenessAndCompassion() {
  return (
    <div className="part3-content">
      <Section>
        <h2 className="section-title">Self-Forgiveness and Compassion</h2>
        <p className="paragraph">
          Self-forgiveness isn&apos;t about excusing harmful behavior or letting yourself off the hook. It&apos;s about releasing the burden of shame and self-punishment that keeps you stuck in the past. It&apos;s recognizing that you&apos;re human, you&apos;ve made mistakes, and you deserve the same compassion you&apos;d offer to others.
        </p>
        <p className="paragraph">
          Self-compassion is the foundation of healing and growth. It&apos;s the practice of treating yourself with the same kindness, care, and understanding you&apos;d give to a close friend who&apos;s struggling. Without it, change becomes a battlefield of self-criticism rather than a journey of transformation.
        </p>
      </Section>

      <HighlightBox title="💝 Key Insight">
        <p>
          You cannot hate yourself into a version of yourself you love. Self-punishment doesn&apos;t lead to growth—it leads to shame, avoidance, and repeated patterns. Compassion is what creates real change.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Why Self-Forgiveness Is Hard</h2>
        <p className="paragraph">
          Many people resist self-forgiveness for understandable reasons:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">⚖️</span>
            <div>
              <strong>Fear it means you&apos;re condoning the behavior:</strong> You worry that forgiving yourself means what you did was okay
            </div>
          </li>
          <li>
            <span className="icon">😔</span>
            <div>
              <strong>Belief you don&apos;t deserve it:</strong> Deep shame makes you feel fundamentally unworthy of compassion
            </div>
          </li>
          <li>
            <span className="icon">🛡️</span>
            <div>
              <strong>Using self-punishment as motivation:</strong> You think being hard on yourself will prevent future mistakes
            </div>
          </li>
          <li>
            <span className="icon">👥</span>
            <div>
              <strong>Fear of judgment from others:</strong> You&apos;re afraid that if you forgive yourself, others will think you don&apos;t care
            </div>
          </li>
          <li>
            <span className="icon">🔄</span>
            <div>
              <strong>Stuck in rumination:</strong> Replaying past events feels like it will somehow change them or prevent future harm
            </div>
          </li>
        </ul>
      </Section>

      <HighlightBox title="🔍 Reality Check">
        <p>
          Self-forgiveness is not permission to repeat harmful behaviors. It&apos;s acknowledging that you were doing the best you could with the awareness, resources, and emotional capacity you had at that moment. With new awareness comes new choices.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The Three Components of Self-Compassion</h2>
        <p className="paragraph">
          Dr. Kristin Neff, a leading researcher on self-compassion, identifies three core elements:
        </p>
        
        <CompassionComponentCard
          number="1"
          title="Self-Kindness vs. Self-Judgment"
          description="Being warm and understanding toward yourself when you suffer, fail, or feel inadequate, rather than ignoring your pain or being self-critical."
          inPractice="When you make a mistake, respond as you would to a friend: 'This is hard. You're doing your best. What do you need right now?'"
        />
        
        <CompassionComponentCard
          number="2"
          title="Common Humanity vs. Isolation"
          description="Recognizing that suffering and imperfection are part of the shared human experience—you're not alone in your struggles."
          inPractice="Remind yourself: 'Everyone makes mistakes. Everyone struggles. I'm not uniquely flawed—I'm human.'"
        />
        
        <CompassionComponentCard
          number="3"
          title="Mindfulness vs. Over-Identification"
          description="Holding painful thoughts and feelings in balanced awareness rather than suppressing them or becoming consumed by them."
          inPractice="Notice difficult emotions without judgment: 'I'm feeling shame right now. This is a painful moment, but it will pass.'"
        />
      </Section>

      <Section>
        <h2 className="section-title">What Self-Forgiveness Is NOT</h2>
        
        <MisconceptionCard
          myth="Self-forgiveness means forgetting what happened"
          truth="It means remembering with compassion rather than shame, learning from the experience without being defined by it"
        />
        
        <MisconceptionCard
          myth="It means you don't take responsibility"
          truth="True self-forgiveness requires acknowledging harm, taking responsibility, and making amends where possible"
        />
        
        <MisconceptionCard
          myth="It's a one-time decision"
          truth="Self-forgiveness is an ongoing practice. You may need to forgive yourself repeatedly as shame resurfaces"
        />
        
        <MisconceptionCard
          myth="It means you won't feel guilt anymore"
          truth="Healthy guilt motivates change. Self-forgiveness releases toxic shame that keeps you stuck"
        />
      </Section>

      <Section>
        <h2 className="section-title">The Self-Forgiveness Process</h2>
        <p className="paragraph">
          Working through self-forgiveness takes time. Here&apos;s a framework to guide you:
        </p>
        
        <ForgivenessStepCard
          number="1"
          title="Acknowledge What Happened"
          description="Be honest about what you did or didn't do, and the impact it had. Avoid minimizing or catastrophizing."
          questions={[
            "What specifically am I struggling to forgive myself for?",
            "What impact did my actions (or inaction) have?",
            "What was I trying to meet or protect when this happened?"
          ]}
        />
        
        <ForgivenessStepCard
          number="2"
          title="Understand the Context"
          description="Explore what was happening in your life, what you knew at the time, and what resources you had available."
          questions={[
            "What was going on in my life when this happened?",
            "What did I know (or not know) at the time?",
            "What emotional state was I in?",
            "What needs was I trying to meet, even if in an unhealthy way?"
          ]}
        />
        
        <ForgivenessStepCard
          number="3"
          title="Take Responsibility"
          description="Own your part without taking on more than is yours to carry. Separate your actions from your worth as a person."
          questions={[
            "What was within my control?",
            "What do I need to take responsibility for?",
            "What wasn't my fault or responsibility?",
            "Can I separate what I did from who I am?"
          ]}
        />
        
        <ForgivenessStepCard
          number="4"
          title="Make Amends (If Possible)"
          description="If you've harmed someone else, consider whether there's a way to repair the relationship or make things right."
          questions={[
            "Is there a genuine amend I can make?",
            "Would reaching out cause more harm than healing?",
            "If direct amends aren't possible, how can I honor this learning?"
          ]}
        />
        
        <ForgivenessStepCard
          number="5"
          title="Learn and Grow"
          description="Extract the lesson without remaining trapped in shame. What will you do differently with your new awareness?"
          questions={[
            "What have I learned from this experience?",
            "How am I different now than I was then?",
            "What will I do differently moving forward?",
            "How can I use this experience to help others?"
          ]}
        />
        
        <ForgivenessStepCard
          number="6"
          title="Release and Recommit"
          description="Consciously choose to release self-punishment and recommit to living in alignment with your values."
          questions={[
            "Am I ready to let go of punishing myself?",
            "What do I need to say to myself to release this?",
            "How do I want to live moving forward?"
          ]}
        />
      </Section>

      <Section>
        <h2 className="section-title">Self-Forgiveness Practice</h2>
        <p className="paragraph">
          Use this guided exercise to work through something you&apos;re struggling to forgive yourself for:
        </p>
      </Section>

      <ForgivenessExercise />

      <HighlightBox title="🌿 Gentle Reminder">
        <p>
          If this exercise brings up overwhelming emotions, that&apos;s okay. Healing isn&apos;t linear. Take breaks, be gentle with yourself, and remember that working through self-forgiveness is itself an act of courage.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Daily Self-Compassion Practices</h2>
        <p className="paragraph">
          Building self-compassion is a skill that strengthens with practice:
        </p>
        
        <PracticeCard
          emoji="🗣️"
          title="Self-Compassionate Self-Talk"
          description="Notice your inner critic and respond with kindness"
          practice="When you catch yourself being self-critical, pause and ask: 'What would I say to a friend in this situation?' Then say that to yourself."
        />
        
        <PracticeCard
          emoji="🖐️"
          title="Physical Self-Compassion"
          description="Use physical gestures to comfort yourself"
          practice="Place your hand on your heart or give yourself a gentle hug. Feel the warmth and remind yourself: 'This is a moment of suffering. May I be kind to myself.'"
        />
        
        <PracticeCard
          emoji="✍️"
          title="Self-Compassion Journaling"
          description="Write yourself a compassionate letter"
          practice="Write about a difficult situation from the perspective of an unconditionally loving friend. What would they say to you?"
        />
        
        <PracticeCard
          emoji="🧘"
          title="Loving-Kindness Meditation"
          description="Extend compassion to yourself through meditation"
          practice="Close your eyes and repeat: 'May I be safe. May I be healthy. May I be happy. May I live with ease.' Feel what it's like to wish yourself well."
        />
        
        <PracticeCard
          emoji="🎯"
          title="Values-Based Response"
          description="Respond to mistakes based on your values"
          practice="When you've made a mistake, ask: 'What would the person I want to be do right now?' Then take that action."
        />
      </Section>

      <Section>
        <h2 className="section-title">Common Self-Compassion Obstacles</h2>
        
        <ObstacleCard
          obstacle="'If I'm compassionate with myself, I'll become lazy or complacent'"
          response="Research shows the opposite is true. Self-compassion is actually associated with greater motivation, because you're not paralyzed by fear of failure. You approach challenges from a place of care rather than criticism."
        />
        
        <ObstacleCard
          obstacle="'I don't deserve compassion'"
          response="This belief is often rooted in schemas like Defectiveness or Punitiveness. Everyone—including you—deserves basic human compassion. Your worth isn't earned; it's inherent."
        />
        
        <ObstacleCard
          obstacle="'Being hard on myself is just who I am'"
          response="Self-criticism is a learned pattern, often from childhood. It's not your identity—it's a habit. And habits can be changed with consistent practice."
        />
        
        <ObstacleCard
          obstacle="'Other people have it worse—I shouldn't complain'"
          response="Pain isn't a competition. Your struggles are valid even if others are struggling too. Comparison robs you of the compassion you need to heal."
        />
      </Section>

      <Section>
        <h2 className="section-title">The Difference Between Self-Compassion and Self-Esteem</h2>
        <p className="paragraph">
          While both are valuable, they work differently:
        </p>
        
        <ComparisonCard
          type="Self-Esteem"
          definition="How good you feel about yourself relative to others or certain standards"
          pros="Can be motivating and empowering"
          cons="Fluctuates based on success/failure; can lead to ego defensiveness; often requires feeling 'better than' others"
        />
        
        <ComparisonCard
          type="Self-Compassion"
          definition="How kind you are to yourself, regardless of circumstances"
          pros="Stable across situations; reduces fear of failure; doesn't require comparison; supports authentic growth"
          cons="May feel unfamiliar or uncomfortable at first if you're used to self-criticism"
        />
      </Section>

      <HighlightBox title="💪 The Bottom Line">
        <p>
          Self-esteem asks: "Am I good enough?" Self-compassion says: "I&apos;m human, I&apos;m struggling, and I deserve kindness regardless of my perceived worth." One is conditional, the other is unconditional.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">When to Seek Support</h2>
        <p className="paragraph">
          Sometimes self-forgiveness requires professional support, especially if:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">•</span>
            <div>You&apos;ve experienced trauma and blame yourself for what happened</div>
          </li>
          <li>
            <span className="icon">•</span>
            <div>Shame is so intense it&apos;s affecting your daily functioning</div>
          </li>
          <li>
            <span className="icon">•</span>
            <div>You&apos;ve repeatedly tried to forgive yourself but can&apos;t move past it</div>
          </li>
          <li>
            <span className="icon">•</span>
            <div>You&apos;re experiencing depression, anxiety, or suicidal thoughts</div>
          </li>
          <li>
            <span className="icon">•</span>
            <div>You&apos;ve harmed others and need support processing guilt and making amends</div>
          </li>
        </ul>
        
        <p className="paragraph" style={{ marginTop: '16px' }}>
          A therapist trained in cognitive behavioral therapy, schema therapy, or compassion-focused therapy can provide valuable guidance on this journey.
        </p>
      </Section>

      <Section>
        <h2 className="section-title">Self-Compassion Affirmations</h2>
        <p className="paragraph">
          Use these affirmations when you&apos;re struggling with self-criticism or shame:
        </p>
        
        <AffirmationCard text="I am worthy of compassion, especially from myself" />
        <AffirmationCard text="My mistakes don't define me—my response to them does" />
        <AffirmationCard text="I release the need to punish myself for being human" />
        <AffirmationCard text="I choose to learn and grow rather than shame and shrink" />
        <AffirmationCard text="I forgive myself for not knowing what I didn't know before I learned it" />
        <AffirmationCard text="I am doing the best I can with the awareness and resources I have" />
        <AffirmationCard text="I deserve kindness, especially when I'm struggling" />
        <AffirmationCard text="My worth is not contingent on being perfect" />
      </Section>

      <Section>
        <h2 className="section-title">Your Commitment to Self-Compassion</h2>
        <p className="paragraph">
          Write a commitment to yourself about how you&apos;ll practice self-compassion moving forward:
        </p>
      </Section>

      <CompassionCommitmentCard />

      <HighlightBox title="🌟 Final Reflection">
        <p>
          Self-forgiveness doesn&apos;t mean the past didn&apos;t matter. It means you&apos;ve learned from it and you&apos;re ready to live differently. You&apos;ve suffered enough. It&apos;s time to offer yourself the compassion you&apos;ve been waiting for someone else to give you.
        </p>
      </HighlightBox>
    </div>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

interface CompassionComponentCardProps {
  number: string;
  title: string;
  description: string;
  inPractice: string;
}

function CompassionComponentCard({ number, title, description, inPractice }: CompassionComponentCardProps) {
  return (
    <div className="compassion-component-card">
      <div className="compassion-component-header">
        <div className="compassion-component-number">
          <div className="compassion-component-number-text">{number}</div>
        </div>
        <div className="compassion-component-content">
          <h3 className="compassion-component-title">{title}</h3>
          <p className="compassion-component-description">{description}</p>
        </div>
      </div>
      <div className="compassion-component-practice">
        <div className="compassion-component-practice-label">In Practice:</div>
        <div className="compassion-component-practice-text">{inPractice}</div>
      </div>
    </div>
  );
}

interface MisconceptionCardProps {
  myth: string;
  truth: string;
}

function MisconceptionCard({ myth, truth }: MisconceptionCardProps) {
  return (
    <div className="misconception-card">
      <div className="misconception-section">
        <div className="misconception-label">❌ Myth:</div>
        <div className="misconception-myth-text">{myth}</div>
      </div>
      <div className="misconception-section">
        <div className="misconception-label">✅ Truth:</div>
        <div className="misconception-truth-text">{truth}</div>
      </div>
    </div>
  );
}

interface ForgivenessStepCardProps {
  number: string;
  title: string;
  description: string;
  questions: string[];
}

function ForgivenessStepCard({ number, title, description, questions }: ForgivenessStepCardProps) {
  return (
    <div className="forgiveness-stage-card">
      <div className="forgiveness-stage-header">
        <div className="forgiveness-stage-number">
          <div className="forgiveness-stage-number-text">{number}</div>
        </div>
        <div className="forgiveness-stage-content">
          <h3 className="forgiveness-stage-title">{title}</h3>
          <p className="forgiveness-stage-description">{description}</p>
        </div>
      </div>
      <div className="forgiveness-question-list">
        <div className="forgiveness-questions-label">Reflection Questions:</div>
        {questions.map((question, index) => (
          <div key={index} className="forgiveness-question-item">
            <div className="forgiveness-question-bullet">•</div>
            <div className="forgiveness-question-text">{question}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ForgivenessExercise() {
  const [struggle, setStruggle] = useState('');
  const [context, setContext] = useState('');
  const [responsibility, setResponsibility] = useState('');
  const [lesson, setLesson] = useState('');

  return (
    <div className="exercise-card">
      <div className="exercise-section">
        <label className="exercise-label">1. What are you struggling to forgive yourself for?</label>
        <textarea
          className="exercise-input"
          placeholder="Be honest and specific..."
          value={struggle}
          onChange={(e) => setStruggle(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">2. What was the context? What was happening in your life?</label>
        <textarea
          className="exercise-input"
          placeholder="Consider your emotional state, what you knew at the time, and the resources available to you..."
          value={context}
          onChange={(e) => setContext(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">3. What part are you responsible for? (Not more, not less)</label>
        <textarea
          className="exercise-input"
          placeholder="Separate your actions from your worth as a person..."
          value={responsibility}
          onChange={(e) => setResponsibility(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">4. What have you learned? How will you live differently?</label>
        <textarea
          className="exercise-input"
          placeholder="Extract the wisdom without remaining in shame..."
          value={lesson}
          onChange={(e) => setLesson(e.target.value)}
        />
      </div>
    </div>
  );
}

interface PracticeCardProps {
  emoji: string;
  title: string;
  description: string;
  practice: string;
}

function PracticeCard({ emoji, title, description, practice }: PracticeCardProps) {
  return (
    <div className="practice-card">
      <div className="practice-emoji">{emoji}</div>
      <h3 className="practice-title">{title}</h3>
      <p className="practice-description">{description}</p>
      <div className="practice-practice-box">
        <div className="practice-practice-label">Practice:</div>
        <div className="practice-practice-text">{practice}</div>
      </div>
    </div>
  );
}

interface ObstacleCardProps {
  obstacle: string;
  response: string;
}

function ObstacleCard({ obstacle, response }: ObstacleCardProps) {
  return (
    <div className="obstacle-card">
      <h3 className="obstacle-title">{obstacle}</h3>
      <div className="obstacle-response">
        <div className="obstacle-response-icon">💡</div>
        <div className="obstacle-response-text">{response}</div>
      </div>
    </div>
  );
}

interface ComparisonCardProps {
  type: string;
  definition: string;
  pros: string;
  cons: string;
}

function ComparisonCard({ type, definition, pros, cons }: ComparisonCardProps) {
  return (
    <div className="comparison-card">
      <h3 className="comparison-type">{type}</h3>
      <div className="comparison-row">
        <div className="comparison-label">Definition:</div>
        <div className="comparison-text">{definition}</div>
      </div>
      <div className="comparison-row">
        <div className="comparison-label">Pros:</div>
        <div className="comparison-text comparison-pros">{pros}</div>
      </div>
      <div className="comparison-row">
        <div className="comparison-label">Cons:</div>
        <div className="comparison-text">{cons}</div>
      </div>
    </div>
  );
}

interface AffirmationCardProps {
  text: string;
}

function AffirmationCard({ text }: AffirmationCardProps) {
  return (
    <div className="affirmation-card">
      <div className="affirmation-icon">💫</div>
      <div className="affirmation-text">{text}</div>
    </div>
  );
}

function CompassionCommitmentCard() {
  const [commitment, setCommitment] = useState('');

  return (
    <div className="commitment-card">
      <div className="commitment-prompt">
        When I&apos;m struggling with self-criticism or shame, I commit to:
      </div>
      <textarea
        className="commitment-input"
        placeholder="e.g., Pause, place my hand on my heart, and ask myself 'What would I say to a friend right now?' Then offer myself that same compassion."
        value={commitment}
        onChange={(e) => setCommitment(e.target.value)}
      />
    </div>
  );
}
