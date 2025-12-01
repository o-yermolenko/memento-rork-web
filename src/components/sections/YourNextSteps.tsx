import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './ConclusionSections.css';

export function YourNextSteps() {
  return (
    <div className="next-steps-content">
      <Section>
        <h2 className="section-title">Your Next Steps</h2>
        <p className="paragraph">
          Completing this course is not an ending—it&apos;s a beginning. The real work happens now, in the days, weeks, and months ahead as you apply what you&apos;ve learned to your actual life. This final section ensures you leave with clarity about exactly what to do next and how to maintain momentum.
        </p>
        <p className="paragraph">
          The difference between those who transform their lives and those who don&apos;t isn&apos;t knowledge—it&apos;s implementation. You now have the knowledge. What follows is your implementation blueprint.
        </p>
      </Section>

      <HighlightBox title="🚀 Key Insight">
        <p>
          Most people who complete courses like this return to their old patterns within 30 days. Not because they lack willpower, but because they lack systems. The strategies below create systems that make your new patterns automatic and sustainable.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The First 24 Hours</h2>
        <p className="paragraph">
          The actions you take immediately after completing this course determine whether insights become reality. Do these today:
        </p>
      </Section>

      <ImmediateActionCard
        action="Review Your Action Plan"
        timeframe="15 minutes"
        description="Go back to your productivity action plan. Read it completely. Make any final adjustments. Ensure your first week's actions are crystal clear."
        whyNow="Fresh clarity fades quickly. Locking in your plan while motivation is high sets the foundation."
      />

      <ImmediateActionCard
        action="Schedule Your First Action"
        timeframe="5 minutes"
        description="Put your first action item from your plan on your calendar for tomorrow. Block the time. Set a reminder."
        whyNow="If it's not scheduled, it's not real. Behavioral commitment starts with calendars, not intentions."
      />

      <ImmediateActionCard
        action="Tell Someone"
        timeframe="10 minutes"
        description="Text, call, or email one person you trust. Tell them what you've learned and what you're committed to doing differently."
        whyNow="Accountability transforms intentions into obligations. Saying it out loud makes it real."
      />

      <ImmediateActionCard
        action="Prepare Your Environment"
        timeframe="15 minutes"
        description="Make one environmental change that supports your first habit. Remove one obstacle. Add one cue."
        whyNow="Environment design is the highest-leverage action. One change now prevents countless moments of friction later."
      />

      <Section>
        <h2 className="section-title">The First Week</h2>
        <p className="paragraph">
          Your first week sets the trajectory. Focus on building momentum rather than achieving perfection:
        </p>
      </Section>

      <WeeklyFocusCard
        week="Week 1"
        theme="Establish Foundation"
        priorities={[
          'Execute your first action from your plan every day',
          'Practice one regulation technique daily (even for 2 minutes)',
          'Journal for 5 minutes each evening about what worked and what didn\'t',
          'Review your plan on day 3 and day 7 to adjust as needed'
        ]}
        avoidList={[
          'Trying to implement everything at once',
          'Judging yourself for imperfect execution',
          'Skipping the daily check-in with yourself'
        ]}
        successCriteria="You've completed your primary action every day and built a rhythm of reflection"
      />

      <Section>
        <h2 className="section-title">The First Month</h2>
        <p className="paragraph">
          The first month is where habits begin to solidify. Use this framework to stay on track:
        </p>
      </Section>

      <MonthlyMilestoneCard
        milestone="Week 1-2"
        focus="Building the Routine"
        activities={[
          'Primary habit: consistent daily execution',
          'Evening reflection: brief journaling on wins and lessons',
          'Weekly review: Sunday planning for the week ahead'
        ]}
        checkIn="Am I showing up consistently? Are the basics becoming automatic?"
      />

      <MonthlyMilestoneCard
        milestone="Week 3"
        focus="Adding Depth"
        activities={[
          'Add your second priority habit from your action plan',
          'Deepen your primary habit (longer duration, higher intensity)',
          'Begin tracking progress more formally'
        ]}
        checkIn="Is my first habit feeling easier? Am I ready to add complexity?"
      />

      <MonthlyMilestoneCard
        milestone="Week 4"
        focus="Reflection & Refinement"
        activities={[
          'Conduct a full monthly review of your progress',
          'Identify what\'s working and what needs adjustment',
          'Celebrate wins and plan for the next month'
        ]}
        checkIn="What has changed in my life this month? What's still challenging?"
      />

      <HighlightBox title="📊 The 30-Day Threshold">
        <p>
          Research shows that it takes an average of 66 days for a new behavior to become automatic. The first 30 days are critical—they determine whether you push through to automaticity or fall back to old patterns. Expect resistance. Expect setbacks. Push through anyway.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Building Your Support System</h2>
        <p className="paragraph">
          Sustainable change rarely happens in isolation. Create a support system that reinforces your growth:
        </p>
      </Section>

      <SupportSystemCard
        type="Accountability Partner"
        description="Someone who checks in on your progress and holds you to your commitments"
        howToFind={[
          'A friend also working on self-improvement',
          'A colleague with similar professional goals',
          'An online community member with aligned objectives'
        ]}
        whatTheyDo={[
          'Weekly check-ins on your progress',
          'Honest feedback when you\'re slipping',
          'Celebration of your wins',
          'Gentle reminders when motivation wavers'
        ]}
      />

      <SupportSystemCard
        type="Mentor or Coach"
        description="Someone who has achieved what you're working toward and can guide your path"
        howToFind={[
          'Professional coaches or therapists',
          'Leaders in your field who offer mentorship',
          'Authors, teachers, or thought leaders (even virtually)'
        ]}
        whatTheyDo={[
          'Provide perspective you can\'t see yourself',
          'Share lessons from their own journey',
          'Challenge you to grow beyond your comfort zone',
          'Model what success looks like'
        ]}
      />

      <SupportSystemCard
        type="Supportive Community"
        description="A group of people on similar journeys who provide shared experience and encouragement"
        howToFind={[
          'Mastermind groups focused on growth',
          'Online communities around specific goals',
          'Local meetups or workshops',
          'Book clubs or learning communities'
        ]}
        whatTheyDo={[
          'Normalize the struggles of growth',
          'Share resources and strategies',
          'Create positive peer pressure',
          'Remind you that you\'re not alone'
        ]}
      />

      <Section>
        <h2 className="section-title">Handling Setbacks</h2>
        <p className="paragraph">
          Setbacks aren&apos;t failures—they&apos;re data. Here&apos;s how to navigate the inevitable challenges:
        </p>
      </Section>

      <SetbackStrategyCard
        setback="Missing a Day (or Several)"
        normalcy="This happens to everyone. Missing once is human; missing twice starts a pattern."
        response={[
          'Never miss twice. If you miss today, show up tomorrow no matter what.',
          'Don\'t spiral into shame—just return to the behavior without drama.',
          'Reduce the commitment if needed (5 minutes instead of 30) to rebuild momentum.'
        ]}
        reframe="A missed day is a lesson, not a failure. What got in the way? How can you prevent it next time?"
      />

      <SetbackStrategyCard
        setback="Motivation Disappearing"
        normalcy="Motivation is unreliable. It shows up, then vanishes. This is universal."
        response={[
          'Remember: you don\'t need motivation when you have systems. Show up anyway.',
          'Revisit your "why"—reread your goals and the vision you created.',
          'Lower the bar temporarily—any action beats no action.'
        ]}
        reframe="Motivation follows action, not the other way around. Move first; feeling will follow."
      />

      <SetbackStrategyCard
        setback="Old Patterns Returning"
        normalcy="Your brain defaults to familiar patterns under stress. This is biology, not weakness."
        response={[
          'Use the RAIN technique: Recognize, Allow, Investigate, Nurture.',
          'Ask: What triggered this? What am I really needing right now?',
          'Be compassionate with yourself while recommitting to your new patterns.'
        ]}
        reframe="Old patterns surfacing means you're aware enough to notice them. That awareness is progress."
      />

      <SetbackStrategyCard
        setback="Major Life Disruption"
        normalcy="Life events—illness, job changes, family crises—will disrupt your plans. Guaranteed."
        response={[
          'Reduce commitments to absolute minimums during the crisis.',
          'Maintain one keystone habit if possible—the one that most affects everything else.',
          'Set a specific date to return to full practice once stability returns.'
        ]}
        reframe="Surviving is succeeding during crisis. You can rebuild habits; you can't undo burnout."
      />

      <HighlightBox title="🔄 The Setback Mindset">
        <p>
          Elite performers don&apos;t have fewer setbacks—they have better recovery. They return to their practice faster, with less self-judgment and more curiosity. Your goal isn&apos;t perfection; it&apos;s rapid, compassionate return when you inevitably stray.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Long-Term Success Strategies</h2>
        <p className="paragraph">
          These practices maintain momentum over months and years:
        </p>
      </Section>

      <LongTermStrategyCard
        strategy="Weekly Review Ritual"
        frequency="Every Sunday, 30 minutes"
        description="Review the past week, celebrate wins, learn from challenges, and plan the week ahead"
        elements={[
          'What went well this week? (Celebrate specifically)',
          'What was challenging? (Learn without judgment)',
          'What will I do differently next week?',
          'What are my top 3 priorities for the week ahead?'
        ]}
      />

      <LongTermStrategyCard
        strategy="Monthly Deep Dive"
        frequency="First of each month, 60 minutes"
        description="Comprehensive review of your goals, habits, and overall progress"
        elements={[
          'Progress toward major goals—on track?',
          'Habit adherence rates—what\'s working?',
          'Adjustments needed to action plan',
          'Review and update your goals if needed'
        ]}
      />

      <LongTermStrategyCard
        strategy="Quarterly Reset"
        frequency="Every 3 months, half day"
        description="Strategic review of direction and major recalibration"
        elements={[
          'Are my goals still aligned with my values?',
          'What have I accomplished in 90 days?',
          'What needs to change for the next 90 days?',
          'Review and possibly revise your vision'
        ]}
      />

      <LongTermStrategyCard
        strategy="Annual Reflection"
        frequency="End of year, full day"
        description="Comprehensive life review and future visioning"
        elements={[
          'What did I accomplish this year?',
          'How have I grown as a person?',
          'What do I want the next year to look like?',
          'Set major goals and themes for the new year'
        ]}
      />

      <Section>
        <h2 className="section-title">Continuing Your Education</h2>
        <p className="paragraph">
          This course is a foundation. Here are resources for continued growth:
        </p>
      </Section>

      <ResourceCategoryCard
        category="Books to Deepen Understanding"
        resources={[
          { title: 'Atomic Habits by James Clear', description: 'The definitive guide to habit formation' },
          { title: 'Deep Work by Cal Newport', description: 'Mastering focus in a distracted world' },
          { title: 'The Body Keeps the Score by Bessel van der Kolk', description: 'Understanding trauma and healing' },
          { title: 'Self-Compassion by Kristin Neff', description: 'Deepening your relationship with yourself' },
          { title: 'Essentialism by Greg McKeown', description: 'Doing less but better' }
        ]}
      />

      <ResourceCategoryCard
        category="Practices to Explore"
        resources={[
          { title: 'Mindfulness-Based Stress Reduction (MBSR)', description: '8-week evidence-based program for stress and wellbeing' },
          { title: 'Dialectical Behavior Therapy (DBT) Skills', description: 'Advanced emotional regulation techniques' },
          { title: 'Acceptance and Commitment Therapy (ACT)', description: 'Values-based action and psychological flexibility' },
          { title: 'Internal Family Systems (IFS)', description: 'Deep inner work with parts of yourself' }
        ]}
      />

      <ResourceCategoryCard
        category="Professional Support"
        resources={[
          { title: 'Therapist or Counselor', description: 'For processing deeper psychological patterns' },
          { title: 'Executive Coach', description: 'For professional growth and leadership development' },
          { title: 'Life Coach', description: 'For goal achievement and accountability' },
          { title: 'Psychiatrist', description: 'If mental health concerns require medical evaluation' }
        ]}
      />

      <Section>
        <h2 className="section-title">Your Personal Action Blueprint</h2>
        <p className="paragraph">
          Create your specific plan for the next 30 days:
        </p>
      </Section>

      <ActionBlueprintExercise />

      <Section>
        <h2 className="section-title">A Final Word</h2>
        <p className="paragraph">
          You&apos;ve reached the end of this program, but you&apos;re at the beginning of a new chapter in your life. The knowledge you&apos;ve gained is powerful, but only if you use it. The habits you&apos;ve planned are transformative, but only if you practice them. The insights you&apos;ve had are profound, but only if you apply them.
        </p>
        <p className="paragraph">
          The person you want to become is not separate from who you are right now. They&apos;re the same person—just with different habits, different responses, different choices made consistently over time. Every moment is an opportunity to choose: Will you act as your old self or as the person you&apos;re becoming?
        </p>
      </Section>

      <HighlightBox title="💫 Your Journey Continues">
        <p>
          Remember: transformation isn&apos;t a destination—it&apos;s a direction. You don&apos;t arrive at your best self; you practice your way there, one choice at a time. The tools are in your hands. The knowledge is in your mind. The commitment is in your heart. Now, go live it.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Final Commitment</h2>
        <p className="paragraph">
          Make your final commitment as you complete this journey:
        </p>
      </Section>

      <FinalPledge />

      <Section>
        <div className="congratulations-section">
          <h2 className="congratulations-title">🎓 Congratulations!</h2>
          <p className="congratulations-text">
            You have completed the Memento Wellness Program. You are now equipped with the knowledge, skills, and plans to transform your life. Trust the process. Trust yourself. And begin.
          </p>
          <div className="completion-badge">
            <span className="badge-icon">🏆</span>
            <span className="badge-text">Course Completed</span>
          </div>
        </div>
      </Section>
    </div>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

interface ImmediateActionCardProps {
  action: string;
  timeframe: string;
  description: string;
  whyNow: string;
}

function ImmediateActionCard({ action, timeframe, description, whyNow }: ImmediateActionCardProps) {
  return (
    <div className="immediate-action-card">
      <div className="immediate-action-header">
        <h3 className="immediate-action-title">{action}</h3>
        <div className="immediate-action-time-badge">
          <span className="immediate-action-time">{timeframe}</span>
        </div>
      </div>
      <p className="immediate-action-description">{description}</p>
      <div className="immediate-action-why">
        <span className="immediate-action-why-label">Why now:</span>
        <span className="immediate-action-why-text">{whyNow}</span>
      </div>
      <div className="immediate-action-checkbox">
        <input type="checkbox" id={`action-${action.replace(/\s/g, '-')}`} />
        <label htmlFor={`action-${action.replace(/\s/g, '-')}`}>I&apos;ve completed this action</label>
      </div>
    </div>
  );
}

interface WeeklyFocusCardProps {
  week: string;
  theme: string;
  priorities: string[];
  avoidList: string[];
  successCriteria: string;
}

function WeeklyFocusCard({ week, theme, priorities, avoidList, successCriteria }: WeeklyFocusCardProps) {
  return (
    <div className="weekly-focus-card">
      <div className="weekly-focus-header">
        <span className="weekly-focus-week">{week}</span>
        <h3 className="weekly-focus-theme">{theme}</h3>
      </div>
      
      <div className="weekly-focus-priorities">
        <div className="weekly-focus-label">Priorities:</div>
        {priorities.map((priority, index) => (
          <div key={index} className="weekly-focus-item">
            <span className="weekly-focus-bullet">✓</span>
            <span className="weekly-focus-text">{priority}</span>
          </div>
        ))}
      </div>
      
      <div className="weekly-focus-avoid">
        <div className="weekly-focus-label">Avoid:</div>
        {avoidList.map((item, index) => (
          <div key={index} className="weekly-focus-item avoid">
            <span className="weekly-focus-bullet">✗</span>
            <span className="weekly-focus-text">{item}</span>
          </div>
        ))}
      </div>
      
      <div className="weekly-focus-success">
        <div className="weekly-focus-success-label">Success looks like:</div>
        <p className="weekly-focus-success-text">{successCriteria}</p>
      </div>
    </div>
  );
}

interface MonthlyMilestoneCardProps {
  milestone: string;
  focus: string;
  activities: string[];
  checkIn: string;
}

function MonthlyMilestoneCard({ milestone, focus, activities, checkIn }: MonthlyMilestoneCardProps) {
  return (
    <div className="monthly-milestone-card">
      <div className="monthly-milestone-header">
        <span className="monthly-milestone-time">{milestone}</span>
        <h3 className="monthly-milestone-focus">{focus}</h3>
      </div>
      
      <div className="monthly-milestone-activities">
        {activities.map((activity, index) => (
          <div key={index} className="monthly-milestone-item">
            <span className="monthly-milestone-bullet">•</span>
            <span className="monthly-milestone-text">{activity}</span>
          </div>
        ))}
      </div>
      
      <div className="monthly-milestone-checkin">
        <div className="monthly-milestone-checkin-label">Check-in question:</div>
        <p className="monthly-milestone-checkin-text">{checkIn}</p>
      </div>
    </div>
  );
}

interface SupportSystemCardProps {
  type: string;
  description: string;
  howToFind: string[];
  whatTheyDo: string[];
}

function SupportSystemCard({ type, description, howToFind, whatTheyDo }: SupportSystemCardProps) {
  return (
    <div className="support-system-card">
      <h3 className="support-system-type">{type}</h3>
      <p className="support-system-description">{description}</p>
      
      <div className="support-system-section">
        <div className="support-system-label">How to find:</div>
        {howToFind.map((item, index) => (
          <div key={index} className="support-system-item">
            <span className="support-system-bullet">•</span>
            <span className="support-system-text">{item}</span>
          </div>
        ))}
      </div>
      
      <div className="support-system-section">
        <div className="support-system-label">What they provide:</div>
        {whatTheyDo.map((item, index) => (
          <div key={index} className="support-system-item">
            <span className="support-system-bullet">✓</span>
            <span className="support-system-text">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface SetbackStrategyCardProps {
  setback: string;
  normalcy: string;
  response: string[];
  reframe: string;
}

function SetbackStrategyCard({ setback, normalcy, response, reframe }: SetbackStrategyCardProps) {
  return (
    <div className="setback-strategy-card">
      <h3 className="setback-title">{setback}</h3>
      <p className="setback-normalcy">{normalcy}</p>
      
      <div className="setback-response">
        <div className="setback-response-label">What to do:</div>
        {response.map((item, index) => (
          <div key={index} className="setback-response-item">
            <span className="setback-response-number">{index + 1}.</span>
            <span className="setback-response-text">{item}</span>
          </div>
        ))}
      </div>
      
      <div className="setback-reframe">
        <span className="setback-reframe-icon">💡</span>
        <span className="setback-reframe-text">{reframe}</span>
      </div>
    </div>
  );
}

interface LongTermStrategyCardProps {
  strategy: string;
  frequency: string;
  description: string;
  elements: string[];
}

function LongTermStrategyCard({ strategy, frequency, description, elements }: LongTermStrategyCardProps) {
  return (
    <div className="long-term-strategy-card">
      <div className="long-term-strategy-header">
        <h3 className="long-term-strategy-title">{strategy}</h3>
        <div className="long-term-strategy-frequency-badge">
          <span className="long-term-strategy-frequency">{frequency}</span>
        </div>
      </div>
      <p className="long-term-strategy-description">{description}</p>
      
      <div className="long-term-strategy-elements">
        <div className="long-term-strategy-elements-label">Include:</div>
        {elements.map((element, index) => (
          <div key={index} className="long-term-strategy-element-item">
            <span className="long-term-strategy-bullet">□</span>
            <span className="long-term-strategy-element-text">{element}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface ResourceCategoryCardProps {
  category: string;
  resources: Array<{ title: string; description: string }>;
}

function ResourceCategoryCard({ category, resources }: ResourceCategoryCardProps) {
  return (
    <div className="resource-category-card">
      <h3 className="resource-category-title">{category}</h3>
      <div className="resource-list">
        {resources.map((resource, index) => (
          <div key={index} className="resource-item">
            <span className="resource-title">{resource.title}</span>
            <span className="resource-description">{resource.description}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ActionBlueprintExercise() {
  return (
    <div className="action-blueprint-card">
      <h3 className="action-blueprint-title">My 30-Day Action Blueprint</h3>
      
      <div className="action-blueprint-section">
        <label className="action-blueprint-label">My primary habit for the next 30 days:</label>
        <textarea
          className="action-blueprint-input"
          placeholder="The one habit I will do every single day..."
        />
      </div>

      <div className="action-blueprint-section">
        <label className="action-blueprint-label">Specific time and place I will do it:</label>
        <textarea
          className="action-blueprint-input"
          placeholder="When and where exactly..."
        />
      </div>

      <div className="action-blueprint-section">
        <label className="action-blueprint-label">My accountability system:</label>
        <textarea
          className="action-blueprint-input"
          placeholder="Who/what will hold me accountable..."
        />
      </div>

      <div className="action-blueprint-section">
        <label className="action-blueprint-label">When I miss a day, I will:</label>
        <textarea
          className="action-blueprint-input"
          placeholder="My recovery plan..."
        />
      </div>

      <div className="action-blueprint-section">
        <label className="action-blueprint-label">How I will track my progress:</label>
        <textarea
          className="action-blueprint-input"
          placeholder="My tracking method..."
        />
      </div>

      <div className="action-blueprint-section">
        <label className="action-blueprint-label">My reward after 30 days of consistency:</label>
        <textarea
          className="action-blueprint-input"
          placeholder="How I'll celebrate..."
        />
      </div>
    </div>
  );
}

function FinalPledge() {
  return (
    <div className="final-pledge-card">
      <h3 className="final-pledge-title">My Pledge to Myself</h3>
      
      <div className="final-pledge-text">
        <p>I, <input type="text" className="pledge-name-input" placeholder="your name" />, commit to:</p>
        <ul className="pledge-list">
          <li>Showing up for myself every day, even when it&apos;s hard</li>
          <li>Being compassionate with myself when I fall short</li>
          <li>Returning to my practices quickly after setbacks</li>
          <li>Trusting the process even when results aren&apos;t immediate</li>
          <li>Celebrating progress, not just perfection</li>
          <li>Continuing to learn, grow, and evolve</li>
        </ul>
      </div>

      <div className="final-pledge-signature">
        <div className="signature-section">
          <label className="signature-label">Signature:</label>
          <input type="text" className="signature-input" placeholder="Sign your name" />
        </div>
        <div className="date-section">
          <label className="date-label">Date:</label>
          <input type="date" className="date-input" />
        </div>
      </div>
    </div>
  );
}

