import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './Part4Content.css';

export function EmotionalGroundingTechniques() {
  return (
    <div className="part4-content">
      <Section>
        <h2 className="section-title">Emotional Grounding Techniques</h2>
        <p className="paragraph">
          These techniques offer emotional comfort and reassurance when you&apos;re overwhelmed. Unlike physical or mental grounding that focus on redirecting attention, emotional grounding techniques work by activating your soothing system—the part of your brain that creates feelings of safety, connection, and calm.
        </p>
        <p className="paragraph">
          Emotional grounding is particularly helpful when you&apos;re dealing with shame, loneliness, or emotional pain that needs compassion rather than distraction.
        </p>
      </Section>

      <HighlightBox title="💝 How Emotional Grounding Works">
        <p>
          Emotional grounding activates the parasympathetic nervous system and releases oxytocin (the bonding hormone) by creating feelings of safety, connection, and self-compassion. This counters the threat response and helps regulate intense emotions.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Soothing/Emotional Grounding Techniques</h2>
        
        <TechniqueCard
          title="Safe Place Visualization"
          description="Create a mental sanctuary"
          howTo="Close your eyes and imagine a place where you feel completely safe and peaceful—real or imagined. Picture every detail: sights, sounds, smells, temperature, how it feels to be there. Stay in this place as long as you need"
          why="Visualization activates the same brain regions as real experience, creating genuine feelings of safety and calm"
        />
        
        <TechniqueCard
          title="Compassionate Self-Talk"
          description="Speak to yourself with kindness"
          howTo="Say calming, reassuring statements to yourself: 'I am safe right now.' 'This feeling will pass.' 'I can handle this.' 'I'm doing the best I can.' Say them like you're talking to a frightened child"
          why="Kind self-talk activates the soothing system in your brain, countering the threat response"
        />
        
        <TechniqueCard
          title="Supportive People Visualization"
          description="Connect with feelings of being cared for"
          howTo="Think of people who love you—friends, family, pets, even fictional characters or spiritual figures. Imagine them surrounding you, telling you you're safe and cared for. Feel their support"
          why="Activating feelings of connection and being loved calms the nervous system and provides emotional regulation"
        />
        
        <TechniqueCard
          title="Positive Memory Recall"
          description="Access feelings of joy and safety from your past"
          howTo="Recall a specific positive memory in detail—a moment you felt happy, safe, loved, or proud. Relive it as vividly as possible: what you saw, felt, heard, thought"
          why="Positive memories create positive emotions in the present, shifting your emotional state"
        />
        
        <TechniqueCard
          title="Gratitude Grounding"
          description="Shift attention to what's good right now"
          howTo="Name 5 things you're grateful for right now in this moment. They can be small: 'I'm grateful I have water to drink.' 'I'm grateful for this comfortable chair.'"
          why="Gratitude activates positive emotional centers in the brain and creates perspective"
        />
      </Section>

      <Section>
        <h2 className="section-title">Advanced Emotional Grounding Techniques</h2>
        <p className="paragraph">
          Once you&apos;re comfortable with the basics, try these deeper emotional regulation practices:
        </p>
        
        <TechniqueCard
          title="Inner Child Comforting"
          description="Offer compassion to your younger self"
          howTo="Imagine yourself as a child during a difficult moment. Picture your adult self approaching with love and comfort. What would you say or do? Offer that child-self the care and reassurance they needed"
          why="This activates self-compassion and reparents the wounded parts of yourself, creating healing and safety"
        />
        
        <TechniqueCard
          title="Body Compassion Practice"
          description="Send kindness to your physical body"
          howTo="Place your hand on your heart or another part of your body that's tense. Say: 'Thank you for working so hard to protect me. You're safe now. I'm here with you.' Breathe warmth into that area"
          why="Physical touch combined with compassionate words releases oxytocin and creates embodied feelings of safety"
        />
        
        <TechniqueCard
          title="Future Self Reassurance"
          description="Connect with your future self who has survived this"
          howTo="Imagine yourself one year from now, having navigated through this difficult moment. What would that future self tell you now? What do they know that you don't yet?"
          why="This creates perspective and hope, reminding you that feelings are temporary and you have survived difficulty before"
        />
        
        <TechniqueCard
          title="Values Connection"
          description="Reconnect with what matters most to you"
          howTo="Think about your core values (kindness, courage, honesty, etc.). Remind yourself: 'Even in this moment, I am a person who values [X]. That doesn't change.' Feel the stability of your values"
          why="Values provide a stable sense of identity and purpose that transcends temporary emotional states"
        />
      </Section>

      <HighlightBox title="🌸 Important Note">
        <p>
          Emotional grounding isn&apos;t about forcing positive feelings or toxic positivity. It&apos;s about creating enough emotional safety and stability to be with your difficult feelings without being overwhelmed by them. You can acknowledge pain while also offering yourself compassion.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Self-Compassion Break Practice</h2>
        <p className="paragraph">
          This structured practice combines several emotional grounding elements. Use it when you&apos;re struggling with self-criticism, shame, or feeling alone:
        </p>
        
        <div className="technique-card">
          <h3 className="technique-title">The Self-Compassion Break (Dr. Kristin Neff)</h3>
          <div className="technique-section">
            <div className="technique-section-label">Step 1: Mindfulness</div>
            <div className="technique-section-text">
              Acknowledge your suffering: &quot;This is a moment of suffering&quot; or &quot;This hurts&quot; or &quot;This is stressful.&quot;
            </div>
          </div>
          <div className="technique-section">
            <div className="technique-section-label">Step 2: Common Humanity</div>
            <div className="technique-section-text">
              Remind yourself you&apos;re not alone: &quot;Suffering is part of life&quot; or &quot;Others feel this way too&quot; or &quot;I&apos;m not alone in this.&quot;
            </div>
          </div>
          <div className="technique-section">
            <div className="technique-section-label">Step 3: Self-Kindness</div>
            <div className="technique-section-text">
              Offer yourself kindness: &quot;May I be kind to myself&quot; or &quot;May I give myself the compassion I need.&quot; You can place your hand on your heart as you say this.
            </div>
          </div>
          <div className="technique-why-box">
            <div className="technique-why-label">Why this works:</div>
            <div className="technique-why-text">
              This three-step practice addresses the core components of self-compassion: acknowledging pain (mindfulness), recognizing it as part of human experience (common humanity), and responding with kindness rather than judgment (self-kindness).
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <h2 className="section-title">When to Use Emotional vs. Mental vs. Physical Grounding</h2>
        <p className="paragraph">
          Different types of grounding work better for different situations:
        </p>
        
        <WhenToUseCard
          type="Physical Grounding"
          bestFor="Panic attacks, dissociation, feeling disconnected from your body"
          example="Hold ice, stomp feet, butterfly hug"
        />
        
        <WhenToUseCard
          type="Mental Grounding"
          bestFor="Rumination, intrusive thoughts, anxiety spirals"
          example="Category naming, mental math, detailed description"
        />
        
        <WhenToUseCard
          type="Emotional Grounding"
          bestFor="Shame, loneliness, emotional overwhelm, self-criticism"
          example="Safe place visualization, compassionate self-talk, supportive people imagery"
        />
      </Section>

      <Section>
        <h2 className="section-title">Building Your Emotional Grounding Practice</h2>
        <p className="paragraph">
          Create a personalized emotional grounding toolkit:
        </p>
      </Section>

      <EmotionalGroundingExercise />

      <Section>
        <h2 className="section-title">Common Obstacles to Emotional Grounding</h2>
        
        <ChallengeCard
          challenge="'I feel silly or fake when I try to comfort myself'"
          solution="This is incredibly common, especially if you didn't receive much comfort as a child. Start with what feels least awkward—maybe visualizing a safe place rather than self-talk. The awkwardness decreases with practice. Your brain is learning a new skill."
        />
        
        <ChallengeCard
          challenge="'I can't think of anyone who loves me or any positive memories'"
          solution="This might be a sign of depression or deep wounding. Start with pets, fictional characters, or even just imagining the kind of person you wish existed. You can also think of moments that weren't awful, even if they weren't joyful—neutral is okay too."
        />
        
        <ChallengeCard
          challenge="'Trying to feel safe makes me more anxious'"
          solution="This can happen if safety feels unfamiliar or threatening. Start with very small doses—just 30 seconds at a time. Or try physical or mental grounding first to stabilize before attempting emotional grounding."
        />
        
        <ChallengeCard
          challenge="'I feel like I don't deserve comfort or compassion'"
          solution="This belief is often rooted in shame schemas. The practice itself challenges this belief. You don't have to believe you deserve it to practice it. Act 'as if' you deserve compassion, and over time, the feeling may follow."
        />
      </Section>

      <HighlightBox title="💪 Remember">
        <p>
          Emotional grounding is about creating an internal sense of safety and compassion. It&apos;s not about eliminating difficult emotions—it&apos;s about holding them with kindness. You&apos;re teaching yourself that you can be a safe person for yourself.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Integrating Emotional Grounding Into Daily Life</h2>
        <p className="paragraph">
          Practice emotional grounding regularly, not just in crisis:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">🌅</span>
            <div>
              <strong>Morning intention:</strong> Start your day by placing your hand on your heart and setting a compassionate intention
            </div>
          </li>
          <li>
            <span className="icon">🪞</span>
            <div>
              <strong>Mirror practice:</strong> Look in the mirror and say one kind thing to yourself daily
            </div>
          </li>
          <li>
            <span className="icon">📝</span>
            <div>
              <strong>Compassion journaling:</strong> Write yourself a letter as if writing to a dear friend
            </div>
          </li>
          <li>
            <span className="icon">🙏</span>
            <div>
              <strong>Gratitude ritual:</strong> End each day by noting three small things you&apos;re grateful for
            </div>
          </li>
          <li>
            <span className="icon">🫂</span>
            <div>
              <strong>Self-compassion breaks:</strong> Take a 2-minute self-compassion break when you notice self-criticism
            </div>
          </li>
        </ul>
      </Section>

      <HighlightBox title="🌟 Final Thought">
        <p>
          Emotional grounding teaches you that you can be your own source of comfort and safety. This doesn&apos;t mean you don&apos;t need others—connection is vital. But it means you&apos;re building an internal foundation of self-compassion that makes you more resilient and less dependent on external validation.
        </p>
      </HighlightBox>
    </div>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

interface TechniqueCardProps {
  title: string;
  description: string;
  howTo: string;
  why: string;
}

function TechniqueCard({ title, description, howTo, why }: TechniqueCardProps) {
  return (
    <div className="technique-card">
      <h3 className="technique-title">{title}</h3>
      <p className="technique-description">{description}</p>
      <div className="technique-section">
        <div className="technique-section-label">How to:</div>
        <div className="technique-section-text">{howTo}</div>
      </div>
      <div className="technique-why-box">
        <div className="technique-why-label">Why it works:</div>
        <div className="technique-why-text">{why}</div>
      </div>
    </div>
  );
}

interface WhenToUseCardProps {
  type: string;
  bestFor: string;
  example: string;
}

function WhenToUseCard({ type, bestFor, example }: WhenToUseCardProps) {
  return (
    <div className="grounding-type-card">
      <h3 className="grounding-type-title">{type}</h3>
      <div className="grounding-type-when-box">
        <div className="grounding-type-when-label">Best for:</div>
        <div className="grounding-type-when-text">{bestFor}</div>
      </div>
      <div className="grounding-type-examples-box">
        <div className="grounding-type-examples-label">Examples:</div>
        <div className="grounding-type-example-text">{example}</div>
      </div>
    </div>
  );
}

function EmotionalGroundingExercise() {
  return (
    <div className="exercise-card">
      <div className="exercise-section">
        <label className="exercise-label">My safe place (real or imagined):</label>
        <textarea
          className="exercise-input"
          placeholder="Describe in detail: what you see, hear, smell, feel. What makes this place feel safe to you?"
          style={{ minHeight: '100px' }}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">Compassionate phrases that resonate with me:</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., 'I am safe right now,' 'This feeling will pass,' 'I'm doing the best I can,' 'May I be kind to myself'..."
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">People/beings who make me feel loved and supported:</label>
        <textarea
          className="exercise-input"
          placeholder="Friends, family, pets, spiritual figures, even fictional characters or past mentors..."
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">A positive memory I can return to:</label>
        <textarea
          className="exercise-input"
          placeholder="Describe a specific moment when you felt happy, safe, loved, or proud. Include sensory details..."
          style={{ minHeight: '100px' }}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">My top 3 emotional grounding techniques:</label>
        <textarea
          className="exercise-input"
          placeholder="1. ...&#10;2. ...&#10;3. ..."
        />
      </div>
    </div>
  );
}

interface ChallengeCardProps {
  challenge: string;
  solution: string;
}

function ChallengeCard({ challenge, solution }: ChallengeCardProps) {
  return (
    <div className="mistake-card">
      <div className="mistake-header">
        <div className="mistake-icon">❓</div>
        <h3 className="mistake-title">{challenge}</h3>
      </div>
      <div className="mistake-correction">
        <div className="mistake-correction-icon">💡</div>
        <div className="mistake-correction-text">{solution}</div>
      </div>
    </div>
  );
}
