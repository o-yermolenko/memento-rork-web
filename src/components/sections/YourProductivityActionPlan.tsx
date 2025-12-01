import { useState } from 'react';
import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './YourProductivityActionPlan.css';

export function YourProductivityActionPlan() {
  return (
    <div className="action-plan-content">
      <Section>
        <h2 className="section-title">Your Productivity Action Plan</h2>
        <p className="paragraph">
          You&apos;ve learned the principles, strategies, and techniques. Now it&apos;s time to transform knowledge into action. This section will guide you through creating a personalized productivity action plan—a concrete roadmap tailored to your unique situation, goals, and challenges.
        </p>
        <p className="paragraph">
          An action plan bridges the gap between intention and execution. Without one, even the best productivity knowledge remains theoretical. With one, you have a clear path forward that you can follow, adjust, and optimize over time.
        </p>
      </Section>

      <HighlightBox title="🎯 The Action Plan Principle">
        <p>
          The best action plan isn&apos;t the most ambitious—it&apos;s the one you&apos;ll actually follow. Start smaller than you think necessary. Build momentum. Expand from success rather than retreating from overwhelm.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Step 1: Assess Your Current Reality</h2>
        <p className="paragraph">
          Before planning where to go, understand where you are. Honest assessment prevents unrealistic plans and reveals your biggest opportunities for improvement:
        </p>
      </Section>

      <CurrentRealityAssessment />

      <Section>
        <h2 className="section-title">Step 2: Identify Your Top 3 Productivity Challenges</h2>
        <p className="paragraph">
          From your assessment, identify the three biggest obstacles to your productivity. Focus creates results—trying to fix everything at once fixes nothing:
        </p>
      </Section>

      <ProductivityChallengeCard
        number="1"
        challenge="Time & Energy Drain"
        description="What activities consume your time without producing proportional value?"
        examples={[
          'Excessive meetings that could be emails',
          'Social media checking during work hours',
          'Perfectionism on low-impact tasks',
          'Saying yes to requests that don\'t align with priorities'
        ]}
        question="What drains your time/energy the most?"
      />

      <ProductivityChallengeCard
        number="2"
        challenge="Focus & Attention"
        description="What prevents you from doing deep, concentrated work?"
        examples={[
          'Constant notifications and interruptions',
          'Open-plan office noise',
          'Task-switching between projects',
          'Unclear priorities leading to scattered effort'
        ]}
        question="What disrupts your focus most frequently?"
      />

      <ProductivityChallengeCard
        number="3"
        challenge="Systems & Habits"
        description="What missing systems or poor habits undermine your effectiveness?"
        examples={[
          'No clear daily planning routine',
          'Inconsistent sleep or exercise',
          'Disorganized workspace or files',
          'No regular review of goals and progress'
        ]}
        question="What systems are missing or broken?"
      />

      <TopChallengesExercise />

      <Section>
        <h2 className="section-title">Step 3: Select Your Strategies</h2>
        <p className="paragraph">
          Based on your challenges, choose specific strategies from what you&apos;ve learned. Match solutions to problems rather than implementing random tactics:
        </p>
      </Section>

      <StrategySelectionCard
        category="For Time & Energy Issues"
        strategies={[
          { name: 'Eisenhower Matrix', description: 'Ruthlessly prioritize urgent vs. important' },
          { name: 'Time Blocking', description: 'Protect focused work time on calendar' },
          { name: 'Two-Minute Rule', description: 'Do or delegate tasks under 2 minutes immediately' },
          { name: 'Batching', description: 'Group similar tasks to reduce switching costs' },
          { name: 'The Power of No', description: 'Decline requests that don\'t align with priorities' }
        ]}
      />

      <StrategySelectionCard
        category="For Focus & Attention Issues"
        strategies={[
          { name: 'Deep Work Blocks', description: '90-minute focused sessions with no interruptions' },
          { name: 'Digital Minimalism', description: 'Remove apps, disable notifications, create barriers' },
          { name: 'Environment Design', description: 'Optimize physical space for concentration' },
          { name: 'Single-Tasking', description: 'One task at a time, completed before switching' },
          { name: 'Pomodoro Technique', description: '25-minute focused sprints with breaks' }
        ]}
      />

      <StrategySelectionCard
        category="For Systems & Habits Issues"
        strategies={[
          { name: 'Morning Ritual', description: 'Consistent start to each day that sets intention' },
          { name: 'Weekly Review', description: 'Regular reflection on progress and adjustments' },
          { name: 'Ivy Lee Method', description: '6 prioritized tasks prepared the night before' },
          { name: 'Habit Stacking', description: 'Attach new behaviors to existing habits' },
          { name: 'Implementation Intentions', description: '"When X happens, I will do Y" plans' }
        ]}
      />

      <SelectedStrategiesExercise />

      <Section>
        <h2 className="section-title">Step 4: Design Your Ideal Day</h2>
        <p className="paragraph">
          Create a template for your ideal productive day. This isn&apos;t a rigid schedule—it&apos;s a structure that supports your best work:
        </p>
      </Section>

      <IdealDayCard
        timeBlock="Morning Power Block"
        timeRange="First 2-4 hours after waking"
        purpose="Peak cognitive work—your most important, challenging tasks"
        activities={[
          'Most important task of the day',
          'Deep work requiring creativity or problem-solving',
          'Strategic thinking and planning',
          'Tasks requiring willpower or difficult decisions'
        ]}
        protection="No email, no meetings, no interruptions. This time is sacred."
      />

      <IdealDayCard
        timeBlock="Administrative Block"
        timeRange="Late morning or after lunch"
        purpose="Necessary but less demanding tasks"
        activities={[
          'Email processing and responses',
          'Quick calls and messages',
          'Administrative tasks and paperwork',
          'Routine decisions and approvals'
        ]}
        protection="Batch all shallow work here rather than scattered throughout the day."
      />

      <IdealDayCard
        timeBlock="Collaboration Block"
        timeRange="Early-to-mid afternoon"
        purpose="Meetings, discussions, and teamwork"
        activities={[
          'Scheduled meetings and calls',
          'Team collaborations',
          'One-on-ones and check-ins',
          'Brainstorming sessions'
        ]}
        protection="Consolidate meetings to preserve uninterrupted morning time."
      />

      <IdealDayCard
        timeBlock="Wrap-Up Block"
        timeRange="End of workday"
        purpose="Closure and tomorrow&apos;s preparation"
        activities={[
          'Review today\'s accomplishments',
          'Clear inbox to zero or near-zero',
          'Plan tomorrow\'s 6 tasks (Ivy Lee)',
          'Tidy workspace for fresh start'
        ]}
        protection="Create psychological closure—work ends here, not at 11 PM."
      />

      <IdealDayExercise />

      <Section>
        <h2 className="section-title">Step 5: Build Your Weekly Architecture</h2>
        <p className="paragraph">
          Days exist within weeks. Design your week to balance different types of work and ensure nothing important falls through the cracks:
        </p>
      </Section>

      <WeeklyArchitectureCard
        component="Theme Days"
        description="Assign themes to different days to reduce context-switching"
        example="Monday: Planning & Admin | Tuesday-Wednesday: Deep Work | Thursday: Meetings & Collaboration | Friday: Review & Learning"
        benefit="Your brain knows what to expect, reducing decision fatigue about what to work on"
      />

      <WeeklyArchitectureCard
        component="Weekly Review"
        description="45-60 minutes at week&apos;s end to reflect and plan"
        example="Friday afternoon or Sunday evening: Review goals, celebrate wins, identify obstacles, plan next week&apos;s priorities"
        benefit="Continuous improvement loop—you get better every week"
      />

      <WeeklyArchitectureCard
        component="Buffer Time"
        description="Unscheduled time for overflow and unexpected tasks"
        example="2-3 hours weekly left unscheduled for emergencies, overflow work, or strategic thinking"
        benefit="Prevents schedule collapse when surprises inevitably happen"
      />

      <WeeklyArchitectureCard
        component="Recovery Blocks"
        description="Scheduled time for rest and renewal"
        example="At least one afternoon weekly with no obligations, plus clear work end-times"
        benefit="Sustained productivity requires recovery—this prevents burnout"
      />

      <WeeklyPlanExercise />

      <HighlightBox title="⚡ Energy Mapping">
        <p>
          Pay attention to your energy patterns over 2-3 weeks. When do you feel most alert? Most creative? Most social? Align your schedule to your biology, not against it. Most people have 2-4 hours of peak cognitive energy—protect those hours for your most important work.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Step 6: Create Your Habit Stack</h2>
        <p className="paragraph">
          Habits are the infrastructure of productivity. Identify the keystone habits that will support everything else:
        </p>
      </Section>

      <HabitStackCard
        category="Morning Habits"
        habits={[
          { habit: 'Wake at consistent time', why: 'Regulates circadian rhythm and energy' },
          { habit: 'No phone for first 30 minutes', why: 'Protects mental state from reactive mode' },
          { habit: 'Review daily priorities', why: 'Ensures you work on what matters most' },
          { habit: 'Start with most important task', why: 'Uses peak energy for peak work' }
        ]}
      />

      <HabitStackCard
        category="Work Habits"
        habits={[
          { habit: 'Single-task in focused blocks', why: 'Multiplies output by eliminating switching costs' },
          { habit: 'Take breaks every 90 minutes', why: 'Respects ultradian rhythms for sustained energy' },
          { habit: 'Batch email to 2-3 times daily', why: 'Prevents constant interruption' },
          { habit: 'End tasks with clear next action', why: 'Eliminates startup friction for tomorrow' }
        ]}
      />

      <HabitStackCard
        category="Evening Habits"
        habits={[
          { habit: 'Plan tomorrow\'s priorities', why: 'Enables immediate morning focus' },
          { habit: 'Shut down work at set time', why: 'Creates recovery time and work-life boundaries' },
          { habit: 'Wind-down routine (no screens)', why: 'Prepares body for quality sleep' },
          { habit: 'Consistent bedtime', why: 'Ensures adequate rest for next day\'s performance' }
        ]}
      />

      <KeystoneHabitsExercise />

      <Section>
        <h2 className="section-title">Step 7: Anticipate Obstacles</h2>
        <p className="paragraph">
          Every plan meets reality. Anticipate what will go wrong and prepare your response:
        </p>
      </Section>

      <ObstacleCard
        obstacle="Unexpected Urgencies"
        likelihood="High"
        response="Build buffer time into schedule. Have a protocol: assess true urgency, delegate if possible, reschedule rather than abandon today&apos;s priorities."
        prevention="Regular planning reduces emergencies. Most &apos;urgent&apos; tasks aren&apos;t truly urgent."
      />

      <ObstacleCard
        obstacle="Low Energy / Motivation"
        likelihood="Medium"
        response="Have a &apos;minimum viable day&apos; protocol—the bare essentials you&apos;ll do even when depleted. Focus on starting, not finishing."
        prevention="Prioritize sleep, exercise, and nutrition. Energy management prevents motivation crashes."
      />

      <ObstacleCard
        obstacle="Procrastination on Hard Tasks"
        likelihood="High"
        response="Use the 2-minute start rule—commit to just 2 minutes on the task. Break it into smaller pieces. Use implementation intentions."
        prevention="Schedule hard tasks during peak energy. Make them the first thing you do."
      />

      <ObstacleCard
        obstacle="Interruptions from Others"
        likelihood="Medium-High"
        response="Have clear boundaries and communication. Use &apos;office hours&apos; for availability. Communicate when you&apos;ll be reachable."
        prevention="Train colleagues to respect focused time. Use visual signals (headphones, closed door, status)."
      />

      <ObstacleCard
        obstacle="Overcommitment"
        likelihood="Medium"
        response="Review commitments weekly. Renegotiate deadlines where possible. Practice saying no to new requests until current load is manageable."
        prevention="Before saying yes, ask: &apos;What will I not do if I take this on?&apos;"
      />

      <ObstaclePreparationExercise />

      <Section>
        <h2 className="section-title">Step 8: Set Up Your Tracking System</h2>
        <p className="paragraph">
          What gets measured gets managed. Choose simple metrics that reveal whether your system is working:
        </p>
      </Section>

      <TrackingMetricCard
        metric="Deep Work Hours"
        description="Hours of focused, uninterrupted work on important tasks"
        target="15-20 hours per week (3-4 hours per workday)"
        howToTrack="Block on calendar and review weekly. Use a simple tally or time-tracking app."
        whyItMatters="Deep work is where real value is created. More deep work = more meaningful output."
      />

      <TrackingMetricCard
        metric="Top 3 Completion Rate"
        description="Percentage of your 3 most important daily tasks completed"
        target="80%+ completion rate"
        howToTrack="At day&apos;s end, check off completed priorities. Weekly: count completed vs. planned."
        whyItMatters="Ensures you&apos;re moving on what matters, not just being busy."
      />

      <TrackingMetricCard
        metric="Weekly Review Completion"
        description="Whether you completed your weekly review"
        target="100% (every week)"
        howToTrack="Binary yes/no. Non-negotiable appointment with yourself."
        whyItMatters="The weekly review is your course-correction mechanism. Skip it and you drift."
      />

      <TrackingMetricCard
        metric="Energy & Mood Trend"
        description="Subjective sense of energy and wellbeing"
        target="Stable or improving trend"
        howToTrack="Daily 1-10 rating at end of day. Notice patterns over weeks."
        whyItMatters="Productivity without wellbeing isn&apos;t sustainable. This catches burnout early."
      />

      <Section>
        <h2 className="section-title">Step 9: Your 30-Day Implementation Plan</h2>
        <p className="paragraph">
          Don&apos;t implement everything at once. Use this phased approach to build sustainable change:
        </p>
      </Section>

      <ImplementationPhaseCard
        phase="Week 1: Foundation"
        focus="Establish core structure"
        actions={[
          'Implement morning routine (even if simple)',
          'Block deep work time on calendar',
          'Set up daily planning habit (5 minutes)',
          'Choose one productivity strategy to test'
        ]}
        successMarker="You have a consistent daily start and at least 1 hour of protected focus time"
      />

      <ImplementationPhaseCard
        phase="Week 2: Protect"
        focus="Defend your focus time"
        actions={[
          'Disable non-essential notifications',
          'Communicate boundaries to colleagues',
          'Batch email to 2-3 times daily',
          'Practice saying no to one low-value request'
        ]}
        successMarker="You experience multiple uninterrupted focus sessions"
      />

      <ImplementationPhaseCard
        phase="Week 3: Optimize"
        focus="Refine based on experience"
        actions={[
          'Conduct first weekly review',
          'Adjust schedule based on energy patterns',
          'Add evening shutdown routine',
          'Identify and address biggest remaining obstacle'
        ]}
        successMarker="You complete your first weekly review and make data-driven adjustments"
      />

      <ImplementationPhaseCard
        phase="Week 4: Expand"
        focus="Add remaining elements"
        actions={[
          'Add second productivity strategy',
          'Implement weekly architecture fully',
          'Track your key metrics',
          'Plan next month\'s focus areas'
        ]}
        successMarker="Your full system is operational and you&apos;re tracking results"
      />

      <HighlightBox title="🔑 The 70% Rule">
        <p>
          If you&apos;re following your plan 70% of the time, you&apos;re succeeding. Perfect adherence isn&apos;t the goal—consistent direction is. Adjust the plan if compliance is below 50%, but don&apos;t abandon it because of occasional off days.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Step 10: Create Your Personal Action Plan</h2>
        <p className="paragraph">
          Now bring everything together into your personalized action plan. Be specific, be realistic, and commit:
        </p>
      </Section>

      <PersonalActionPlanExercise />

      <Section>
        <h2 className="section-title">Maintaining Momentum</h2>
        <p className="paragraph">
          Creating the plan is the beginning, not the end. Here&apos;s how to maintain momentum over time:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">📅</span>
            <div>
              <strong>Weekly reviews are non-negotiable:</strong> This is your steering wheel. Skip it and you&apos;ll drift off course without realizing it.
            </div>
          </li>
          <li>
            <span className="icon">🔄</span>
            <div>
              <strong>Iterate, don&apos;t abandon:</strong> When something isn&apos;t working, adjust it. Don&apos;t throw out the whole system—refine it.
            </div>
          </li>
          <li>
            <span className="icon">🎯</span>
            <div>
              <strong>Quarterly major reviews:</strong> Every 3 months, assess whether your goals and strategies still align. Life changes; your system should too.
            </div>
          </li>
          <li>
            <span className="icon">🏆</span>
            <div>
              <strong>Celebrate progress:</strong> Acknowledge wins, even small ones. Progress fuels motivation for continued effort.
            </div>
          </li>
          <li>
            <span className="icon">🧘</span>
            <div>
              <strong>Protect recovery:</strong> Sustainable productivity requires rest. Build in recovery time and protect it as fiercely as work time.
            </div>
          </li>
        </ul>
      </Section>

      <Section>
        <h2 className="section-title">Your Commitment</h2>
        <p className="paragraph">
          An action plan without commitment is just a document. Make your commitment explicit:
        </p>
        <ActionPlanCommitment />
      </Section>
    </div>
  );
}

// Component Definitions

function CurrentRealityAssessment() {
  const [currentHours, setCurrentHours] = useState('');
  const [focusTime, setFocusTime] = useState('');
  const [biggestDrain, setBiggestDrain] = useState('');
  const [workingWell, setWorkingWell] = useState('');

  return (
    <div className="assessment-card">
      <h3 className="assessment-title">📊 Current Reality Assessment</h3>
      
      <div className="assessment-section">
        <label className="assessment-label">How many hours per week do you currently work?</label>
        <input
          type="text"
          className="assessment-input-small"
          placeholder="e.g., 45 hours"
          value={currentHours}
          onChange={(e) => setCurrentHours(e.target.value)}
        />
      </div>

      <div className="assessment-section">
        <label className="assessment-label">Of those, how many are truly focused, uninterrupted work?</label>
        <input
          type="text"
          className="assessment-input-small"
          placeholder="e.g., 10 hours"
          value={focusTime}
          onChange={(e) => setFocusTime(e.target.value)}
        />
      </div>

      <div className="assessment-section">
        <label className="assessment-label">What drains your time and energy the most?</label>
        <textarea
          className="assessment-input"
          placeholder="e.g., Endless meetings, email, interruptions, unclear priorities..."
          value={biggestDrain}
          onChange={(e) => setBiggestDrain(e.target.value)}
        />
      </div>

      <div className="assessment-section">
        <label className="assessment-label">What&apos;s currently working well in your productivity?</label>
        <textarea
          className="assessment-input"
          placeholder="e.g., Morning routine, exercise habit, weekly planning..."
          value={workingWell}
          onChange={(e) => setWorkingWell(e.target.value)}
        />
      </div>
    </div>
  );
}

interface ProductivityChallengeCardProps {
  number: string;
  challenge: string;
  description: string;
  examples: string[];
  question: string;
}

function ProductivityChallengeCard({ number, challenge, description, examples, question }: ProductivityChallengeCardProps) {
  return (
    <div className="challenge-card">
      <div className="challenge-header">
        <div className="challenge-number">
          <span className="challenge-number-text">{number}</span>
        </div>
        <div className="challenge-title-box">
          <h3 className="challenge-title">{challenge}</h3>
          <p className="challenge-description">{description}</p>
        </div>
      </div>
      <div className="challenge-examples">
        <span className="examples-label">Common examples:</span>
        <ul className="examples-list">
          {examples.map((example, index) => (
            <li key={index}>{example}</li>
          ))}
        </ul>
      </div>
      <div className="challenge-question">
        <span className="question-icon">🤔</span>
        <span className="question-text">{question}</span>
      </div>
    </div>
  );
}

function TopChallengesExercise() {
  const [challenge1, setChallenge1] = useState('');
  const [challenge2, setChallenge2] = useState('');
  const [challenge3, setChallenge3] = useState('');

  return (
    <div className="exercise-card">
      <h3 className="exercise-title">✍️ My Top 3 Productivity Challenges</h3>
      
      <div className="exercise-section">
        <label className="exercise-label">1. My biggest challenge:</label>
        <textarea
          className="exercise-input"
          placeholder="Describe your #1 productivity obstacle..."
          value={challenge1}
          onChange={(e) => setChallenge1(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">2. My second challenge:</label>
        <textarea
          className="exercise-input"
          placeholder="Describe your #2 productivity obstacle..."
          value={challenge2}
          onChange={(e) => setChallenge2(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">3. My third challenge:</label>
        <textarea
          className="exercise-input"
          placeholder="Describe your #3 productivity obstacle..."
          value={challenge3}
          onChange={(e) => setChallenge3(e.target.value)}
        />
      </div>
    </div>
  );
}

interface StrategySelectionCardProps {
  category: string;
  strategies: { name: string; description: string }[];
}

function StrategySelectionCard({ category, strategies }: StrategySelectionCardProps) {
  return (
    <div className="strategy-card">
      <h3 className="strategy-category">{category}</h3>
      <div className="strategy-list">
        {strategies.map((strategy, index) => (
          <div key={index} className="strategy-item">
            <span className="strategy-name">{strategy.name}</span>
            <span className="strategy-description">{strategy.description}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SelectedStrategiesExercise() {
  const [strategy1, setStrategy1] = useState('');
  const [strategy2, setStrategy2] = useState('');
  const [strategy3, setStrategy3] = useState('');

  return (
    <div className="exercise-card">
      <h3 className="exercise-title">✍️ My Selected Strategies</h3>
      <p className="exercise-intro">Choose 1-3 strategies to implement (start with 1-2, add more later):</p>
      
      <div className="exercise-section">
        <label className="exercise-label">Strategy 1 (for my biggest challenge):</label>
        <textarea
          className="exercise-input"
          placeholder="Which strategy will you use and how?"
          value={strategy1}
          onChange={(e) => setStrategy1(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">Strategy 2 (optional):</label>
        <textarea
          className="exercise-input"
          placeholder="Which additional strategy will you implement?"
          value={strategy2}
          onChange={(e) => setStrategy2(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">Strategy 3 (optional - add later):</label>
        <textarea
          className="exercise-input"
          placeholder="Reserve this for after strategies 1-2 are working..."
          value={strategy3}
          onChange={(e) => setStrategy3(e.target.value)}
        />
      </div>
    </div>
  );
}

interface IdealDayCardProps {
  timeBlock: string;
  timeRange: string;
  purpose: string;
  activities: string[];
  protection: string;
}

function IdealDayCard({ timeBlock, timeRange, purpose, activities, protection }: IdealDayCardProps) {
  return (
    <div className="ideal-day-card">
      <div className="ideal-day-header">
        <h3 className="ideal-day-title">{timeBlock}</h3>
        <span className="ideal-day-time">{timeRange}</span>
      </div>
      <p className="ideal-day-purpose">{purpose}</p>
      <div className="ideal-day-activities">
        <span className="activities-label">Activities:</span>
        <ul className="activities-list">
          {activities.map((activity, index) => (
            <li key={index}>{activity}</li>
          ))}
        </ul>
      </div>
      <div className="ideal-day-protection">
        <span className="protection-icon">🛡️</span>
        <span className="protection-text">{protection}</span>
      </div>
    </div>
  );
}

function IdealDayExercise() {
  const [morning, setMorning] = useState('');
  const [midday, setMidday] = useState('');
  const [afternoon, setAfternoon] = useState('');
  const [evening, setEvening] = useState('');

  return (
    <div className="exercise-card">
      <h3 className="exercise-title">✍️ My Ideal Day Template</h3>
      
      <div className="exercise-section">
        <label className="exercise-label">Morning (my peak focus time):</label>
        <textarea
          className="exercise-input"
          placeholder="What will you protect this time for?"
          value={morning}
          onChange={(e) => setMorning(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">Mid-day:</label>
        <textarea
          className="exercise-input"
          placeholder="What activities fit here?"
          value={midday}
          onChange={(e) => setMidday(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">Afternoon:</label>
        <textarea
          className="exercise-input"
          placeholder="What belongs in your afternoon?"
          value={afternoon}
          onChange={(e) => setAfternoon(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">End of day (shutdown routine):</label>
        <textarea
          className="exercise-input"
          placeholder="How will you close out each day?"
          value={evening}
          onChange={(e) => setEvening(e.target.value)}
        />
      </div>
    </div>
  );
}

interface WeeklyArchitectureCardProps {
  component: string;
  description: string;
  example: string;
  benefit: string;
}

function WeeklyArchitectureCard({ component, description, example, benefit }: WeeklyArchitectureCardProps) {
  return (
    <div className="weekly-arch-card">
      <h3 className="weekly-arch-title">{component}</h3>
      <p className="weekly-arch-description">{description}</p>
      <div className="weekly-arch-example">
        <span className="example-label">Example:</span>
        <span className="example-text">{example}</span>
      </div>
      <div className="weekly-arch-benefit">
        <span className="benefit-icon">✓</span>
        <span className="benefit-text">{benefit}</span>
      </div>
    </div>
  );
}

function WeeklyPlanExercise() {
  const [themeDays, setThemeDays] = useState('');
  const [reviewTime, setReviewTime] = useState('');
  const [bufferTime, setBufferTime] = useState('');

  return (
    <div className="exercise-card">
      <h3 className="exercise-title">✍️ My Weekly Architecture</h3>
      
      <div className="exercise-section">
        <label className="exercise-label">My theme days (optional):</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., Monday: Planning, Tue-Wed: Deep Work, Thu: Meetings..."
          value={themeDays}
          onChange={(e) => setThemeDays(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">When I&apos;ll do my weekly review:</label>
        <input
          type="text"
          className="exercise-input-small"
          placeholder="e.g., Friday 4pm or Sunday 6pm"
          value={reviewTime}
          onChange={(e) => setReviewTime(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">My buffer/recovery time:</label>
        <textarea
          className="exercise-input"
          placeholder="When will you leave unscheduled time for overflow and rest?"
          value={bufferTime}
          onChange={(e) => setBufferTime(e.target.value)}
        />
      </div>
    </div>
  );
}

interface HabitStackCardProps {
  category: string;
  habits: { habit: string; why: string }[];
}

function HabitStackCard({ category, habits }: HabitStackCardProps) {
  return (
    <div className="habit-stack-card">
      <h3 className="habit-stack-title">{category}</h3>
      <div className="habit-list">
        {habits.map((item, index) => (
          <div key={index} className="habit-item">
            <div className="habit-name">{item.habit}</div>
            <div className="habit-why">{item.why}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function KeystoneHabitsExercise() {
  const [morningHabit, setMorningHabit] = useState('');
  const [workHabit, setWorkHabit] = useState('');
  const [eveningHabit, setEveningHabit] = useState('');

  return (
    <div className="exercise-card">
      <h3 className="exercise-title">✍️ My Keystone Habits</h3>
      <p className="exercise-intro">Choose ONE habit from each category to start with:</p>
      
      <div className="exercise-section">
        <label className="exercise-label">Morning habit I&apos;ll implement:</label>
        <textarea
          className="exercise-input"
          placeholder="Which morning habit will you commit to?"
          value={morningHabit}
          onChange={(e) => setMorningHabit(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">Work habit I&apos;ll implement:</label>
        <textarea
          className="exercise-input"
          placeholder="Which work habit will you commit to?"
          value={workHabit}
          onChange={(e) => setWorkHabit(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">Evening habit I&apos;ll implement:</label>
        <textarea
          className="exercise-input"
          placeholder="Which evening habit will you commit to?"
          value={eveningHabit}
          onChange={(e) => setEveningHabit(e.target.value)}
        />
      </div>
    </div>
  );
}

interface ObstacleCardProps {
  obstacle: string;
  likelihood: string;
  response: string;
  prevention: string;
}

function ObstacleCard({ obstacle, likelihood, response, prevention }: ObstacleCardProps) {
  return (
    <div className="obstacle-card">
      <div className="obstacle-header">
        <h3 className="obstacle-title">{obstacle}</h3>
        <span className={`obstacle-likelihood ${likelihood.toLowerCase().replace('-', '')}`}>
          {likelihood}
        </span>
      </div>
      <div className="obstacle-response">
        <span className="response-label">Response plan:</span>
        <span className="response-text">{response}</span>
      </div>
      <div className="obstacle-prevention">
        <span className="prevention-label">Prevention:</span>
        <span className="prevention-text">{prevention}</span>
      </div>
    </div>
  );
}

function ObstaclePreparationExercise() {
  const [myObstacle, setMyObstacle] = useState('');
  const [myResponse, setMyResponse] = useState('');

  return (
    <div className="exercise-card">
      <h3 className="exercise-title">✍️ My Obstacle Preparation</h3>
      
      <div className="exercise-section">
        <label className="exercise-label">My most likely obstacle:</label>
        <textarea
          className="exercise-input"
          placeholder="What will most likely derail my plan?"
          value={myObstacle}
          onChange={(e) => setMyObstacle(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">My response when this happens:</label>
        <textarea
          className="exercise-input"
          placeholder="When [obstacle] happens, I will..."
          value={myResponse}
          onChange={(e) => setMyResponse(e.target.value)}
        />
      </div>
    </div>
  );
}

interface TrackingMetricCardProps {
  metric: string;
  description: string;
  target: string;
  howToTrack: string;
  whyItMatters: string;
}

function TrackingMetricCard({ metric, description, target, howToTrack, whyItMatters }: TrackingMetricCardProps) {
  return (
    <div className="tracking-card">
      <h3 className="tracking-title">{metric}</h3>
      <p className="tracking-description">{description}</p>
      <div className="tracking-details">
        <div className="tracking-detail">
          <span className="detail-label">Target:</span>
          <span className="detail-text">{target}</span>
        </div>
        <div className="tracking-detail">
          <span className="detail-label">How to track:</span>
          <span className="detail-text">{howToTrack}</span>
        </div>
        <div className="tracking-detail">
          <span className="detail-label">Why it matters:</span>
          <span className="detail-text">{whyItMatters}</span>
        </div>
      </div>
    </div>
  );
}

interface ImplementationPhaseCardProps {
  phase: string;
  focus: string;
  actions: string[];
  successMarker: string;
}

function ImplementationPhaseCard({ phase, focus, actions, successMarker }: ImplementationPhaseCardProps) {
  return (
    <div className="phase-card">
      <div className="phase-header">
        <h3 className="phase-title">{phase}</h3>
        <span className="phase-focus">{focus}</span>
      </div>
      <div className="phase-actions">
        <span className="actions-label">Actions:</span>
        <ul className="actions-list">
          {actions.map((action, index) => (
            <li key={index}>{action}</li>
          ))}
        </ul>
      </div>
      <div className="phase-success">
        <span className="success-icon">✓</span>
        <span className="success-text">{successMarker}</span>
      </div>
    </div>
  );
}

function PersonalActionPlanExercise() {
  const [vision, setVision] = useState('');
  const [topGoal, setTopGoal] = useState('');
  const [strategies, setStrategies] = useState('');
  const [dailyRoutine, setDailyRoutine] = useState('');
  const [firstStep, setFirstStep] = useState('');

  return (
    <div className="action-plan-exercise">
      <h3 className="exercise-title">📋 My Personal Productivity Action Plan</h3>
      
      <div className="exercise-section">
        <label className="exercise-label">My productivity vision (what does success look like?):</label>
        <textarea
          className="exercise-input large"
          placeholder="Describe what your productive life looks like 6 months from now..."
          value={vision}
          onChange={(e) => setVision(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">My #1 productivity goal for the next 90 days:</label>
        <textarea
          className="exercise-input"
          placeholder="Be specific and measurable..."
          value={topGoal}
          onChange={(e) => setTopGoal(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">The 1-3 strategies I will implement:</label>
        <textarea
          className="exercise-input"
          placeholder="Which specific strategies from this program?"
          value={strategies}
          onChange={(e) => setStrategies(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">My daily routine structure:</label>
        <textarea
          className="exercise-input large"
          placeholder="Describe your ideal day structure..."
          value={dailyRoutine}
          onChange={(e) => setDailyRoutine(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">My first step (within 24 hours):</label>
        <textarea
          className="exercise-input"
          placeholder="What concrete action will you take today or tomorrow?"
          value={firstStep}
          onChange={(e) => setFirstStep(e.target.value)}
        />
      </div>
    </div>
  );
}

function ActionPlanCommitment() {
  const [commitment, setCommitment] = useState('');

  return (
    <div className="commitment-section">
      <label className="commitment-prompt">
        I commit to implementing my productivity action plan by:
      </label>
      <textarea
        className="commitment-input"
        value={commitment}
        onChange={(e) => setCommitment(e.target.value)}
        placeholder="Write your commitment statement. Be specific about what you will do, when you will start, and how you will stay accountable..."
      />
    </div>
  );
}
