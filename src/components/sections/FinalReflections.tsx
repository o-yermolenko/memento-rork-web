import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './FinalReflections.css';

export function FinalReflections() {
  return (
    <div className="final-reflections-content">
      <Section>
        <h2 className="section-title">Final Reflections</h2>
        <p className="paragraph">
          You&apos;ve journeyed through the science of habit formation, explored productivity strategies, and created an action plan for your goals. Before moving forward, it&apos;s essential to pause and reflect. Reflection isn&apos;t passive—it&apos;s an active process that transforms experience into insight and insight into lasting change.
        </p>
        <p className="paragraph">
          This moment of reflection is where the real integration happens. The concepts you&apos;ve learned become yours when you examine how they connect to your life, your challenges, and your aspirations. Take your time with these exercises—they&apos;re designed to deepen your understanding and strengthen your commitment.
        </p>
      </Section>

      <HighlightBox title="🔮 Key Insight">
        <p>
          Knowledge without reflection is like seeds without water—it has potential but won&apos;t grow. The act of reflecting on what you&apos;ve learned activates deeper neural pathways, strengthening memory and increasing the likelihood that insights translate into action. This is where transformation begins.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Why Reflection Matters</h2>
        <p className="paragraph">
          Reflection serves as the bridge between learning and doing:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">🧠</span>
            <div>
              <strong>Consolidates learning:</strong> Reflecting on new information helps transfer it from short-term to long-term memory, making it accessible when you need it
            </div>
          </li>
          <li>
            <span className="icon">🔗</span>
            <div>
              <strong>Creates connections:</strong> Reflection reveals how concepts relate to each other and to your personal experience, building a web of understanding
            </div>
          </li>
          <li>
            <span className="icon">🎯</span>
            <div>
              <strong>Personalizes insights:</strong> Generic advice becomes personal wisdom when you reflect on how it applies to your unique situation
            </div>
          </li>
          <li>
            <span className="icon">⚡</span>
            <div>
              <strong>Increases commitment:</strong> Articulating what you&apos;ve learned and why it matters strengthens your motivation to act
            </div>
          </li>
        </ul>
      </Section>

      <Section>
        <h2 className="section-title">Reflecting on Your Learning Journey</h2>
        <p className="paragraph">
          Consider what you&apos;ve discovered about yourself and your approach to productivity, goals, and personal growth:
        </p>
      </Section>

      <ReflectionPromptCard
        category="Most Impactful Insights"
        prompts={[
          'What was the most surprising thing you learned in this course?',
          'Which concept or strategy resonated with you the most? Why?',
          'What did you learn that challenged your previous assumptions?',
          'What insight do you wish you had known years ago?'
        ]}
        placeholder="Reflect on the ideas that had the biggest impact on your thinking..."
      />

      <ReflectionPromptCard
        category="Self-Discovery"
        prompts={[
          'What patterns in your behavior did you become aware of?',
          'What beliefs about yourself or productivity did you reconsider?',
          'What strengths did you recognize that you hadn\'t fully appreciated?',
          'What obstacles or habits did you identify as holding you back?'
        ]}
        placeholder="Explore what you discovered about yourself..."
      />

      <ReflectionPromptCard
        category="Emotional Journey"
        prompts={[
          'What emotions came up as you worked through this material?',
          'Was there anything that felt uncomfortable or challenging to confront?',
          'What gave you hope or motivation as you learned?',
          'How has your relationship with yourself shifted, if at all?'
        ]}
        placeholder="Reflect on your emotional experience throughout this course..."
      />

      <Section>
        <h2 className="section-title">Connecting Learning to Life</h2>
        <p className="paragraph">
          The value of learning is measured by its application. Consider how what you&apos;ve learned connects to the real circumstances of your life:
        </p>
      </Section>

      <ConnectionCard
        area="Work & Career"
        questions={[
          'How can these strategies improve your professional performance?',
          'What work habits would benefit most from what you\'ve learned?',
          'How might your career trajectory change if you apply these insights?'
        ]}
        placeholder="Describe how you'll apply what you learned to your work life..."
      />

      <ConnectionCard
        area="Relationships"
        questions={[
          'How might these insights improve your relationships?',
          'What impact could better self-regulation have on your connections with others?',
          'How can you be more present and engaged with people who matter?'
        ]}
        placeholder="Consider how your relationships might benefit..."
      />

      <ConnectionCard
        area="Health & Wellbeing"
        questions={[
          'How can these habits and strategies support your physical health?',
          'What mental health benefits might come from implementing these practices?',
          'How will reducing stress and building better habits affect your overall wellbeing?'
        ]}
        placeholder="Reflect on the health implications of what you've learned..."
      />

      <ConnectionCard
        area="Personal Growth"
        questions={[
          'How does this learning fit into your broader journey of personal development?',
          'What kind of person do you want to become, and how does this help?',
          'What legacy do you want to create, and how do these insights support that?'
        ]}
        placeholder="Connect this to your larger personal growth journey..."
      />

      <HighlightBox title="🌱 Integration Principle">
        <p>
          The most transformative insights are those you connect to multiple areas of your life. When you can see how a single concept—like emotional regulation or habit formation—applies to work, relationships, health, and personal growth, it becomes a lens through which you view everything.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Identifying Your Key Takeaways</h2>
        <p className="paragraph">
          From everything you&apos;ve learned, distill the most essential insights that will guide you going forward:
        </p>
      </Section>

      <KeyTakeawayExercise />

      <Section>
        <h2 className="section-title">Acknowledging Your Growth</h2>
        <p className="paragraph">
          Growth often happens gradually, making it easy to overlook. Take a moment to acknowledge how you&apos;ve already changed:
        </p>
      </Section>

      <GrowthAcknowledgmentCard
        aspect="Awareness"
        description="You now see things you didn't see before"
        examples={[
          'Patterns in your behavior and habits',
          'Triggers that lead to unproductive responses',
          'The connection between environment and performance',
          'How your mindset shapes your outcomes'
        ]}
      />

      <GrowthAcknowledgmentCard
        aspect="Understanding"
        description="You understand why things happen the way they do"
        examples={[
          'The neuroscience behind habit formation',
          'Why willpower alone isn\'t enough',
          'How emotional regulation affects decision-making',
          'The role of systems over goals'
        ]}
      />

      <GrowthAcknowledgmentCard
        aspect="Tools"
        description="You have practical tools you didn't have before"
        examples={[
          'Strategies for building and breaking habits',
          'Techniques for emotional regulation',
          'Methods for enhancing focus and reducing distraction',
          'Frameworks for setting and achieving meaningful goals'
        ]}
      />

      <GrowthAcknowledgmentCard
        aspect="Commitment"
        description="You've made commitments you hadn't made before"
        examples={[
          'An action plan with specific steps',
          'Boundaries around digital distraction',
          'Habits you\'re committed to building',
          'Goals that genuinely matter to you'
        ]}
      />

      <Section>
        <h2 className="section-title">Honest Self-Assessment</h2>
        <p className="paragraph">
          Progress requires honesty. Assess where you stand after completing this material:
        </p>
      </Section>

      <SelfAssessmentCard
        area="Confidence in My Goals"
        question="How confident do you feel about the goals you've set?"
        lowLabel="Uncertain—still figuring out what I really want"
        highLabel="Very confident—I know exactly what I'm working toward"
      />

      <SelfAssessmentCard
        area="Clarity of Action Plan"
        question="How clear is your plan for achieving your goals?"
        lowLabel="Vague—I have general ideas but no specific steps"
        highLabel="Crystal clear—I know exactly what to do and when"
      />

      <SelfAssessmentCard
        area="Commitment Level"
        question="How committed are you to following through?"
        lowLabel="Hesitant—I might try some things but not sure I'll stick with them"
        highLabel="Fully committed—I'm ready to do whatever it takes"
      />

      <SelfAssessmentCard
        area="Preparedness for Obstacles"
        question="How prepared do you feel to handle setbacks and challenges?"
        lowLabel="Unprepared—I'll probably get derailed easily"
        highLabel="Very prepared—I have strategies for when things get hard"
      />

      <SelfAssessmentCard
        area="Belief in Change"
        question="How much do you believe you can actually change?"
        lowLabel="Skeptical—I've tried before and it hasn't worked"
        highLabel="Confident—I know change is possible and I'm ready"
      />

      <HighlightBox title="💡 Assessment Insight">
        <p>
          Lower scores in any area aren&apos;t failures—they&apos;re opportunities. If your confidence is low, revisit the relevant sections. If your plan is vague, refine it. If commitment is wavering, reconnect with your &quot;why.&quot; Use this assessment as a compass, not a judgment.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Gratitude for the Journey</h2>
        <p className="paragraph">
          Gratitude isn&apos;t just feel-good advice—it&apos;s neurologically powerful. Acknowledging what you&apos;re grateful for activates reward circuits and strengthens positive pathways in your brain:
        </p>
      </Section>

      <GratitudeReflectionExercise />

      <Section>
        <h2 className="section-title">Letter to Your Future Self</h2>
        <p className="paragraph">
          Write a letter to yourself to be read 6 months from now. Include your hopes, commitments, and reminders of what matters most:
        </p>
      </Section>

      <FutureLetterExercise />

      <Section>
        <h2 className="section-title">Final Commitment</h2>
        <p className="paragraph">
          Before moving to the conclusion of this journey, make a final commitment to yourself. What will you do differently as a result of what you&apos;ve learned?
        </p>
      </Section>

      <FinalCommitmentExercise />

      <HighlightBox title="🎯 Final Truth">
        <p>
          Reflection is not the end—it&apos;s the beginning of integration. The insights you&apos;ve captured here will continue to unfold as you apply them in your life. Return to these reflections when you need grounding, when motivation wavers, or when you want to remember why you started this journey in the first place.
        </p>
      </HighlightBox>
    </div>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

interface ReflectionPromptCardProps {
  category: string;
  prompts: string[];
  placeholder: string;
}

function ReflectionPromptCard({ category, prompts, placeholder }: ReflectionPromptCardProps) {
  return (
    <div className="reflection-prompt-card">
      <h3 className="reflection-prompt-category">{category}</h3>
      <div className="reflection-prompts">
        {prompts.map((prompt, index) => (
          <div key={index} className="reflection-prompt-item">
            <span className="reflection-prompt-bullet">•</span>
            <span className="reflection-prompt-text">{prompt}</span>
          </div>
        ))}
      </div>
      <textarea
        className="reflection-input"
        placeholder={placeholder}
      />
    </div>
  );
}

interface ConnectionCardProps {
  area: string;
  questions: string[];
  placeholder: string;
}

function ConnectionCard({ area, questions, placeholder }: ConnectionCardProps) {
  return (
    <div className="connection-card">
      <h3 className="connection-area">{area}</h3>
      <div className="connection-questions">
        {questions.map((question, index) => (
          <div key={index} className="connection-question-item">
            <span className="connection-question-bullet">→</span>
            <span className="connection-question-text">{question}</span>
          </div>
        ))}
      </div>
      <textarea
        className="connection-input"
        placeholder={placeholder}
      />
    </div>
  );
}

function KeyTakeawayExercise() {
  return (
    <div className="takeaway-card">
      <h3 className="takeaway-title">My Top 5 Takeaways</h3>
      <p className="takeaway-instruction">Write down the five most important insights you&apos;re taking from this course:</p>
      
      {[1, 2, 3, 4, 5].map((num) => (
        <div key={num} className="takeaway-item">
          <div className="takeaway-number">{num}</div>
          <textarea
            className="takeaway-input"
            placeholder={`Takeaway #${num}...`}
          />
        </div>
      ))}
    </div>
  );
}

interface GrowthAcknowledgmentCardProps {
  aspect: string;
  description: string;
  examples: string[];
}

function GrowthAcknowledgmentCard({ aspect, description, examples }: GrowthAcknowledgmentCardProps) {
  return (
    <div className="growth-card">
      <div className="growth-header">
        <h3 className="growth-aspect">{aspect}</h3>
        <p className="growth-description">{description}</p>
      </div>
      <div className="growth-examples">
        {examples.map((example, index) => (
          <div key={index} className="growth-example-item">
            <span className="growth-example-check">✓</span>
            <span className="growth-example-text">{example}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface SelfAssessmentCardProps {
  area: string;
  question: string;
  lowLabel: string;
  highLabel: string;
}

function SelfAssessmentCard({ area, question, lowLabel, highLabel }: SelfAssessmentCardProps) {
  return (
    <div className="assessment-card">
      <h3 className="assessment-area">{area}</h3>
      <p className="assessment-question">{question}</p>
      <div className="assessment-scale">
        <div className="assessment-labels">
          <span className="assessment-label-low">1</span>
          <span className="assessment-label-mid">5</span>
          <span className="assessment-label-high">10</span>
        </div>
        <input type="range" min="1" max="10" defaultValue="5" className="assessment-slider" />
        <div className="assessment-descriptions">
          <span className="assessment-desc-low">{lowLabel}</span>
          <span className="assessment-desc-high">{highLabel}</span>
        </div>
      </div>
    </div>
  );
}

function GratitudeReflectionExercise() {
  return (
    <div className="gratitude-card">
      <h3 className="gratitude-title">Gratitude Reflection</h3>
      
      <div className="gratitude-section">
        <label className="gratitude-label">I&apos;m grateful for this opportunity to learn because...</label>
        <textarea
          className="gratitude-input"
          placeholder="What does having access to this learning mean to you?"
        />
      </div>

      <div className="gratitude-section">
        <label className="gratitude-label">I&apos;m grateful for the challenges I&apos;ve faced because...</label>
        <textarea
          className="gratitude-input"
          placeholder="How have your struggles shaped and prepared you?"
        />
      </div>

      <div className="gratitude-section">
        <label className="gratitude-label">I&apos;m grateful for my commitment to growth because...</label>
        <textarea
          className="gratitude-input"
          placeholder="What does it say about you that you've done this work?"
        />
      </div>
    </div>
  );
}

function FutureLetterExercise() {
  return (
    <div className="letter-card">
      <h3 className="letter-title">Letter to Future Me</h3>
      <p className="letter-instruction">Write to yourself 6 months from now. Include what you hope you&apos;ve accomplished, what you want to remember, and encouragement for when things are hard.</p>
      
      <div className="letter-date">
        <span className="letter-date-label">Dear Future Me on</span>
        <input type="date" className="letter-date-input" />
      </div>
      
      <textarea
        className="letter-input"
        placeholder="Start writing your letter here... What do you want your future self to remember? What encouragement would help when times are tough? What accomplishments do you hope to have achieved?"
      />
    </div>
  );
}

function FinalCommitmentExercise() {
  return (
    <div className="final-commitment-card">
      <h3 className="final-commitment-title">My Final Commitment</h3>
      
      <div className="final-commitment-section">
        <label className="final-commitment-label">I commit to these daily practices:</label>
        <textarea
          className="final-commitment-input"
          placeholder="What will you do every day?"
        />
      </div>

      <div className="final-commitment-section">
        <label className="final-commitment-label">I commit to these weekly practices:</label>
        <textarea
          className="final-commitment-input"
          placeholder="What will you do every week?"
        />
      </div>

      <div className="final-commitment-section">
        <label className="final-commitment-label">When I struggle, I will:</label>
        <textarea
          className="final-commitment-input"
          placeholder="What's your plan for difficult moments?"
        />
      </div>

      <div className="final-commitment-section">
        <label className="final-commitment-label">I will know I&apos;m succeeding when:</label>
        <textarea
          className="final-commitment-input"
          placeholder="What does success look like for you?"
        />
      </div>

      <div className="final-commitment-signature">
        <label className="signature-label">Signed:</label>
        <input type="text" className="signature-input" placeholder="Your name" />
        <label className="date-label">Date:</label>
        <input type="date" className="date-input" />
      </div>
    </div>
  );
}

