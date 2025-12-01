import { useState } from 'react';
import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './Part2Content.css';

export function IdentifyingYourOwnSchemas() {
  return (
    <div className="part2-content">
      <Section>
        <h2 className="section-title">Identifying Your Own Schemas</h2>
        <p className="paragraph">
          Recognizing your schemas requires honest self-reflection. These patterns often feel so true that we don&apos;t question them—they&apos;re just &quot;the way things are.&quot; But with awareness, you can start to see them for what they really are: learned patterns, not immutable truths.
        </p>
      </Section>

      <HighlightBox title="🔍 Recognition Strategy">
        <p>
          Pay attention to moments when you have a strong emotional reaction. Underneath intense feelings often lies an activated schema.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Self-Assessment Questions</h2>
        <p className="paragraph">
          Reflect on these questions to identify your schemas:
        </p>
        
        <ReflectionCard
          icon="💭"
          question="What negative beliefs about yourself feel most true?"
          prompt="Even if logically you know they're not accurate, what do you believe deep down?"
        />
        
        <ReflectionCard
          icon="😢"
          question="What situations consistently trigger strong negative emotions?"
          prompt="When do you feel most anxious, ashamed, or inadequate?"
        />
        
        <ReflectionCard
          icon="🔄"
          question="What patterns keep repeating in your relationships or career?"
          prompt="Do you notice the same problems arising in different contexts?"
        />
        
        <ReflectionCard
          icon="👶"
          question="What messages did you receive growing up?"
          prompt="What did you learn about your worth, abilities, or what you could expect from others?"
        />
        
        <ReflectionCard
          icon="🎭"
          question="What behaviors do you use to cope or protect yourself?"
          prompt="Do you avoid, people-please, overwork, or withdraw when triggered?"
        />
      </Section>

      <Section>
        <h2 className="section-title">Schema Identification Exercise</h2>
        <p className="paragraph">
          Think of a recent situation where you felt strong negative emotions. Use this framework to uncover the underlying schema:
        </p>
      </Section>

      <SchemaIdentificationExercise />

      <HighlightBox title="✨ Remember">
        <p>
          Identifying schemas is not about blame or dwelling on the past. It&apos;s about understanding the patterns so you can consciously choose different responses.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Common Triggers for Each Schema</h2>
        
        <TriggerCard
          schema="Abandonment"
          triggers={[
            'Someone cancels plans or seems distant',
            'A relationship feels uncertain or unstable',
            'Fear of being alone or rejected'
          ]}
        />
        
        <TriggerCard
          schema="Defectiveness"
          triggers={[
            'Receiving criticism or negative feedback',
            'Being in new social situations',
            'Feeling exposed or vulnerable'
          ]}
        />
        
        <TriggerCard
          schema="Failure"
          triggers={[
            'Starting new projects or challenges',
            'Comparing yourself to others',
            'Making mistakes or facing setbacks'
          ]}
        />
        
        <TriggerCard
          schema="Unrelenting Standards"
          triggers={[
            'Not meeting self-imposed expectations',
            'Seeing others accomplish things easily',
            'Having downtime or rest'
          ]}
        />
      </Section>
    </div>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

interface ReflectionCardProps {
  icon: string;
  question: string;
  prompt: string;
}

function ReflectionCard({ icon, question, prompt }: ReflectionCardProps) {
  return (
    <div className="reflection-card">
      <div className="reflection-icon">{icon}</div>
      <div className="reflection-content">
        <h3 className="reflection-question">{question}</h3>
        <p className="reflection-prompt">{prompt}</p>
      </div>
    </div>
  );
}

function SchemaIdentificationExercise() {
  const [situation, setSituation] = useState('');
  const [feeling, setFeeling] = useState('');
  const [thought, setThought] = useState('');
  const [pattern, setPattern] = useState('');

  return (
    <div className="exercise-card">
      <div className="exercise-section">
        <label className="exercise-label">1. What happened? (Describe the situation)</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., My friend didn't reply to my text for a day"
          value={situation}
          onChange={(e) => setSituation(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">2. How did I feel?</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., Anxious, hurt, worried"
          value={feeling}
          onChange={(e) => setFeeling(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">3. What thought went through my mind?</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., They don't care about me anymore"
          value={thought}
          onChange={(e) => setThought(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">4. What deeper belief might this reveal?</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., People always abandon me eventually"
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
        />
      </div>
    </div>
  );
}

interface TriggerCardProps {
  schema: string;
  triggers: string[];
}

function TriggerCard({ schema, triggers }: TriggerCardProps) {
  return (
    <div className="trigger-card">
      <h3 className="trigger-schema">{schema} Schema</h3>
      {triggers.map((trigger, index) => (
        <div key={index} className="trigger-item">
          <div className="trigger-bullet">•</div>
          <div className="trigger-text">{trigger}</div>
        </div>
      ))}
    </div>
  );
}
