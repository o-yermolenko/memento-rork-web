import { useState } from 'react';
import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './Part3Content.css';

export function SettingHealthyBoundaries() {
  return (
    <div className="part3-content">
      <Section>
        <h2 className="section-title">Setting Healthy Boundaries</h2>
        <p className="paragraph">
          Boundaries are the invisible lines that define where you end and others begin. They protect your energy, time, emotions, and values. Healthy boundaries aren&apos;t walls that keep people out—they&apos;re guidelines that help you maintain your well-being while staying connected to others.
        </p>
        <p className="paragraph">
          Many people struggle with boundaries because they confuse them with being selfish or unkind. But setting boundaries is an act of self-respect and clarity that actually improves relationships.
        </p>
      </Section>

      <HighlightBox title="🛡️ Key Insight">
        <p>
          Boundaries aren&apos;t about controlling others—they&apos;re about taking responsibility for your own well-being and communicating your needs clearly.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Types of Boundaries</h2>
        <p className="paragraph">
          Understanding different boundary types helps you identify where you need to set limits:
        </p>
        
        <BoundaryCard
          title="Emotional Boundaries"
          description="Protecting your emotional energy and not taking responsibility for others' feelings"
          examples={[
            "Not absorbing someone else's anger or anxiety",
            "Refusing to be guilted into doing something",
            "Maintaining your own emotional state despite others' moods"
          ]}
        />
        
        <BoundaryCard
          title="Physical Boundaries"
          description="Respecting your personal space and physical comfort"
          examples={[
            "Deciding who can touch you and how",
            "Having your own space at home",
            "Respecting your body's need for rest"
          ]}
        />
        
        <BoundaryCard
          title="Time Boundaries"
          description="Protecting how you spend your time and energy"
          examples={[
            "Saying no to commitments that drain you",
            "Designating time for yourself",
            "Not being available 24/7"
          ]}
        />
        
        <BoundaryCard
          title="Material Boundaries"
          description="Setting limits around your possessions and finances"
          examples={[
            "Not lending money you can't afford to lose",
            "Protecting your belongings",
            "Setting financial limits in relationships"
          ]}
        />
        
        <BoundaryCard
          title="Intellectual Boundaries"
          description="Respecting your thoughts, ideas, and values"
          examples={[
            "Not tolerating dismissal of your ideas",
            "Engaging in respectful debates only",
            "Choosing not to discuss certain topics"
          ]}
        />
      </Section>

      <Section>
        <h2 className="section-title">Signs You Need Better Boundaries</h2>
        <p className="paragraph">
          Recognizing boundary violations is the first step to change:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">😓</span>
            <div>
              <strong>Resentment:</strong> You feel angry or bitter about things you&apos;ve agreed to do
            </div>
          </li>
          <li>
            <span className="icon">😵</span>
            <div>
              <strong>Exhaustion:</strong> You&apos;re constantly drained from taking care of everyone else
            </div>
          </li>
          <li>
            <span className="icon">🎭</span>
            <div>
              <strong>Inauthenticity:</strong> You often feel like you&apos;re pretending or suppressing yourself
            </div>
          </li>
          <li>
            <span className="icon">😔</span>
            <div>
              <strong>Loss of self:</strong> You&apos;re not sure what you want or need anymore
            </div>
          </li>
          <li>
            <span className="icon">🔄</span>
            <div>
              <strong>Repeated violations:</strong> The same people keep crossing your limits
            </div>
          </li>
        </ul>
      </Section>

      <HighlightBox title="💡 Important Note">
        <p>
          If setting boundaries feels terrifying or you experience intense guilt, this may be rooted in schemas like Self-Sacrifice or Subjugation. Recognizing this connection can help you work through boundary resistance.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">How to Set Boundaries</h2>
        <p className="paragraph">
          Setting boundaries is a skill that improves with practice:
        </p>
        
        <StepCard
          number="1"
          title="Identify Your Limits"
          description="Get clear on what you're willing and unwilling to accept"
          example="'I need at least one evening per week for myself' or 'I won't tolerate being yelled at'"
        />
        
        <StepCard
          number="2"
          title="Communicate Clearly"
          description="State your boundary directly and calmly, without over-explaining"
          example="'I'm not able to take on that project right now' instead of a long justification"
        />
        
        <StepCard
          number="3"
          title="Stay Consistent"
          description="Follow through on your boundaries every time"
          example="If you say you won't answer work emails after 7 PM, don't make exceptions"
        />
        
        <StepCard
          number="4"
          title="Accept Discomfort"
          description="Setting boundaries may feel uncomfortable at first—that's normal"
          example="Notice the guilt or anxiety, but set the boundary anyway"
        />
        
        <StepCard
          number="5"
          title="Don't Apologize"
          description="You don't need to apologize for having needs and limits"
          example="Say 'I need to leave by 5 PM' not 'I'm so sorry, but I need to leave by 5 PM'"
        />
      </Section>

      <Section>
        <h2 className="section-title">Boundary Scripts</h2>
        <p className="paragraph">
          Use these templates to communicate boundaries effectively:
        </p>
        
        <ScriptCard
          situation="Someone asks for your time"
          boundary="'I appreciate you thinking of me, but I'm not available for that.'"
        />
        
        <ScriptCard
          situation="Someone crosses an emotional boundary"
          boundary="'I understand you're upset, but I'm not responsible for managing your emotions.'"
        />
        
        <ScriptCard
          situation="Someone pressures you"
          boundary="'I've given you my answer. I won't be discussing this further.'"
        />
        
        <ScriptCard
          situation="Someone criticizes your boundary"
          boundary="'I understand you're disappointed, but this is what works for me.'"
        />
        
        <ScriptCard
          situation="You need time to decide"
          boundary="'I need time to think about that. I'll get back to you by [time].'"
        />
      </Section>

      <Section>
        <h2 className="section-title">Boundary-Setting Exercise</h2>
        <p className="paragraph">
          Identify a boundary you need to set and plan how to communicate it:
        </p>
      </Section>

      <BoundaryExercise />

      <HighlightBox title="🌱 Remember">
        <p>
          People who truly care about you will respect your boundaries. Those who don&apos;t were benefiting from you not having any. Their negative reaction isn&apos;t proof that you&apos;re wrong—it&apos;s proof that the boundary was needed.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Common Boundary Challenges</h2>
        
        <ChallengeCard
          challenge="'I feel guilty saying no'"
          response="Guilt is often a sign that you're breaking an old pattern. The guilt will decrease as boundaries become more natural. Your needs matter just as much as others'."
        />
        
        <ChallengeCard
          challenge="'They'll be angry or hurt'"
          response="You're not responsible for managing others' emotions. People can be disappointed without you changing your boundary. Their feelings are valid, and so are your limits."
        />
        
        <ChallengeCard
          challenge="'It's easier to just do it'"
          response="Short-term ease leads to long-term resentment. Every time you violate your own boundaries to avoid discomfort, you teach others that your limits don't matter."
        />
        
        <ChallengeCard
          challenge="'They won't respect my boundary'"
          response="You can't control others' behavior, only your response. If they violate your boundary, enforce a consequence. This might mean distancing yourself or ending the interaction."
        />
      </Section>

      <Section>
        <h2 className="section-title">Enforcing Boundaries</h2>
        <p className="paragraph">
          A boundary without enforcement is just a suggestion. Here&apos;s how to follow through:
        </p>
        
        <ol className="numbered-list">
          <li>
            <strong>State the boundary clearly:</strong> "I need you to call before stopping by"
          </li>
          <li>
            <strong>Define the consequence:</strong> "If you show up unannounced, I won't answer the door"
          </li>
          <li>
            <strong>Follow through consistently:</strong> Actually don&apos;t answer if they show up unannounced
          </li>
        </ol>
      </Section>

      <EnforcementExample
        boundary="Not taking work calls after 7 PM"
        violation="Boss calls at 8 PM"
        enforcement="Let it go to voicemail. Respond the next morning: 'I saw you called. I'm available from 9-7 for work matters. How can I help?'"
        result="Over time, others learn your boundaries are real and adjust their expectations"
      />
    </div>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

interface BoundaryCardProps {
  title: string;
  description: string;
  examples: string[];
}

function BoundaryCard({ title, description, examples }: BoundaryCardProps) {
  return (
    <div className="boundary-card">
      <h3 className="boundary-title">{title}</h3>
      <p className="boundary-description">{description}</p>
      <div>
        <div className="boundary-examples-label">Examples:</div>
        {examples.map((example, index) => (
          <div key={index} className="boundary-example-item">
            <div className="boundary-example-bullet">•</div>
            <div className="boundary-example-text">{example}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface StepCardProps {
  number: string;
  title: string;
  description: string;
  example: string;
}

function StepCard({ number, title, description, example }: StepCardProps) {
  return (
    <div className="step-card">
      <div className="step-header">
        <div className="step-number">
          <div className="step-number-text">{number}</div>
        </div>
        <div className="step-header-content">
          <h3 className="step-title">{title}</h3>
          <p className="step-description">{description}</p>
        </div>
      </div>
      <div className="step-example">
        <div className="step-example-label">Example:</div>
        <div className="step-example-text">{example}</div>
      </div>
    </div>
  );
}

interface ScriptCardProps {
  situation: string;
  boundary: string;
}

function ScriptCard({ situation, boundary }: ScriptCardProps) {
  return (
    <div className="script-card">
      <div className="script-situation">{situation}</div>
      <div className="script-boundary">{boundary}</div>
    </div>
  );
}

function BoundaryExercise() {
  const [situation, setSituation] = useState('');
  const [boundary, setBoundary] = useState('');
  const [communication, setCommunication] = useState('');
  const [challenge, setChallenge] = useState('');

  return (
    <div className="exercise-card">
      <div className="exercise-section">
        <label className="exercise-label">1. What situation needs a boundary?</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., My friend keeps calling late at night when I'm trying to sleep"
          value={situation}
          onChange={(e) => setSituation(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">2. What is your boundary?</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., I won't answer calls after 10 PM"
          value={boundary}
          onChange={(e) => setBoundary(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">3. How will you communicate it?</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., 'I need to protect my sleep. I won't be available for calls after 10 PM. Let's find a better time to connect.'"
          value={communication}
          onChange={(e) => setCommunication(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">4. What challenge do you anticipate?</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., They might feel hurt or think I don't care about them"
          value={challenge}
          onChange={(e) => setChallenge(e.target.value)}
        />
      </div>
    </div>
  );
}

interface ChallengeCardProps {
  challenge: string;
  response: string;
}

function ChallengeCard({ challenge, response }: ChallengeCardProps) {
  return (
    <div className="challenge-card">
      <h3 className="challenge-text">{challenge}</h3>
      <div className="challenge-response">{response}</div>
    </div>
  );
}

interface EnforcementExampleProps {
  boundary: string;
  violation: string;
  enforcement: string;
  result: string;
}

function EnforcementExample({ boundary, violation, enforcement, result }: EnforcementExampleProps) {
  return (
    <div className="enforcement-card">
      <h3 className="enforcement-title">Enforcement Example</h3>
      <div className="enforcement-row">
        <div className="enforcement-label">Boundary:</div>
        <div className="enforcement-text">{boundary}</div>
      </div>
      <div className="enforcement-row">
        <div className="enforcement-label">Violation:</div>
        <div className="enforcement-text">{violation}</div>
      </div>
      <div className="enforcement-row">
        <div className="enforcement-label">Enforcement:</div>
        <div className="enforcement-text">{enforcement}</div>
      </div>
      <div className="enforcement-row">
        <div className="enforcement-label">Result:</div>
        <div className="enforcement-text enforcement-result">{result}</div>
      </div>
    </div>
  );
}
