import { useState } from 'react';
import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import { ThoughtEntryTable } from '../ThoughtEntryTable';
import './Part1Content.css';
export function PositiveSelfTalk() {
  return (
    <div className="part1-content">
      <Section>
        <h2 className="section-title">The Power of Positive Self-Talk</h2>
        <p className="paragraph">
          The way we speak to ourselves shapes our reality. Every thought creates a cascade of emotions, behaviors, and outcomes. Negative self-talk can become a self-fulfilling prophecy—limiting your potential, eroding your confidence, and keeping you trapped in destructive patterns.
        </p>
        <p className="paragraph">
          Positive self-talk isn't about denial, toxic positivity, or pretending problems don't exist. It's about speaking to yourself with the same compassion, realism, and encouragement you'd offer to someone you care about deeply.
        </p>
      </Section>

      <HighlightBox title="💭 Key Insight">
        <p>
          Your thoughts are not facts—they are interpretations. They can be observed, questioned, and changed. The voice in your head is not the truth; it's just one perspective, and you have the power to choose a different one.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Why Self-Talk Matters</h2>
        <p className="paragraph">
          Your inner dialogue impacts every aspect of your life:
        </p>
        <ul className="feature-list">
          <li>
            <span className="icon">🧠</span>
            <div>
              <strong>Mental health:</strong> Negative self-talk is linked to depression, anxiety, and low self-esteem
            </div>
          </li>
          <li>
            <span className="icon">🎯</span>
            <div>
              <strong>Performance:</strong> How you talk to yourself before and during tasks affects your outcomes
            </div>
          </li>
          <li>
            <span className="icon">💪</span>
            <div>
              <strong>Resilience:</strong> Positive self-talk helps you bounce back from setbacks faster
            </div>
          </li>
          <li>
            <span className="icon">❤️</span>
            <div>
              <strong>Relationships:</strong> How you speak to yourself influences how you relate to others
            </div>
          </li>
          <li>
            <span className="icon">🌟</span>
            <div>
              <strong>Identity:</strong> Your self-talk shapes who you believe you are and what you're capable of
            </div>
          </li>
        </ul>
      </Section>

      <Section>
        <h2 className="section-title">The Inner Critic vs. The Inner Coach</h2>
        <p className="paragraph">
          We all have two voices inside our heads. Learning to recognize and shift between them is transformative:
        </p>
        
        <InnerVoiceComparison
          critic="You're so stupid. Why can't you get this right?"
          coach="This is challenging, but I'm learning. What can I try differently?"
        />
        
        <InnerVoiceComparison
          critic="I'm a complete failure. I mess everything up."
          coach="I made a mistake. That doesn't define me. What can I learn from this?"
        />
        
        <InnerVoiceComparison
          critic="Everyone else is better than me. I'll never measure up."
          coach="Everyone's on their own path. I'm making progress in my own way."
        />
        
        <InnerVoiceComparison
          critic="I should just give up. There's no point in trying."
          coach="This is hard, and that's okay. Small steps forward still count."
        />
      </Section>

      <HighlightBox title="🔍 Notice the Difference">
        <p>
          The Inner Critic is harsh, absolute, and focused on what's wrong. The Inner Coach is kind, realistic, and focused on growth. Both are trying to help you, but only one actually does.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Common Types of Negative Self-Talk</h2>
        <p className="paragraph">
          Recognizing these patterns is the first step to changing them:
        </p>
        
        <NegativeTalkTypeCard
          type="Catastrophizing"
          description="Assuming the worst possible outcome will happen"
          example="'I made one mistake, so they'll definitely fire me'"
          reframe="'I made a mistake. I'll learn from it and move forward. One error doesn't mean disaster.'"
        />
        
        <NegativeTalkTypeCard
          type="All-or-Nothing Thinking"
          description="Seeing things in black and white with no middle ground"
          example="'If I can't do it perfectly, there's no point in trying'"
          reframe="'Progress is more important than perfection. Every step forward counts.'"
        />
        
        <NegativeTalkTypeCard
          type="Overgeneralization"
          description="Drawing broad conclusions from single events"
          example="'I failed once, so I always fail at everything'"
          reframe="'This didn't work out, but that doesn't define all my experiences. I've succeeded before.'"
        />
        
        <NegativeTalkTypeCard
          type="Mind Reading"
          description="Assuming you know what others are thinking (usually negative)"
          example="'They think I'm incompetent and don't like me'"
          reframe="'I don't know what they're thinking. I'll focus on what I can control—my own actions.'"
        />
        
        <NegativeTalkTypeCard
          type="Personalization"
          description="Blaming yourself for things outside your control"
          example="'The project failed because I'm not good enough'"
          reframe="'Many factors contributed to this outcome. I did my part, and I can learn from the experience.'"
        />
        
        <NegativeTalkTypeCard
          type="Should Statements"
          description="Pressuring yourself with rigid rules about how you 'should' be"
          example="'I should be further ahead by now. I should be better at this'"
          reframe="'I'm where I am, and that's okay. I'm doing the best I can with what I have.'"
        />
      </Section>

      <Section>
        <h2 className="section-title">The Reframing Process</h2>
        <p className="paragraph">
          Use these four steps to transform negative self-talk:
        </p>
        
        <ReframingStepCard
          number="1"
          title="Catch It"
          description="Notice the negative thought without judgment"
          example="'I notice I'm telling myself I'm not good enough'"
        />
        
        <ReframingStepCard
          number="2"
          title="Challenge It"
          description="Question whether the thought is actually true"
          example="'Is that really true? What evidence contradicts this? Would I say this to a friend?'"
        />
        
        <ReframingStepCard
          number="3"
          title="Change It"
          description="Reframe the thought into something more balanced and realistic"
          example="'I'm still learning and growing. I have strengths and areas to develop—that's human.'"
        />
        
        <ReframingStepCard
          number="4"
          title="Commit To It"
          description="Repeat the new thought consistently until it becomes natural"
          example="Practice the reframed thought daily until your brain creates a new neural pathway"
        />
      </Section>

      <Section>
        <h2 className="section-title">Powerful Reframing Examples</h2>
        <p className="paragraph">
          See how small shifts in language create big shifts in mindset:
        </p>
        
        <ExampleThought
          negative="I'm terrible at this and I'll never get better"
          positive="I'm still learning, and every mistake helps me improve"
        />
        <ExampleThought
          negative="Everyone else is doing better than me"
          positive="Everyone has their own journey, and I'm making progress at my own pace"
        />
        <ExampleThought
          negative="I always mess things up"
          positive="I've faced challenges before and found ways to overcome them"
        />
        <ExampleThought
          negative="I can't handle this—it's too hard"
          positive="This is challenging, and I'm capable of working through difficult things"
        />
        <ExampleThought
          negative="They probably think I'm incompetent"
          positive="I can't read minds. I'll focus on doing my best work"
        />
        <ExampleThought
          negative="If I fail, it proves I'm not good enough"
          positive="Failure is feedback, not a verdict on my worth"
        />
      </Section>

      <HighlightBox title="💡 Pro Tip">
        <p>
          The goal isn't to eliminate all negative thoughts—that's impossible. The goal is to notice them, question them, and choose a more helpful perspective. Over time, this becomes automatic.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Evidence Gathering Exercise</h2>
        <p className="paragraph">
          Negative self-talk thrives on selective attention. Combat it by actively gathering evidence of your capabilities:
        </p>
        <EvidenceGatheringCard />
      </Section>

      <Section>
        <h2 className="section-title">Practice Exercise: Transform Your Self-Talk</h2>
        <p className="paragraph">
          Use the interactive tool below to practice catching, challenging, and changing your negative thoughts:
        </p>
        <ThoughtEntryTable />
      </Section>

      <Section>
        <h2 className="section-title">Daily Self-Talk Practices</h2>
        <p className="paragraph">
          Building positive self-talk is like building a muscle—it takes consistent practice:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">🌅</span>
            <div>
              <strong>Morning intention:</strong> Start your day by setting a positive intention: "Today, I choose to speak to myself with kindness"
            </div>
          </li>
          <li>
            <span className="icon">📝</span>
            <div>
              <strong>Thought journaling:</strong> Write down negative thoughts as they arise, then practice reframing them
            </div>
          </li>
          <li>
            <span className="icon">⏰</span>
            <div>
              <strong>Pattern tracking:</strong> Notice what situations trigger negative self-talk. Awareness is the first step to change
            </div>
          </li>
          <li>
            <span className="icon">🗣️</span>
            <div>
              <strong>Talk to yourself as a friend:</strong> Before saying something to yourself, ask: "Would I say this to someone I care about?"
            </div>
          </li>
          <li>
            <span className="icon">🎯</span>
            <div>
              <strong>Cue cards:</strong> Write positive affirmations on cards and place them where you'll see them daily
            </div>
          </li>
        </ul>
      </Section>

      <HighlightBox title="🌱 Be Patient With Yourself">
        <p>
          Changing your self-talk doesn't happen overnight. You've likely been speaking to yourself in certain ways for years or decades. Give yourself time and compassion as you build new mental habits.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">When Self-Talk Feels Impossible</h2>
        <p className="paragraph">
          Sometimes negative self-talk is so ingrained that positive alternatives feel fake or impossible. If that's you:
        </p>
        
        <ol className="numbered-list">
          <li>
            <strong>Start with neutral statements:</strong> Instead of jumping to "I'm amazing," try "I'm doing the best I can"
          </li>
          <li>
            <strong>Focus on actions, not identity:</strong> Instead of "I'm a failure," try "This didn't work out the way I hoped"
          </li>
          <li>
            <strong>Use questions instead of statements:</strong> "What if I could learn from this?" feels easier than "I can learn from this"
          </li>
          <li>
            <strong>Practice with small things first:</strong> Reframe thoughts about minor situations before tackling deeply held beliefs
          </li>
        </ol>
      </Section>

      <HighlightBox title="🌟 Remember This">
        <p>
          Your thoughts create your feelings. Your feelings influence your actions. Your actions shape your life. By changing your self-talk, you're not just changing words—you're changing your entire trajectory.
        </p>
      </HighlightBox>
    </div>
  );
}
interface InnerVoiceComparisonProps {
  critic: string;
  coach: string;
}

function InnerVoiceComparison({ critic, coach }: InnerVoiceComparisonProps) {
  return (
    <div className="voice-comparison-card">
      <div className="voice-row">
        <div className="voice-indicator voice-indicator--critic"></div>
        <div className="voice-content">
          <div className="voice-label">Inner Critic</div>
          <div className="voice-text">{critic}</div>
        </div>
      </div>
      <div className="voice-arrow">→</div>
      <div className="voice-row">
        <div className="voice-indicator voice-indicator--coach"></div>
        <div className="voice-content">
          <div className="voice-label">Inner Coach</div>
          <div className="voice-text voice-text--coach">{coach}</div>
        </div>
      </div>
    </div>
  );
}

interface NegativeTalkTypeCardProps {
  type: string;
  description: string;
  example: string;
  reframe: string;
}

function NegativeTalkTypeCard({ type, description, example, reframe }: NegativeTalkTypeCardProps) {
  return (
    <div className="talk-type-card">
      <h3 className="talk-type-title">{type}</h3>
      <p className="talk-type-description">{description}</p>
      <div className="talk-type-example">
        <div className="talk-type-example-label">Example:</div>
        <div className="talk-type-example-text">{example}</div>
      </div>
      <div className="talk-type-reframe">
        <div className="talk-type-reframe-label">Reframe:</div>
        <div className="talk-type-reframe-text">{reframe}</div>
      </div>
    </div>
  );
}

interface ReframingStepCardProps {
  number: string;
  title: string;
  description: string;
  example: string;
}

function ReframingStepCard({ number, title, description, example }: ReframingStepCardProps) {
  return (
    <div className="reframing-step-card">
      <div className="reframing-header">
        <div className="reframing-number">{number}</div>
        <div className="reframing-content">
          <h3 className="reframing-title">{title}</h3>
          <p className="reframing-description">{description}</p>
        </div>
      </div>
      <div className="reframing-example">
        <div className="reframing-example-label">Example:</div>
        <div className="reframing-example-text">{example}</div>
      </div>
    </div>
  );
}

interface ExampleThoughtProps {
  negative: string;
  positive: string;
}

function ExampleThought({ negative, positive }: ExampleThoughtProps) {
  return (
    <div className="example-thought-card">
      <div className="thought-row">
        <div className="thought-indicator thought-indicator--negative"></div>
        <div className="thought-text">{negative}</div>
      </div>
      <div className="thought-arrow">↓</div>
      <div className="thought-row">
        <div className="thought-indicator thought-indicator--positive"></div>
        <div className="thought-text thought-text--positive">{positive}</div>
      </div>
    </div>
  );
}

function EvidenceGatheringCard() {
  const [strength1, setStrength1] = useState('');
  const [strength2, setStrength2] = useState('');
  const [strength3, setStrength3] = useState('');

  return (
    <div className="evidence-card">
      <h3 className="evidence-title">My Strengths & Capabilities</h3>
      <p className="evidence-prompt">
        List three things you're good at or have accomplished:
      </p>
      <input
        type="text"
        className="evidence-input"
        placeholder="1. Something I'm good at..."
        value={strength1}
        onChange={(e) => setStrength1(e.target.value)}
      />
      <input
        type="text"
        className="evidence-input"
        placeholder="2. Something I've accomplished..."
        value={strength2}
        onChange={(e) => setStrength2(e.target.value)}
      />
      <input
        type="text"
        className="evidence-input"
        placeholder="3. A challenge I've overcome..."
        value={strength3}
        onChange={(e) => setStrength3(e.target.value)}
      />
      <p className="evidence-note">
        Keep adding to this list daily. The more evidence you gather, the harder it becomes for negative self-talk to take hold.
      </p>
    </div>
  );
}

