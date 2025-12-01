import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './HabitFormation.css';

export function TheScienceOfHabitFormation() {
  return (
    <div className="habit-formation-content">
      <Section>
        <h2 className="section-title">The Science of Habit Formation</h2>
        <p className="paragraph">
          Habits are the invisible architecture of your life. Research shows that 40-50% of your daily actions are automatic behaviors—things you do without thinking. Your habits determine your health, productivity, relationships, and ultimately, your success and fulfillment.
        </p>
        <p className="paragraph">
          But here&apos;s what most people misunderstand: willpower and motivation aren&apos;t reliable for creating lasting change. The neuroscience of habit formation reveals that sustainable transformation happens through understanding how your brain actually builds automatic behaviors—and designing your environment and cues accordingly.
        </p>
      </Section>

      <HighlightBox title="🧠 Key Insight">
        <p>
          You don&apos;t rise to the level of your goals—you fall to the level of your systems. Habits are the compound interest of self-improvement. Small, consistent actions compound into remarkable results over time.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">How Habits Form in Your Brain</h2>
        <p className="paragraph">
          Understanding the neuroscience helps you work with your brain, not against it:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">🔄</span>
            <div>
              <strong>The basal ganglia:</strong> This primitive part of your brain stores automatic patterns. Once a behavior becomes habitual, it moves from conscious processing (prefrontal cortex) to automatic execution (basal ganglia)
            </div>
          </li>
          <li>
            <span className="icon">⚡</span>
            <div>
              <strong>Neuroplasticity:</strong> Your brain physically rewires itself through repetition. Neural pathways strengthen with each repetition, making the behavior easier and more automatic
            </div>
          </li>
          <li>
            <span className="icon">💊</span>
            <div>
              <strong>Dopamine and rewards:</strong> Your brain releases dopamine not just when you receive a reward, but when you anticipate it. This creates craving and drives repetition
            </div>
          </li>
          <li>
            <span className="icon">⏱️</span>
            <div>
              <strong>The automation timeline:</strong> Research shows habits take an average of 66 days to become automatic—though simple habits form faster (18-21 days) and complex ones take longer (up to 254 days)
            </div>
          </li>
        </ul>
      </Section>

      <Section>
        <h2 className="section-title">The Habit Loop: How Every Habit Works</h2>
        <p className="paragraph">
          Every habit follows the same neurological pattern. Understanding this loop is the key to building new habits and breaking old ones:
        </p>
      </Section>

      <HabitLoopStage
        number="1"
        stage="Cue"
        description="A trigger that tells your brain to initiate the automatic behavior"
        examples={[
          'Time of day: Waking up triggers making coffee',
          'Location: Entering the gym triggers your workout routine',
          'Emotion: Feeling stressed triggers checking social media',
          'Preceding action: Finishing dinner triggers watching TV'
        ]}
        keyPoint="Cues are often invisible—identifying them is the first step to changing habits"
      />

      <HabitLoopStage
        number="2"
        stage="Craving"
        description="The motivational force—what you actually want from the habit"
        examples={[
          'Coffee → You crave alertness and energy',
          'Scrolling phone → You crave distraction from discomfort',
          'Exercise → You crave the feeling of accomplishment',
          'Checking email → You crave feeling productive or in control'
        ]}
        keyPoint="You don't crave the behavior itself—you crave the change in state it provides"
      />

      <HabitLoopStage
        number="3"
        stage="Response"
        description="The actual behavior or action you perform"
        examples={[
          'Making and drinking the coffee',
          'Opening Instagram and scrolling',
          'Going to the gym and working out',
          'Opening your inbox and reading messages'
        ]}
        keyPoint="The response must be easier than the craving is strong—otherwise, it won't happen"
      />

      <HabitLoopStage
        number="4"
        stage="Reward"
        description="The benefit you gain, which teaches your brain to remember this loop"
        examples={[
          'Coffee → Increased alertness and satisfying ritual',
          'Social media → Temporary escape from discomfort',
          'Exercise → Endorphins and sense of achievement',
          'Email → Feeling organized and responsive'
        ]}
        keyPoint="If the reward satisfies the craving, your brain marks this loop as worth remembering"
      />

      <HighlightBox title="🔬 Research Finding">
        <p>
          MIT research shows that habits never truly disappear—they&apos;re encoded permanently in brain structure. This is why old habits can resurface under stress. The key isn&apos;t deletion, but building new habits that override old patterns.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The Four Laws of Behavior Change</h2>
        <p className="paragraph">
          Based on the habit loop, you can create good habits or break bad ones using these evidence-based principles:
        </p>
      </Section>

      <BehaviorLawCard
        lawNumber="1"
        lawName="Make It Obvious"
        forGoodHabits="Design clear cues for behaviors you want"
        forBadHabits="Remove or hide cues for behaviors you don't want"
        strategies={[
          'Implementation intentions: "After [CURRENT HABIT], I will [NEW HABIT]"',
          'Visual cues: Put your workout clothes next to your bed',
          'Environment design: Keep books on your nightstand instead of phone',
          'Habit stacking: Attach new habits to existing ones'
        ]}
        example="Want to drink more water? Place a filled water bottle on your desk every morning. The visual cue makes the desired behavior obvious."
      />

      <BehaviorLawCard
        lawNumber="2"
        lawName="Make It Attractive"
        forGoodHabits="Pair actions you need to do with actions you want to do"
        forBadHabits="Highlight the benefits of avoiding the bad habit"
        strategies={[
          'Temptation bundling: Only watch Netflix while exercising',
          'Join a culture where your desired behavior is normal',
          "Reframe mindset: \"I don't have to\" becomes \"I get to\"",
          'Create anticipation rituals that make habits satisfying'
        ]}
        example="Hate meal prep? Listen to your favorite podcast only while cooking. Your brain begins associating meal prep with the enjoyment of the podcast."
      />

      <BehaviorLawCard
        lawNumber="3"
        lawName="Make It Easy"
        forGoodHabits="Reduce friction—make good habits as simple as possible"
        forBadHabits="Increase friction—make bad habits more difficult"
        strategies={[
          'Two-minute rule: Scale it down to just 2 minutes',
          'Optimize environment: Prep your space the night before',
          'Automate decisions: Meal plans, workout schedules, automatic savings',
          'Prime your environment: Lay out gym clothes, prep ingredients'
        ]}
        example="Want to read more? Don't aim for 30 pages—just commit to reading one page. Lower the barrier until the habit is established."
      />

      <BehaviorLawCard
        lawNumber="4"
        lawName="Make It Satisfying"
        forGoodHabits="Use immediate rewards—even small ones"
        forBadHabits="Make the consequences immediate and unpleasant"
        strategies={[
          'Track progress visually: Habit tracker, calendar X\'s, progress photos',
          'Never miss twice: One slip is learning, two is a pattern',
          'Celebrate small wins: Feel good about completing the action',
          'Accountability partner: Report your progress to someone'
        ]}
        example="After each workout, transfer $5 to a vacation fund. The immediate reward (seeing savings grow) reinforces the long-term habit."
      />

      <Section>
        <h2 className="section-title">Identity-Based Habits</h2>
        <p className="paragraph">
          The deepest level of behavior change is identity change. Most people focus on what they want to achieve (outcome), or what they need to do (process). But the most sustainable approach is changing who you believe you are (identity).
        </p>
        <p className="paragraph">
          Every action you take is a vote for the type of person you wish to become. The more you repeat an action, the more you reinforce the identity associated with it.
        </p>
      </Section>

      <IdentityShiftCard
        icon="🏃"
        outcomeGoal="I want to run a marathon"
        processGoal="I need to run 4 times a week"
        identityGoal="I am a runner"
        why="When running becomes part of who you are, you don't need motivation—it's what runners do. The behavior flows from identity, not willpower."
      />

      <IdentityShiftCard
        icon="✍️"
        outcomeGoal="I want to write a book"
        processGoal="I need to write 500 words daily"
        identityGoal="I am a writer"
        why="Writers write. When you embody this identity, sitting down to write becomes natural, not forced. You're not trying to become a writer—you already are one."
      />

      <IdentityShiftCard
        icon="🧘"
        outcomeGoal="I want to be less anxious"
        processGoal="I need to meditate every morning"
        identityGoal="I am someone who prioritizes mental health"
        why="This identity extends beyond meditation—it influences all your choices. You naturally select behaviors that align with being someone who values well-being."
      />

      <HighlightBox title="💡 Identity Shift Process">
        <p>
          Ask yourself: &quot;What would a healthy person do?&quot; or &quot;How would an organized person handle this?&quot; Then do that thing. Every action is evidence of your new identity. You become what you repeatedly do.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The Two-Minute Rule</h2>
        <p className="paragraph">
          When starting a new habit, it should take less than two minutes to do. The point is to make it so easy you can&apos;t say no. Master showing up before you worry about perfecting the performance.
        </p>
      </Section>

      <TwoMinuteCard
        habit="Read before bed"
        scaled="Read one page"
        why="Once you're reading, you'll often continue. But the commitment is just one page."
      />

      <TwoMinuteCard
        habit="Exercise daily"
        scaled="Put on workout clothes"
        why="Getting dressed is the hardest part. Once you're ready, you'll usually follow through."
      />

      <TwoMinuteCard
        habit="Eat healthier"
        scaled="Eat one vegetable with dinner"
        why="Starting small builds confidence and momentum. You can expand once the foundation is solid."
      />

      <TwoMinuteCard
        habit="Journal regularly"
        scaled="Write one sentence"
        why="The barrier is showing up and opening the journal. One sentence often becomes more."
      />

      <Section>
        <h2 className="section-title">Breaking Bad Habits</h2>
        <p className="paragraph">
          You can&apos;t eliminate a bad habit—you can only replace it. The cue and craving remain, but you substitute the response with something better.
        </p>
      </Section>

      <BadHabitCard
        habit="Checking phone when bored"
        cue="Feeling bored or understimulated"
        craving="Distraction and stimulation"
        newResponse="Do 10 pushups, text a friend, or read one page"
        strategy="Keep phone in another room. Put a book where your phone usually sits. Make the good habit obvious and the bad habit difficult."
      />

      <BadHabitCard
        habit="Stress eating"
        cue="Feeling stressed or overwhelmed"
        craving="Comfort and emotional relief"
        newResponse="5-minute walk, journaling, calling a friend, or deep breathing"
        strategy="Don't keep trigger foods at home. Prep healthy snacks. Address the real need (stress relief) with healthier responses."
      />

      <BadHabitCard
        habit="Scrolling before bed"
        cue="Getting into bed"
        craving="Relaxation and mental escape"
        newResponse="Reading a physical book, gentle stretching, or gratitude practice"
        strategy="Charge phone outside bedroom. Put a book on nightstand. Make phone inconvenient and book obvious."
      />

      <HighlightBox title="⚠️ Important Reality">
        <p>
          Bad habits are stress-relief mechanisms. Before breaking them, ask: &quot;What am I actually trying to feel or avoid feeling?&quot; Address the underlying need with a healthier habit that satisfies the same craving.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Habit Stacking</h2>
        <p className="paragraph">
          One of the most effective ways to build new habits is to stack them on top of existing ones. Your current habits are already built into your brain, so you can use them as the cue for new habits.
        </p>
        <p className="paragraph">
          Formula: &quot;After [CURRENT HABIT], I will [NEW HABIT].&quot;
        </p>
      </Section>

      <HabitStackCard
        stack="After I pour my morning coffee, I will write three things I'm grateful for"
        why="Morning coffee is automatic—gratitude practice becomes part of that existing routine"
      />

      <HabitStackCard
        stack="After I sit down at my desk, I will close all unnecessary browser tabs"
        why="Sitting down triggers focus preparation, creating a clean workspace automatically"
      />

      <HabitStackCard
        stack="After I finish lunch, I will go for a 10-minute walk"
        why="Lunch is a daily anchor point—the walk becomes an automatic post-lunch routine"
      />

      <HabitStackCard
        stack="After I put my kids to bed, I will lay out my workout clothes for tomorrow"
        why="Bedtime routine triggers tomorrow's preparation, removing morning friction"
      />

      <Section>
        <h2 className="section-title">Environment Is the Invisible Hand</h2>
        <p className="paragraph">
          You don&apos;t have to be the victim of your environment—you can be the architect of it. Small changes in context can lead to large changes in behavior over time.
        </p>
      </Section>

      <EnvironmentCard
        context="Want to eat healthier?"
        changes={[
          'Place healthy snacks at eye level in clear containers',
          'Store junk food in opaque containers in hard-to-reach places',
          'Use smaller plates for portion control',
          'Keep a water bottle visible on your desk'
        ]}
        principle="Make good choices obvious and convenient, bad choices invisible and difficult"
      />

      <EnvironmentCard
        context="Want to be more productive?"
        changes={[
          'Remove phone from workspace or use app blockers',
          'Create a dedicated work zone (even just a specific chair)',
          'Keep one task-relevant item on desk at a time',
          'Use separate browser profiles for work and leisure'
        ]}
        principle="Design your environment to eliminate distractions before you need willpower"
      />

      <EnvironmentCard
        context="Want to exercise consistently?"
        changes={[
          'Lay out workout clothes the night before',
          'Keep dumbbells in your living room for easy access',
          'Program gym location into your commute home',
          'Put running shoes by the door'
        ]}
        principle="Reduce friction by making the first step of the habit as easy as possible"
      />

      <Section>
        <h2 className="section-title">The Plateau of Latent Potential</h2>
        <p className="paragraph">
          Habits often appear to make no difference until you cross a critical threshold. You expect progress to be linear, but real change is exponential—results compound over time.
        </p>
        <p className="paragraph">
          Imagine an ice cube sitting on a table in a cold room. The temperature rises from 25°F to 26°F. Nothing happens. Then 27°F, 28°F, 29°F, 30°F—still nothing. Then 31°F, and suddenly the ice begins to melt. The breakthrough moment is often the result of many previous actions that built up the potential required for change.
        </p>
      </Section>

      <HighlightBox title="📈 Critical Concept">
        <p>
          You don&apos;t break through by trying harder in one moment—you break through by accumulating small improvements over time. The most powerful outcomes are delayed. Be patient with the process.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Common Habit Mistakes to Avoid</h2>
        <p className="paragraph">
          Understanding what doesn&apos;t work is as important as knowing what does:
        </p>
      </Section>

      <MistakeCard
        mistake="Starting too big"
        problem="Trying to completely transform your life overnight leads to burnout and failure"
        solution="Start absurdly small. A habit needs to be established before it can be improved. Make it so easy you can't fail."
      />

      <MistakeCard
        mistake="Relying on motivation"
        problem="Motivation is fleeting—it comes and goes based on how you feel"
        solution="Build systems and environmental cues that work regardless of motivation. Make the behavior automatic, not motivational."
      />

      <MistakeCard
        mistake="Trying to change everything at once"
        problem="Willpower is a finite resource—splitting attention across multiple habits depletes it"
        solution="Master one habit at a time. Once it's automatic (66 days), add another. Sequential, not simultaneous."
      />

      <MistakeCard
        mistake="Focusing only on outcomes"
        problem="Outcome goals (lose 20 pounds) are outside your control and demotivating if progress is slow"
        solution="Focus on identity and process. Ask: &quot;What would a healthy person do today?&quot; Control the inputs, not the outcomes."
      />

      <MistakeCard
        mistake="Giving up after missing once"
        problem="Perfectionism kills habits—one missed day feels like complete failure"
        solution="Never miss twice. Missing once is learning; missing twice is the start of a pattern. Get back on track immediately."
      />

      <Section>
        <h2 className="section-title">Tracking Your Habits</h2>
        <p className="paragraph">
          What gets measured gets managed. Habit tracking provides visual proof of progress, creates accountability, and triggers the reward circuit in your brain.
        </p>
      </Section>

      <TrackingMethodCard
        method="Paper Habit Tracker"
        description="Print a calendar or use a journal. Put an X on each day you complete the habit"
        pros="Tactile, satisfying, no technology required"
        bestFor="People who prefer analog systems and physical satisfaction"
      />

      <TrackingMethodCard
        method="App-Based Tracking"
        description="Use apps like Habitica, Streaks, or Productive that send reminders and show statistics"
        pros="Automated reminders, detailed analytics, always with you"
        bestFor="People who want data insights and digital convenience"
      />

      <TrackingMethodCard
        method="Physical Tokens"
        description="Move paperclips, marbles, or coins from one jar to another each time you complete a habit"
        pros="Immediate, visual, satisfying physical action"
        bestFor="People motivated by tangible progress and visual cues"
      />

      <HighlightBox title="🎯 Tracking Tip">
        <p>
          Track the behavior, not the outcome. Don&apos;t track &quot;lost 2 pounds&quot;—track &quot;went to gym.&quot; You control the action, not the result. Celebrate showing up, regardless of outcome.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Your Habit Formation Plan</h2>
        <p className="paragraph">
          Now it&apos;s time to apply what you&apos;ve learned. Choose one habit to build using the science you now understand:
        </p>
      </Section>

      <HabitPlanExercise />

      <Section>
        <h2 className="section-title">Final Principles</h2>
        <p className="paragraph">
          As you build habits, remember these core truths:
        </p>
      </Section>

      <PrincipleCard
        icon="🌱"
        principle="Habits are the compound interest of self-improvement"
        explanation="1% better each day equals 37 times better after one year. Small changes appear insignificant until they cross a threshold."
      />

      <PrincipleCard
        icon="🔁"
        principle="You do not rise to your goals, you fall to your systems"
        explanation="Goals are about results you want. Systems are about the processes that lead to results. Focus on systems, not goals."
      />

      <PrincipleCard
        icon="🪞"
        principle="Every action is a vote for the person you want to become"
        explanation="Habits change your identity. Each time you show up, you prove to yourself that you are that person."
      />

      <PrincipleCard
        icon="⏳"
        principle="Time magnifies the difference between good and bad habits"
        explanation="Small choices compound over time. The difference between who you are and who you want to be is your habits."
      />

      <HighlightBox title="🚀 Your Next Step">
        <p>
          Don&apos;t try to design the perfect habit. Start with what you can do consistently. You can always scale up once the foundation is solid. Remember: the best habit is the one you&apos;ll actually do.
        </p>
      </HighlightBox>

      <Section>
        <div className="commitment-section">
          <label className="commitment-prompt">My commitment to habit formation:</label>
          <textarea
            className="commitment-input"
            placeholder="Write your commitment to building one new habit. Be specific about what you'll do, when, and how you'll track it..."
          />
        </div>
      </Section>
    </div>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

interface HabitLoopStageProps {
  number: string;
  stage: string;
  description: string;
  examples: string[];
  keyPoint: string;
}

function HabitLoopStage({ number, stage, description, examples, keyPoint }: HabitLoopStageProps) {
  return (
    <div className="loop-card">
      <div className="loop-header">
        <div className="loop-number">
          <span className="loop-number-text">{number}</span>
        </div>
        <h3 className="loop-stage">{stage}</h3>
      </div>
      <p className="loop-description">{description}</p>
      
      <div className="loop-examples-box">
        <div className="loop-examples-label">Examples:</div>
        {examples.map((example, index) => (
          <div key={index} className="loop-example-item">
            <span className="loop-example-bullet">•</span>
            <span className="loop-example-text">{example}</span>
          </div>
        ))}
      </div>

      <div className="loop-key-point">
        <div className="loop-key-point-label">💡 Key Point:</div>
        <p className="loop-key-point-text">{keyPoint}</p>
      </div>
    </div>
  );
}

interface BehaviorLawCardProps {
  lawNumber: string;
  lawName: string;
  forGoodHabits: string;
  forBadHabits: string;
  strategies: string[];
  example: string;
}

function BehaviorLawCard({ lawNumber, lawName, forGoodHabits, forBadHabits, strategies, example }: BehaviorLawCardProps) {
  return (
    <div className="law-card">
      <div className="law-header">
        <div className="law-number">
          <span className="law-number-text">{lawNumber}</span>
        </div>
        <h3 className="law-name">{lawName}</h3>
      </div>

      <div className="law-section">
        <div className="law-section-label">✅ For Good Habits:</div>
        <p className="law-section-text">{forGoodHabits}</p>
      </div>

      <div className="law-section">
        <div className="law-section-label">❌ For Bad Habits:</div>
        <p className="law-section-text">{forBadHabits}</p>
      </div>

      <div className="law-strategies">
        <div className="law-strategies-label">Strategies:</div>
        {strategies.map((strategy, index) => (
          <div key={index} className="law-strategy-item">
            <span className="law-strategy-bullet">•</span>
            <span className="law-strategy-text">{strategy}</span>
          </div>
        ))}
      </div>

      <div className="law-example">
        <div className="law-example-label">Example:</div>
        <p className="law-example-text">{example}</p>
      </div>
    </div>
  );
}

interface IdentityShiftCardProps {
  icon: string;
  outcomeGoal: string;
  processGoal: string;
  identityGoal: string;
  why: string;
}

function IdentityShiftCard({ icon, outcomeGoal, processGoal, identityGoal, why }: IdentityShiftCardProps) {
  return (
    <div className="identity-card">
      <div className="identity-icon">{icon}</div>
      
      <div className="identity-level">
        <div className="identity-level-label">Outcome:</div>
        <p className="identity-level-text">{outcomeGoal}</p>
      </div>

      <div className="identity-level">
        <div className="identity-level-label">Process:</div>
        <p className="identity-level-text">{processGoal}</p>
      </div>

      <div className="identity-level-highlight">
        <div className="identity-level-label">Identity:</div>
        <p className="identity-level-text-bold">{identityGoal}</p>
      </div>

      <div className="identity-why">
        <div className="identity-why-label">Why this works:</div>
        <p className="identity-why-text">{why}</p>
      </div>
    </div>
  );
}

interface TwoMinuteCardProps {
  habit: string;
  scaled: string;
  why: string;
}

function TwoMinuteCard({ habit, scaled, why }: TwoMinuteCardProps) {
  return (
    <div className="two-minute-card">
      <div className="two-minute-row">
        <div className="two-minute-label">Goal Habit:</div>
        <p className="two-minute-text">{habit}</p>
      </div>
      <div className="two-minute-arrow">
        <span className="two-minute-arrow-text">↓</span>
      </div>
      <div className="two-minute-row">
        <div className="two-minute-label-scaled">Two-Minute Version:</div>
        <p className="two-minute-text-scaled">{scaled}</p>
      </div>
      <div className="two-minute-why">
        <p className="two-minute-why-text">{why}</p>
      </div>
    </div>
  );
}

interface BadHabitCardProps {
  habit: string;
  cue: string;
  craving: string;
  newResponse: string;
  strategy: string;
}

function BadHabitCard({ habit, cue, craving, newResponse, strategy }: BadHabitCardProps) {
  return (
    <div className="bad-habit-card">
      <h3 className="bad-habit-title">{habit}</h3>
      
      <div className="bad-habit-row">
        <div className="bad-habit-label">Cue:</div>
        <p className="bad-habit-text">{cue}</p>
      </div>

      <div className="bad-habit-row">
        <div className="bad-habit-label">Craving:</div>
        <p className="bad-habit-text">{craving}</p>
      </div>

      <div className="bad-habit-new-response">
        <div className="bad-habit-label">New Response:</div>
        <p className="bad-habit-response-text">{newResponse}</p>
      </div>

      <div className="bad-habit-strategy">
        <div className="bad-habit-strategy-label">Strategy:</div>
        <p className="bad-habit-strategy-text">{strategy}</p>
      </div>
    </div>
  );
}

interface HabitStackCardProps {
  stack: string;
  why: string;
}

function HabitStackCard({ stack, why }: HabitStackCardProps) {
  return (
    <div className="stack-card">
      <p className="stack-formula">{stack}</p>
      <div className="stack-why">
        <div className="stack-why-label">Why:</div>
        <p className="stack-why-text">{why}</p>
      </div>
    </div>
  );
}

interface EnvironmentCardProps {
  context: string;
  changes: string[];
  principle: string;
}

function EnvironmentCard({ context, changes, principle }: EnvironmentCardProps) {
  return (
    <div className="environment-card">
      <h3 className="environment-context">{context}</h3>
      
      <div className="environment-changes">
        {changes.map((change, index) => (
          <div key={index} className="environment-change-item">
            <span className="environment-change-bullet">✓</span>
            <span className="environment-change-text">{change}</span>
          </div>
        ))}
      </div>

      <div className="environment-principle">
        <div className="environment-principle-label">Principle:</div>
        <p className="environment-principle-text">{principle}</p>
      </div>
    </div>
  );
}

interface MistakeCardProps {
  mistake: string;
  problem: string;
  solution: string;
}

function MistakeCard({ mistake, problem, solution }: MistakeCardProps) {
  return (
    <div className="mistake-card">
      <div className="mistake-header">
        <span className="mistake-icon">❌</span>
        <h3 className="mistake-title">{mistake}</h3>
      </div>
      
      <p className="mistake-problem">{problem}</p>

      <div className="mistake-solution">
        <span className="mistake-solution-icon">✅</span>
        <p className="mistake-solution-text">{solution}</p>
      </div>
    </div>
  );
}

interface TrackingMethodCardProps {
  method: string;
  description: string;
  pros: string;
  bestFor: string;
}

function TrackingMethodCard({ method, description, pros, bestFor }: TrackingMethodCardProps) {
  return (
    <div className="tracking-card">
      <h3 className="tracking-method">{method}</h3>
      <p className="tracking-description">{description}</p>
      
      <div className="tracking-row">
        <div className="tracking-label">Pros:</div>
        <p className="tracking-text">{pros}</p>
      </div>

      <div className="tracking-row">
        <div className="tracking-label">Best for:</div>
        <p className="tracking-text">{bestFor}</p>
      </div>
    </div>
  );
}

interface PrincipleCardProps {
  icon: string;
  principle: string;
  explanation: string;
}

function PrincipleCard({ icon, principle, explanation }: PrincipleCardProps) {
  return (
    <div className="principle-card">
      <div className="principle-header">
        <span className="principle-icon">{icon}</span>
        <h3 className="principle-title">{principle}</h3>
      </div>
      <p className="principle-explanation">{explanation}</p>
    </div>
  );
}

function HabitPlanExercise() {
  return (
    <div className="exercise-card">
      <div className="exercise-section">
        <label className="exercise-label">1. What habit do you want to build?</label>
        <textarea
          className="exercise-input"
          placeholder="Be specific: 'Exercise 3x/week' not 'Get healthy'"
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">2. What is the cue? (When/where will you do it?)</label>
        <textarea
          className="exercise-input"
          placeholder="Example: 'After I pour my morning coffee' or 'When I get home from work'"
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">3. What is your two-minute version?</label>
        <textarea
          className="exercise-input"
          placeholder="Scale it down: 'Put on workout clothes' or 'Read one page'"
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">4. How will you make it obvious?</label>
        <textarea
          className="exercise-input"
          placeholder="Environmental cues: 'Put journal on pillow' or 'Place workout shoes by door'"
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">5. How will you make it attractive?</label>
        <textarea
          className="exercise-input"
          placeholder="Pair with something you enjoy: 'Listen to favorite podcast only while exercising'"
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">6. How will you track it?</label>
        <textarea
          className="exercise-input"
          placeholder="Choose method: 'X on calendar,' 'app reminder,' or 'move paperclip to jar'"
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">7. What identity does this habit reinforce?</label>
        <textarea
          className="exercise-input"
          placeholder="'I am someone who...' - Example: 'I am someone who prioritizes my health'"
        />
      </div>
    </div>
  );
}
