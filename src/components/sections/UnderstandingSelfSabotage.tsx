import { useState } from 'react';
import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './Part3Content.css';

export function UnderstandingSelfSabotage() {
  return (
    <div className="part3-content">
      <Section>
        <h2 className="section-title">Understanding Self-Sabotage</h2>
        <p className="paragraph">
          Self-sabotage is any behavior or thought pattern that prevents you from achieving your goals or living the life you want. It&apos;s the voice that tells you to procrastinate, the urge that makes you quit when things get hard, or the pattern that leads you to destroy opportunities right when success is within reach.
        </p>
        <p className="paragraph">
          While it seems contradictory—why would anyone deliberately undermine themselves?—self-sabotage often serves a hidden purpose. Understanding this purpose is the first step to breaking free.
        </p>
      </Section>

      <HighlightBox title="🎯 Key Insight">
        <p>
          Self-sabotage isn&apos;t a character flaw or a sign of weakness. It&apos;s usually a misguided attempt at self-protection, rooted in fear, limiting beliefs, or unhealed past experiences.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Why We Self-Sabotage</h2>
        <p className="paragraph">
          Self-sabotage often stems from deeper psychological needs or fears:
        </p>
        
        <SabotageReasonCard
          emoji="😰"
          title="Fear of Failure"
          description="If you don't try your hardest, you can blame failure on lack of effort rather than lack of ability"
          example="Procrastinating on a project so you can say 'I could have done better if I had more time'"
        />
        
        <SabotageReasonCard
          emoji="😱"
          title="Fear of Success"
          description="Success brings change, visibility, and new responsibilities that feel overwhelming or threatening"
          example="Getting close to a promotion but then making mistakes that prevent it from happening"
        />
        
        <SabotageReasonCard
          emoji="🎭"
          title="Protecting Your Identity"
          description="Success might conflict with your self-image or how others see you"
          example="'I'm just not the type of person who...' prevents you from trying new things"
        />
        
        <SabotageReasonCard
          emoji="🛡️"
          title="Avoiding Disappointment"
          description="By giving up early, you avoid the pain of disappointment or rejection"
          example="Not applying for opportunities because 'they probably won't pick me anyway'"
        />
        
        <SabotageReasonCard
          emoji="👥"
          title="Maintaining Relationships"
          description="You fear that changing or succeeding will damage important relationships"
          example="Downplaying achievements so friends don't feel threatened or jealous"
        />
        
        <SabotageReasonCard
          emoji="⚖️"
          title="Unworthiness Beliefs"
          description="Deep down, you don't believe you deserve good things"
          example="Finally getting what you want, then finding ways to ruin it because it feels 'too good to be true'"
        />
      </Section>

      <Section>
        <h2 className="section-title">Common Self-Sabotage Patterns</h2>
        <p className="paragraph">
          Self-sabotage shows up in many forms. Recognizing your patterns is crucial:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">⏰</span>
            <div>
              <strong>Procrastination:</strong> Delaying important tasks until the last minute or not doing them at all
            </div>
          </li>
          <li>
            <span className="icon">🎯</span>
            <div>
              <strong>Perfectionism:</strong> Setting impossibly high standards that prevent you from starting or finishing
            </div>
          </li>
          <li>
            <span className="icon">💭</span>
            <div>
              <strong>Negative self-talk:</strong> Constantly criticizing yourself and predicting failure
            </div>
          </li>
          <li>
            <span className="icon">🏃</span>
            <div>
              <strong>Quitting when things get hard:</strong> Abandoning goals at the first sign of difficulty
            </div>
          </li>
          <li>
            <span className="icon">💥</span>
            <div>
              <strong>Self-destructive behaviors:</strong> Turning to harmful habits (substance use, overeating, etc.) when stressed
            </div>
          </li>
          <li>
            <span className="icon">🎲</span>
            <div>
              <strong>Creating drama or conflict:</strong> Starting fights or problems right when things are going well
            </div>
          </li>
          <li>
            <span className="icon">🚫</span>
            <div>
              <strong>Avoiding opportunities:</strong> Not applying, not asking, not trying because of fear
            </div>
          </li>
          <li>
            <span className="icon">📉</span>
            <div>
              <strong>Choosing the wrong path:</strong> Consistently making choices that lead away from your goals
            </div>
          </li>
        </ul>
      </Section>

      <HighlightBox title="🔍 Self-Reflection">
        <p>
          Which of these patterns feels most familiar to you? When do they tend to show up? What situations or emotions trigger them?
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The Self-Sabotage Cycle</h2>
        <p className="paragraph">
          Self-sabotage often follows a predictable pattern:
        </p>
      </Section>

      <CycleVisualization />

      <Section>
        <h2 className="section-title">Breaking the Pattern: The AWARE Method</h2>
        <p className="paragraph">
          Use this five-step approach to interrupt self-sabotage:
        </p>
        
        <AwareStepCard
          letter="A"
          title="Acknowledge"
          description="Notice when you're self-sabotaging without judgment"
          example="'I'm procrastinating on this project again. That's my pattern.'"
        />
        
        <AwareStepCard
          letter="W"
          title="Why"
          description="Identify the underlying fear or belief driving the behavior"
          example="'I'm afraid that if I really try and it's not perfect, it will confirm I'm not good enough'"
        />
        
        <AwareStepCard
          letter="A"
          title="Alternatives"
          description="Consider what you could do instead"
          example="'I could work on it for just 15 minutes. I could aim for 'good enough' instead of perfect'"
        />
        
        <AwareStepCard
          letter="R"
          title="Reality Check"
          description="Challenge the fears and beliefs with evidence"
          example="'I've completed projects before. Imperfect action is better than perfect inaction'"
        />
        
        <AwareStepCard
          letter="E"
          title="Execute"
          description="Take one small action in the right direction"
          example="'I'm going to open the document and write one paragraph right now'"
        />
      </Section>

      <Section>
        <h2 className="section-title">Self-Sabotage Exploration Exercise</h2>
        <p className="paragraph">
          Reflect on a recent example of self-sabotage in your life:
        </p>
      </Section>

      <SabotageExercise />

      <Section>
        <h2 className="section-title">Strategies to Overcome Self-Sabotage</h2>
        
        <StrategyCard
          number="1"
          title="Challenge Your Narrative"
          description="Question the stories you tell yourself about who you are and what you're capable of"
          action="Write down a limiting belief, then list 3-5 pieces of evidence that contradict it"
        />
        
        <StrategyCard
          number="2"
          title="Start Imperfectly"
          description="Give yourself permission to be imperfect. Done is better than perfect"
          action="Set a timer for 15 minutes and work on something you've been avoiding, focusing on progress not perfection"
        />
        
        <StrategyCard
          number="3"
          title="Create Accountability"
          description="Tell someone about your goals and check in regularly"
          action="Find an accountability partner or join a community working toward similar goals"
        />
        
        <StrategyCard
          number="4"
          title="Celebrate Small Wins"
          description="Acknowledge progress, no matter how small"
          action="Keep a 'wins journal' where you record daily accomplishments"
        />
        
        <StrategyCard
          number="5"
          title="Anticipate Your Patterns"
          description="When you know what triggers your sabotage, you can plan around it"
          action="Create an 'if-then' plan: 'If I feel the urge to procrastinate, then I'll do X'"
        />
        
        <StrategyCard
          number="6"
          title="Practice Self-Compassion"
          description="Treat yourself with kindness when you slip up"
          action="When you catch yourself sabotaging, respond as you would to a good friend: with understanding and encouragement"
        />
      </Section>

      <HighlightBox title="💪 Remember">
        <p>
          Breaking self-sabotage patterns takes time and practice. Every time you catch yourself in the act and choose differently, you&apos;re rewiring your brain. Be patient with yourself—change is a process, not an event.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Connection to Schemas</h2>
        <p className="paragraph">
          Self-sabotage is often driven by maladaptive schemas. Understanding this connection helps you address the root cause:
        </p>
        
        <SchemaConnectionCard
          schema="Defectiveness/Shame"
          sabotagePattern="Avoiding opportunities or quitting before you can be 'found out'"
          healing="Work on self-acceptance and challenging the belief that you're fundamentally flawed"
        />
        
        <SchemaConnectionCard
          schema="Failure"
          sabotagePattern="Not trying or giving up easily to avoid confirming the belief"
          healing="Start with small, achievable goals to build evidence of competence"
        />
        
        <SchemaConnectionCard
          schema="Unrelenting Standards"
          sabotagePattern="Perfectionism that prevents starting or finishing"
          healing="Practice 'good enough' and challenge all-or-nothing thinking"
        />
        
        <SchemaConnectionCard
          schema="Punitiveness"
          sabotagePattern="Believing you don't deserve success or happiness"
          healing="Develop self-compassion and challenge harsh self-judgment"
        />
      </Section>

      <Section>
        <h2 className="section-title">Your Anti-Sabotage Commitment</h2>
        <p className="paragraph">
          Write a commitment to yourself about how you&apos;ll respond differently when you notice self-sabotage:
        </p>
      </Section>

      <CommitmentCard />

      <HighlightBox title="🌟 Key Takeaway">
        <p>
          You are not your self-sabotage. These patterns developed as protection mechanisms, but they no longer serve you. By bringing awareness to these behaviors and their underlying causes, you can choose different actions that align with the life you want to create.
        </p>
      </HighlightBox>
    </div>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

interface SabotageReasonCardProps {
  emoji: string;
  title: string;
  description: string;
  example: string;
}

function SabotageReasonCard({ emoji, title, description, example }: SabotageReasonCardProps) {
  return (
    <div className="sabotage-reason-card">
      <div className="sabotage-header">
        <div className="sabotage-emoji">{emoji}</div>
        <h3 className="sabotage-title">{title}</h3>
      </div>
      <p className="sabotage-description">{description}</p>
      <div className="sabotage-example">
        <div className="sabotage-example-label">Example:</div>
        <div className="sabotage-example-text">{example}</div>
      </div>
    </div>
  );
}

function CycleVisualization() {
  return (
    <div className="cycle-card">
      <div className="cycle-step">
        <div className="cycle-step-number">1</div>
        <div className="cycle-step-content">
          <div className="cycle-step-text">A goal or opportunity appears</div>
        </div>
      </div>
      <div className="cycle-arrow">↓</div>
      <div className="cycle-step">
        <div className="cycle-step-number">2</div>
        <div className="cycle-step-content">
          <div className="cycle-step-text">Fear or limiting belief activates</div>
        </div>
      </div>
      <div className="cycle-arrow">↓</div>
      <div className="cycle-step">
        <div className="cycle-step-number">3</div>
        <div className="cycle-step-content">
          <div className="cycle-step-text">Self-sabotaging behavior occurs</div>
        </div>
      </div>
      <div className="cycle-arrow">↓</div>
      <div className="cycle-step">
        <div className="cycle-step-number">4</div>
        <div className="cycle-step-content">
          <div className="cycle-step-text">Temporary relief (but long-term disappointment)</div>
        </div>
      </div>
      <div className="cycle-arrow">↓</div>
      <div className="cycle-step">
        <div className="cycle-step-number">5</div>
        <div className="cycle-step-content">
          <div className="cycle-step-text">Beliefs are reinforced: "See? I can't do it"</div>
        </div>
      </div>
    </div>
  );
}

interface AwareStepCardProps {
  letter: string;
  title: string;
  description: string;
  example: string;
}

function AwareStepCard({ letter, title, description, example }: AwareStepCardProps) {
  return (
    <div className="aware-card">
      <div className="aware-header">
        <div className="aware-letter">
          <div className="aware-letter-text">{letter}</div>
        </div>
        <div className="aware-header-content">
          <h3 className="aware-title">{title}</h3>
          <p className="aware-description">{description}</p>
        </div>
      </div>
      <div className="aware-example">
        <div className="aware-example-label">Example:</div>
        <div className="aware-example-text">{example}</div>
      </div>
    </div>
  );
}

function SabotageExercise() {
  const [situation, setSituation] = useState('');
  const [feeling, setFeeling] = useState('');
  const [fear, setFear] = useState('');
  const [alternative, setAlternative] = useState('');

  return (
    <div className="exercise-card">
      <div className="exercise-section">
        <label className="exercise-label">1. Describe the situation where you self-sabotaged:</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., I had an opportunity to apply for a promotion but kept putting it off until the deadline passed"
          value={situation}
          onChange={(e) => setSituation(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">2. What were you feeling beforehand?</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., Anxious, inadequate, worried about being judged"
          value={feeling}
          onChange={(e) => setFeeling(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">3. What fear or belief might have been driving it?</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., If I try and fail, it will prove I'm not good enough"
          value={fear}
          onChange={(e) => setFear(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">4. What could you do differently next time?</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., Break it into smaller steps, ask for support, remind myself that trying is valuable regardless of outcome"
          value={alternative}
          onChange={(e) => setAlternative(e.target.value)}
        />
      </div>
    </div>
  );
}

interface StrategyCardProps {
  number: string;
  title: string;
  description: string;
  action: string;
}

function StrategyCard({ number, title, description, action }: StrategyCardProps) {
  return (
    <div className="strategy-card">
      <div className="strategy-header">
        <div className="strategy-number">
          <div className="strategy-number-text">{number}</div>
        </div>
        <div className="strategy-content">
          <h3 className="strategy-title">{title}</h3>
          <p className="strategy-description">{description}</p>
        </div>
      </div>
      <div className="strategy-action">
        <div className="strategy-action-label">Action:</div>
        <div className="strategy-action-text">{action}</div>
      </div>
    </div>
  );
}

interface SchemaConnectionCardProps {
  schema: string;
  sabotagePattern: string;
  healing: string;
}

function SchemaConnectionCard({ schema, sabotagePattern, healing }: SchemaConnectionCardProps) {
  return (
    <div className="schema-connection-card">
      <h3 className="schema-connection-title">{schema}</h3>
      <div className="schema-connection-row">
        <div className="schema-connection-label">Sabotage Pattern:</div>
        <div className="schema-connection-text">{sabotagePattern}</div>
      </div>
      <div className="schema-connection-row">
        <div className="schema-connection-label">Path to Healing:</div>
        <div className="schema-connection-text schema-connection-healing">{healing}</div>
      </div>
    </div>
  );
}

function CommitmentCard() {
  const [commitment, setCommitment] = useState('');

  return (
    <div className="commitment-card">
      <div className="commitment-prompt">
        When I notice myself self-sabotaging, I commit to:
      </div>
      <textarea
        className="commitment-input"
        placeholder="e.g., Pause, identify the fear driving it, and choose one small action that moves me toward my goal instead of away from it"
        value={commitment}
        onChange={(e) => setCommitment(e.target.value)}
      />
    </div>
  );
}
