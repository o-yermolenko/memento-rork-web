import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './Part2Content.css';

export function WhatAreMaladaptiveSchemas() {
  return (
    <div className="part2-content">
      <Section>
        <h2 className="section-title">What Are Maladaptive Schemas?</h2>
        <p className="paragraph">
          Schemas are deeply ingrained patterns of thought and belief that shape how we see ourselves, others, and the world. They form early in life, often in childhood, based on our experiences and relationships.
        </p>
        <p className="paragraph">
          Maladaptive schemas are the unhelpful ones—core beliefs that may have been protective once but now limit your potential and keep you stuck in unhelpful patterns.
        </p>
      </Section>

      <HighlightBox title="🧠 Key Insight">
        <p>
          Schemas aren&apos;t just thoughts—they&apos;re like operating systems running in the background, influencing your decisions, emotions, and behaviors without you realizing it.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Common Maladaptive Schemas</h2>
        <p className="paragraph">
          Understanding these patterns is the first step to changing them:
        </p>
        
        <SchemaCard
          title="Abandonment/Instability"
          description="The belief that people you care about will leave you or be unpredictable"
          example="'Everyone eventually leaves me. I can't trust anyone to stay.'"
        />
        
        <SchemaCard
          title="Defectiveness/Shame"
          description="The belief that you are fundamentally flawed or unworthy of love"
          example="'If people really knew me, they wouldn't want to be around me.'"
        />
        
        <SchemaCard
          title="Failure"
          description="The belief that you are inadequate and will inevitably fail"
          example="'I'm not as capable as others. I'll never achieve what I want.'"
        />
        
        <SchemaCard
          title="Unrelenting Standards"
          description="The belief that you must meet extremely high standards or face criticism"
          example="'Nothing I do is ever good enough. I have to be perfect.'"
        />
        
        <SchemaCard
          title="Self-Sacrifice"
          description="Excessive focus on meeting others' needs at the expense of your own"
          example="'My needs don't matter as much as others'. I have to put everyone first.'"
        />
      </Section>

      <Section>
        <h2 className="section-title">How Schemas Develop</h2>
        <p className="paragraph">
          Schemas typically form when core emotional needs aren&apos;t met in childhood:
        </p>
        <ul className="feature-list">
          <li>
            <span className="icon">💔</span>
            <div>
              <strong>Security and safety:</strong> Growing up in an unstable or unpredictable environment
            </div>
          </li>
          <li>
            <span className="icon">🤗</span>
            <div>
              <strong>Connection and acceptance:</strong> Experiencing rejection or harsh criticism
            </div>
          </li>
          <li>
            <span className="icon">🎯</span>
            <div>
              <strong>Autonomy and competence:</strong> Being overprotected or having abilities dismissed
            </div>
          </li>
          <li>
            <span className="icon">✨</span>
            <div>
              <strong>Self-expression:</strong> Having feelings or needs invalidated or ignored
            </div>
          </li>
        </ul>
      </Section>

      <HighlightBox title="💡 Important Note">
        <p>
          Having these schemas doesn&apos;t mean your childhood was terrible or that anyone did something wrong. Even loving, well-meaning parents can inadvertently contribute to schema development.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Why Schemas Persist</h2>
        <p className="paragraph">
          Schemas are self-perpetuating. Once formed, they:
        </p>
        <ol className="numbered-list">
          <li>
            <strong>Filter what you notice:</strong> You pay attention to evidence that confirms the schema
          </li>
          <li>
            <strong>Distort interpretation:</strong> Neutral events get interpreted through the schema&apos;s lens
          </li>
          <li>
            <strong>Drive behavior:</strong> You act in ways that actually reinforce the schema
          </li>
        </ol>
      </Section>

      <ExampleCycle
        schema="Defectiveness"
        perception="Someone doesn't text back quickly → 'They must think I'm boring'"
        behavior="Withdraw and stop reaching out to friends"
        outcome="Friendships fade, confirming 'People don't want to be around me'"
      />
    </div>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

interface SchemaCardProps {
  title: string;
  description: string;
  example: string;
}

function SchemaCard({ title, description, example }: SchemaCardProps) {
  return (
    <div className="schema-card">
      <h3 className="schema-title">{title}</h3>
      <p className="schema-description">{description}</p>
      <div className="example-box">
        <div className="example-label">Common thought:</div>
        <div className="example-text">{example}</div>
      </div>
    </div>
  );
}

interface ExampleCycleProps {
  schema: string;
  perception: string;
  behavior: string;
  outcome: string;
}

function ExampleCycle({ schema, perception, behavior, outcome }: ExampleCycleProps) {
  return (
    <div className="cycle-card">
      <h3 className="cycle-title">Example: {schema} Schema Cycle</h3>
      <div className="cycle-step">
        <div className="cycle-step-number">1</div>
        <div className="cycle-step-content">
          <div className="cycle-step-title">Perception</div>
          <div className="cycle-step-text">{perception}</div>
        </div>
      </div>
      <div className="cycle-arrow">↓</div>
      <div className="cycle-step">
        <div className="cycle-step-number">2</div>
        <div className="cycle-step-content">
          <div className="cycle-step-title">Behavior</div>
          <div className="cycle-step-text">{behavior}</div>
        </div>
      </div>
      <div className="cycle-arrow">↓</div>
      <div className="cycle-step">
        <div className="cycle-step-number">3</div>
        <div className="cycle-step-content">
          <div className="cycle-step-title">Outcome</div>
          <div className="cycle-step-text">{outcome}</div>
        </div>
      </div>
    </div>
  );
}
