import { useState } from 'react';
import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './Part2Content.css';

export function ChallengingMaladaptiveSchemas() {
  return (
    <div className="part2-content">
      <Section>
        <h2 className="section-title">Challenging Maladaptive Schemas</h2>
        <p className="paragraph">
          Once you&apos;ve identified your schemas, the real work begins: challenging and changing them. This isn&apos;t about positive thinking or forcing yourself to believe something different overnight. It&apos;s about gradually weakening old patterns and building new, healthier ones.
        </p>
      </Section>

      <HighlightBox title="⚡ Key Principle">
        <p>
          You can&apos;t just think your way out of schemas—you have to act your way out. New experiences create new neural pathways.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The 4-Step Challenge Process</h2>
        
        <StepCard
          number="1"
          title="Identify the Schema"
          description="Name the schema when it gets activated"
          example="'I notice my abandonment schema is triggered because my partner is working late.'"
        />
        
        <StepCard
          number="2"
          title="Examine the Evidence"
          description="Objectively look at facts that support and contradict the schema"
          example="'They've worked late before and always came home. They texted me their schedule. They're reliable.'"
        />
        
        <StepCard
          number="3"
          title="Generate Alternative Perspectives"
          description="What would be a more balanced, realistic view?"
          example="'Just because someone is busy doesn't mean they're abandoning me. Their work schedule isn't about me.'"
        />
        
        <StepCard
          number="4"
          title="Act Against the Schema"
          description="Do something that contradicts the schema"
          example="'Instead of checking my phone anxiously, I'll focus on my own activities and trust they'll reach out when they can.'"
        />
      </Section>

      <Section>
        <h2 className="section-title">Schema-Challenging Exercise</h2>
        <p className="paragraph">
          Practice the 4-step process with a current situation:
        </p>
      </Section>

      <SchemaChallengeExercise />

      <Section>
        <h2 className="section-title">Evidence Analysis</h2>
        <p className="paragraph">
          Schemas thrive on selective attention. Practice gathering evidence that contradicts your schemas:
        </p>
        
        <EvidenceExample
          schema="Failure Schema"
          belief="'I always fail at things I try'"
          contradictingEvidence={[
            'I learned to drive and passed my test',
            'I completed a difficult project at work last month',
            'I taught myself to cook several new recipes',
            'I maintained a friendship through a difficult time'
          ]}
        />
      </Section>

      <Section>
        <h2 className="section-title">Behavioral Experiments</h2>
        <p className="paragraph">
          The most powerful way to challenge schemas is through action. Design small experiments to test whether your schemas are accurate:
        </p>
        
        <ExperimentCard
          schema="Defectiveness"
          fear="'If I'm vulnerable, people will reject me'"
          experiment="Share something personal with a trusted friend"
          prediction="'They'll think less of me or pull away'"
          actualOutcome="'They responded with empathy and shared something vulnerable too'"
        />
        
        <ExperimentCard
          schema="Unrelenting Standards"
          fear="'If I don't do everything perfectly, it's worthless'"
          experiment="Intentionally submit work that's 'good enough' rather than perfect"
          prediction="'People will think I'm incompetent or lazy'"
          actualOutcome="'No one noticed the minor imperfections I stressed over. The work was well-received.'"
        />
      </Section>

      <HighlightBox title="🌱 Growth Takes Time">
        <p>
          Schemas developed over years or decades. They won&apos;t change overnight. Each time you challenge a schema, you weaken it slightly. Consistency is more important than intensity.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Developing a Healthier Schema</h2>
        <p className="paragraph">
          As you weaken old schemas, consciously build new ones:
        </p>
        
        <SchemaTransformation
          old="Defectiveness: 'I'm fundamentally flawed'"
          newSchema="Worthiness: 'I'm imperfect and still deserving of love and connection'"
        />
        
        <SchemaTransformation
          old="Failure: 'I can't succeed at difficult things'"
          newSchema="Growth: 'I can learn and improve with effort and practice'"
        />
        
        <SchemaTransformation
          old="Abandonment: 'People will always leave me'"
          newSchema="Trust: 'Some relationships end, and some endure. I can handle both.'"
        />
        
        <SchemaTransformation
          old="Unrelenting Standards: 'I must be perfect to be acceptable'"
          newSchema="Balance: 'My worth isn't determined by my achievements. I can be good enough.'"
        />
      </Section>

      <Section>
        <h2 className="section-title">Daily Practice</h2>
        <p className="paragraph">
          Each day, commit to one small action that contradicts your schema. Track your experiments and notice how your emotional response changes over time.
        </p>
      </Section>
    </div>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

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

function SchemaChallengeExercise() {
  const [schema, setSchema] = useState('');
  const [evidence, setEvidence] = useState('');
  const [alternative, setAlternative] = useState('');
  const [action, setAction] = useState('');

  return (
    <div className="exercise-card">
      <div className="exercise-section">
        <label className="exercise-label">Step 1: Identify the Schema</label>
        <textarea
          className="exercise-input"
          placeholder="What schema is active right now?"
          value={schema}
          onChange={(e) => setSchema(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">Step 2: Examine the Evidence</label>
        <textarea
          className="exercise-input"
          placeholder="What facts contradict this schema?"
          value={evidence}
          onChange={(e) => setEvidence(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">Step 3: Alternative Perspective</label>
        <textarea
          className="exercise-input"
          placeholder="What's a more balanced view?"
          value={alternative}
          onChange={(e) => setAlternative(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">Step 4: Action Against Schema</label>
        <textarea
          className="exercise-input"
          placeholder="What will you do differently?"
          value={action}
          onChange={(e) => setAction(e.target.value)}
        />
      </div>
    </div>
  );
}

interface EvidenceExampleProps {
  schema: string;
  belief: string;
  contradictingEvidence: string[];
}

function EvidenceExample({ schema, belief, contradictingEvidence }: EvidenceExampleProps) {
  return (
    <div className="evidence-card">
      <h3 className="evidence-schema">{schema}</h3>
      <p className="evidence-belief">{belief}</p>
      <div className="evidence-label">Contradicting Evidence:</div>
      {contradictingEvidence.map((evidence, index) => (
        <div key={index} className="evidence-item">
          <div className="evidence-check">✓</div>
          <div className="evidence-text">{evidence}</div>
        </div>
      ))}
    </div>
  );
}

interface ExperimentCardProps {
  schema: string;
  fear: string;
  experiment: string;
  prediction: string;
  actualOutcome: string;
}

function ExperimentCard({ schema, fear, experiment, prediction, actualOutcome }: ExperimentCardProps) {
  return (
    <div className="experiment-card">
      <h3 className="experiment-schema">{schema}</h3>
      <div className="experiment-row">
        <div className="experiment-label">Fear:</div>
        <div className="experiment-text">{fear}</div>
      </div>
      <div className="experiment-row">
        <div className="experiment-label">Experiment:</div>
        <div className="experiment-text">{experiment}</div>
      </div>
      <div className="experiment-row">
        <div className="experiment-label">Prediction:</div>
        <div className="experiment-text">{prediction}</div>
      </div>
      <div className="experiment-row">
        <div className="experiment-label">Actual:</div>
        <div className="experiment-text experiment-actual">{actualOutcome}</div>
      </div>
    </div>
  );
}

interface SchemaTransformationProps {
  old: string;
  newSchema: string;
}

function SchemaTransformation({ old, newSchema }: SchemaTransformationProps) {
  return (
    <div className="transform-card">
      <div className="transform-row">
        <div className="old-indicator" />
        <div className="transform-text">{old}</div>
      </div>
      <div className="transform-arrow">→</div>
      <div className="transform-row">
        <div className="new-indicator" />
        <div className="transform-text transform-new">{newSchema}</div>
      </div>
    </div>
  );
}
