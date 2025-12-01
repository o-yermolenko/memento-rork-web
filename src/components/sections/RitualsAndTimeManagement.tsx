import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './RitualsTimeManagement.css';

export function RitualsAndTimeManagement() {
  return (
    <div className="rituals-time-management-content">
      <Section>
        <h2 className="section-title">Rituals & Time Management</h2>
        <p className="paragraph">
          Time management isn&apos;t about cramming more tasks into your day—it&apos;s about designing your life so your most important work happens consistently, without constant decision-making or willpower depletion. Rituals are the key to this transformation.
        </p>
        <p className="paragraph">
          A ritual is a meaningful, intentional routine that anchors your day and creates psychological safety. Unlike mindless habits, rituals have purpose. They tell your brain: &quot;This is who we are. This is what we do.&quot; When your day is structured by rituals rather than reactive decisions, productivity becomes automatic and stress decreases dramatically.
        </p>
      </Section>

      <HighlightBox title="⏰ Key Insight">
        <p>
          You don&apos;t manage time—you manage energy, attention, and priorities. Rituals conserve your decision-making energy for what truly matters by making your most important actions automatic.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Why Rituals Transform Productivity</h2>
        <p className="paragraph">
          Understanding the psychology behind rituals reveals why they&apos;re more powerful than traditional time management tactics:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">🧠</span>
            <div>
              <strong>Decision fatigue elimination:</strong> Every decision depletes willpower. Rituals automate decisions, preserving mental energy for creative and strategic work
            </div>
          </li>
          <li>
            <span className="icon">🎯</span>
            <div>
              <strong>Identity reinforcement:</strong> Rituals aren&apos;t just actions—they&apos;re statements of identity. &quot;I&apos;m someone who writes every morning&quot; becomes self-fulfilling
            </div>
          </li>
          <li>
            <span className="icon">⚓</span>
            <div>
              <strong>Psychological anchoring:</strong> Rituals create predictable structure in an unpredictable world, reducing anxiety and increasing sense of control
            </div>
          </li>
          <li>
            <span className="icon">🔄</span>
            <div>
              <strong>Flow state triggers:</strong> Consistent rituals become cues that tell your brain it&apos;s time to focus, making it easier to enter deep work states
            </div>
          </li>
        </ul>
      </Section>

      <Section>
        <h2 className="section-title">The Difference: Routines vs. Rituals</h2>
        <p className="paragraph">
          Most people confuse routines with rituals. Understanding the distinction changes how you design your day:
        </p>
      </Section>

      <ComparisonCard
        type="Routine"
        description="A series of actions performed regularly, often on autopilot"
        example="Brushing teeth, checking email, making coffee"
        energy="Neutral or draining—can feel mechanical or mindless"
        purpose="Efficiency and habit maintenance"
        feeling="&quot;I have to do this&quot;"
      />

      <ComparisonCard
        type="Ritual"
        description="An intentional practice performed with presence and meaning"
        example="Morning journaling with coffee in your favorite spot, mindful tea preparation, sunset walk to transition from work"
        energy="Energizing and grounding—creates anticipation"
        purpose="Meaning, identity reinforcement, and psychological anchoring"
        feeling="&quot;I get to do this&quot; or &quot;This is who I am&quot;"
      />

      <HighlightBox title="🔄 Transformation Principle">
        <p>
          Any routine can become a ritual by adding intention and presence. The same morning coffee becomes a ritual when you prepare it mindfully, sit in a designated space, and use it as a moment of gratitude before your day begins.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The Power of Morning Rituals</h2>
        <p className="paragraph">
          How you start your morning determines the quality of your entire day. A strong morning ritual sets the tone, protects your energy, and ensures your priorities happen before reactive demands take over:
        </p>
      </Section>

      <MorningRitualCard
        ritual="The Grounding Start"
        duration="15-30 minutes"
        components={[
          'Wake naturally or with gentle alarm (not phone)',
          'No phone/screens for first hour',
          'Hydrate: Full glass of water',
          '5-10 minutes of movement (stretching, yoga, or walk)',
          '5 minutes of gratitude or intention-setting'
        ]}
        benefits="Preserves morning mental clarity, prevents reactive mode, establishes sense of control before external demands"
        bestFor="People who feel anxious or overwhelmed starting their day, those prone to morning stress"
      />

      <MorningRitualCard
        ritual="The Creative Launch"
        duration="60-90 minutes"
        components={[
          'Wake 1-2 hours before obligations',
          'No email/messages until after ritual',
          'Coffee/tea prepared mindfully',
          '30-60 minutes of deep creative work (writing, designing, strategizing)',
          '10 minutes journaling or planning'
        ]}
        benefits="Accomplishes most important work when mental energy peaks, creates momentum, protects creative time from interruption"
        bestFor="Creative professionals, writers, entrepreneurs, anyone with important strategic work"
      />

      <MorningRitualCard
        ritual="The Energized Warrior"
        duration="45-60 minutes"
        components={[
          'Wake early with purpose',
          'Cold shower or contrast shower',
          'Intense physical training (30-45 minutes)',
          'Protein-rich breakfast',
          'Review goals and priorities for day'
        ]}
        benefits="Maximum energy and mental clarity, confidence boost from physical achievement, stress resilience for challenging days"
        bestFor="High-performers, athletes, people facing stressful days, those who need physical outlet"
      />

      <MorningRitualCard
        ritual="The Mindful Professional"
        duration="30-45 minutes"
        components={[
          'Gentle wake-up, no rushing',
          '10 minutes meditation or breathwork',
          'Healthy breakfast eaten mindfully',
          'Review calendar and top 3 priorities',
          'Commute playlist or podcast that inspires'
        ]}
        benefits="Calm, focused energy throughout day, reduced reactivity, clearer decision-making, better stress management"
        bestFor="Busy professionals, parents, anyone managing multiple demands and needing sustained calm focus"
      />

      <Section>
        <h2 className="section-title">Evening Shutdown Rituals</h2>
        <p className="paragraph">
          Your evening ritual is equally important—it signals completion, prevents work-life bleed, and prepares quality rest. Without a clear shutdown, your mind stays activated, affecting sleep and recovery:
        </p>
      </Section>

      <EveningRitualCard
        ritual="The Complete Shutdown"
        duration="20-30 minutes"
        components={[
          'Review day: What worked? What didn\'t?',
          'Close all browser tabs and applications',
          'Write tomorrow\'s top 3 priorities',
          'Clear workspace physically',
          'Symbolic gesture (close laptop, put phone on charger in another room)'
        ]}
        benefits="Mental closure prevents rumination, prepares tomorrow so morning starts smoothly, physically separates work from rest"
        bestFor="Remote workers, entrepreneurs, anyone struggling with work-life boundaries"
      />

      <EveningRitualCard
        ritual="The Wind-Down Sequence"
        duration="60-90 minutes"
        components={[
          'Device-free hour before bed',
          'Dim lights, activate night mode',
          'Light dinner or herbal tea',
          'Gentle movement (stretching, yin yoga)',
          'Reading physical book or journaling',
          'Gratitude reflection'
        ]}
        benefits="Signals body it's time to rest, improves sleep quality, reduces anxiety and racing thoughts, creates transition space"
        bestFor="People with sleep difficulties, high-stress jobs, those who struggle to &quot;turn off&quot;"
      />

      <EveningRitualCard
        ritual="The Connection Ritual"
        duration="30-45 minutes"
        components={[
          'Dedicated family/partner time without devices',
          'Shared meal or activity',
          'Meaningful conversation about day',
          'Physical connection (hugs, cuddles)',
          'Coordinated bedtime routine with partner or kids'
        ]}
        benefits="Strengthens relationships, prevents isolation, creates positive memories, reduces relationship stress"
        bestFor="Parents, couples, anyone prioritizing relationships over endless productivity"
      />

      <Section>
        <h2 className="section-title">Work Transition Rituals</h2>
        <p className="paragraph">
          The most overlooked rituals are transitions—moments between activities. These micro-rituals prevent mental carryover and help you show up fully present for what&apos;s next:
        </p>
      </Section>

      <TransitionRitualCard
        transition="Starting Work"
        ritual="Take 3 deep breaths at your desk. Light a candle or turn on specific lighting. Put on instrumental music. Review your top 3 priorities. Set timer for first focus block."
        why="Creates clear boundary between personal and work mode. Signals brain that focused work begins now."
        duration="2-3 minutes"
      />

      <TransitionRitualCard
        transition="Ending Work"
        ritual="Complete the sentence: &quot;Today I accomplished...&quot; Close all tabs. Organize tomorrow's workspace. Physically stand up and stretch. Change clothes."
        why="Prevents incomplete tasks from haunting your evening. Creates psychological separation from work identity."
        duration="5 minutes"
      />

      <TransitionRitualCard
        transition="Between Deep Work Sessions"
        ritual="Stand and stretch for 2 minutes. Look out window at distance. Hydrate. Walk around. No screens during break."
        why="Rests eyes and mind, prevents decision fatigue, maintains energy for next session without digital distraction."
        duration="5-10 minutes"
      />

      <TransitionRitualCard
        transition="Before Important Meetings"
        ritual="Review agenda and desired outcome. Box breathing for 2 minutes. Stand in power pose for 1 minute. Drink water."
        why="Regulates nervous system, increases confidence, ensures clarity about meeting purpose and goals."
        duration="5 minutes"
      />

      <TransitionRitualCard
        transition="Arriving Home"
        ritual="Pause at door. Take 3 breaths. Put phone in designated spot. Change into comfortable clothes. Greet family with full presence."
        why="Shifts from work to personal mode. Prevents bringing work stress into home. Shows respect for family time."
        duration="3-5 minutes"
      />

      <HighlightBox title="🔄 Transition Mastery">
        <p>
          Most productivity loss happens in transitions. You finish one thing and get distracted by email, messages, or social media before starting the next. Ritual transitions create bridges that protect your focus and energy.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Time Blocking With Rituals</h2>
        <p className="paragraph">
          Time blocking is most effective when combined with rituals. The ritual signals the start of the block, making it easier to dive into focused work:
        </p>
      </Section>

      <TimeBlockCard
        block="Deep Work Block"
        timing="Morning (8-11 AM ideal for most people)"
        ritual="5-minute setup: silence phone, close email, instrumental music, top priority only, timer for 90 minutes"
        rules="No meetings, no email, no messages. Protected time for your most important creative or strategic work."
        example="Writing, design, strategy, complex problem-solving, learning"
      />

      <TimeBlockCard
        block="Administrative Block"
        timing="Early afternoon (1-3 PM)"
        ritual="Review task list, batch similar tasks, set timer for 60-90 minutes, allow email and messages during this block only"
        rules="All communication, quick tasks, scheduling, and reactive work happens here. Nothing creative or strategic."
        example="Email responses, scheduling, expense reports, quick calls, data entry"
      />

      <TimeBlockCard
        block="Meeting Block"
        timing="Late morning or afternoon (avoid peak creative hours)"
        ritual="5-minute prep before each: review agenda, clarify desired outcome, box breathing, ensure materials ready"
        rules="Batch meetings together when possible. Always have clear agenda and end time. Leave 5-minute buffer between meetings."
        example="Team syncs, client calls, 1-on-1s, stakeholder updates"
      />

      <TimeBlockCard
        block="Learning Block"
        timing="Evening or whenever energy allows focus but not peak creativity"
        ritual="Change environment, prepare beverage, gather materials, silence notifications, commit to single focus"
        rules="No multitasking. Take notes actively. Apply immediately what you learn. Track progress."
        example="Online courses, reading, skill development, industry research"
      />

      <TimeBlockCard
        block="Planning Block"
        timing="Friday afternoon or Sunday evening"
        ritual="Review past week, celebrate wins, assess what worked, plan next week's priorities, schedule deep work first"
        rules="Schedule your priorities before reactive tasks. Leave white space. Plan recovery time. Review monthly goals."
        example="Weekly review, goal setting, calendar planning, project roadmapping"
      />

      <Section>
        <h2 className="section-title">The Sacred &quot;No&quot;</h2>
        <p className="paragraph">
          Time management is as much about what you don&apos;t do as what you do. Protecting your rituals requires saying no to things that seem urgent but aren&apos;t important:
        </p>
      </Section>

      <SayNoCard
        situation="Meeting Requests During Deep Work"
        defaultResponse="&quot;I have a prior commitment during that time. Would [afternoon slot] work?&quot;"
        why="Your deep work ritual IS a prior commitment—to yourself. Don't apologize or over-explain."
        alternative="Offer specific alternative times during your meeting block"
      />

      <SayNoCard
        situation="Last-Minute Urgent Tasks"
        defaultResponse="&quot;I can prioritize this, but something else will need to wait. What should I deprioritize?&quot;"
        why="Everything can't be urgent. Force the requester to make the trade-off explicit."
        alternative="Handle truly urgent items during administrative block, not deep work time"
      />

      <SayNoCard
        situation="Social Plans That Conflict With Evening Ritual"
        defaultResponse="&quot;I need to be home by 8 PM tonight. Can we do [earlier time] or [different day]?&quot;"
        why="Your evening ritual protects your sleep and recovery. Occasional flexibility is fine; constant compromise isn't."
        alternative="Suggest weekend or earlier weekday meetups that don't compromise your routine"
      />

      <SayNoCard
        situation="Email/Slack Outside Work Hours"
        defaultResponse="[No response until morning]. Set auto-responder: &quot;I check messages between 9 AM - 6 PM. For emergencies, call.&quot;"
        why="Immediate responses train others to expect 24/7 availability. Boundaries require consistency."
        alternative="True emergencies are rare. Define what constitutes emergency-worthy interruption."
      />

      <SayNoCard
        situation="Requests to Skip Morning Ritual"
        defaultResponse="&quot;I'm not available before 9 AM. Would [later time] work?&quot;"
        why="Morning ritual is non-negotiable—it determines your entire day's quality. Protect it fiercely."
        alternative="Wake earlier if needed, but never sacrifice the ritual itself"
      />

      <HighlightBox title="🛡️ Boundary Principle">
        <p>
          People will respect your time exactly as much as you respect it. When you consistently protect your rituals, others learn to work around them. When you constantly compromise, you signal that your boundaries are negotiable.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The Weekly Architecture</h2>
        <p className="paragraph">
          Beyond daily rituals, structure your week with themes and rhythms. This creates predictability and reduces decision fatigue at the weekly level:
        </p>
      </Section>

      <WeeklyStructureCard
        day="Monday"
        theme="Planning & Strategy"
        focus="Week planning, goal review, strategic thinking, set priorities, schedule deep work blocks"
        energyLevel="Medium-High"
        rituals="Morning: Extended planning session. Afternoon: Quick-win tasks for momentum."
      />

      <WeeklyStructureCard
        day="Tuesday & Wednesday"
        theme="Deep Work Days"
        focus="Most demanding creative and strategic work, important projects, difficult problems"
        energyLevel="Highest"
        rituals="Protect entire mornings for deep work. Minimal meetings. Administrative work only in afternoon."
      />

      <WeeklyStructureCard
        day="Thursday"
        theme="Collaboration & Communication"
        focus="Meetings, calls, team collaboration, feedback sessions, stakeholder updates"
        energyLevel="Medium"
        rituals="Batch meetings in morning and early afternoon. Leave buffer time between for notes and processing."
      />

      <WeeklyStructureCard
        day="Friday"
        theme="Completion & Reflection"
        focus="Finish pending items, weekly review, organize workspace, plan next week, learning time"
        energyLevel="Medium-Low"
        rituals="Morning: Wrap up loose ends. Afternoon: Weekly review and planning. Evening: Early finish."
      />

      <WeeklyStructureCard
        day="Weekend"
        theme="Recovery & Personal"
        focus="Rest, relationships, hobbies, physical activity, nature, no work except absolute emergencies"
        energyLevel="Varies"
        rituals="Sunday evening: Light planning for week. Otherwise, complete work detachment and presence with life."
      />

      <Section>
        <h2 className="section-title">Common Time Management Mistakes</h2>
        <p className="paragraph">
          Avoid these errors that sabotage even the best-designed rituals:
        </p>
      </Section>

      <MistakeCard
        mistake="Calendar Tetris: Filling Every Minute"
        problem="No buffer time means you're constantly late, stressed, and have no space for thinking or transitions. Back-to-back everything is unsustainable."
        solution="Leave 25% of your calendar empty. Schedule 5-10 minute buffers between commitments. Block &quot;white space&quot; for thinking and catching up."
      />

      <MistakeCard
        mistake="Mistaking Busy for Productive"
        problem="Full calendar doesn't equal meaningful progress. You can be exhaustingly busy while accomplishing nothing that matters to your goals."
        solution="Every Sunday, ask: &quot;What would make this week meaningful?&quot; Schedule those things first. Everything else is secondary."
      />

      <MistakeCard
        mistake="No Morning Ritual: Starting Reactive"
        problem="Checking phone/email first thing activates stress response and reactive mode. You spend the day responding to others' priorities, never getting to yours."
        solution="First hour is sacred: no phone, no email. Invest in yourself before the world makes demands."
      />

      <MistakeCard
        mistake="Multitasking Instead of Single-Tasking"
        problem="Constant context-switching wastes up to 40% of productive time and significantly reduces work quality. Your brain needs 15-20 minutes to refocus after interruption."
        solution="One task at a time. Close all tabs except what you're working on. Phone on airplane mode during deep work."
      />

      <MistakeCard
        mistake="No Energy Management: Treating All Hours Equally"
        problem="Your cognitive capacity isn't constant throughout the day. Doing creative work at 3 PM when you're mentally fried is inefficient."
        solution="Match task difficulty to energy level. Deep work in peak hours (morning for most). Admin work in low-energy afternoon."
      />

      <MistakeCard
        mistake="Over-Optimistic Time Estimates"
        problem="Underestimating task duration leads to constant rushing, stress, and unfinished work. You feel perpetually behind."
        solution="Multiply time estimates by 1.5-2x. Track how long tasks actually take. Build in buffer time for unexpected issues."
      />

      <Section>
        <h2 className="section-title">Building Your Personal Ritual System</h2>
        <p className="paragraph">
          Create a comprehensive ritual system that works for your specific life, energy patterns, and goals:
        </p>
      </Section>

      <RitualSystemExercise />

      <Section>
        <h2 className="section-title">The 30-Day Ritual Challenge</h2>
        <p className="paragraph">
          Establishing new rituals requires commitment. Use this progressive implementation:
        </p>
      </Section>

      <ChallengePhaseCard
        phase="Week 1: Foundation"
        focus="Establish ONE morning ritual only"
        commitment="Same time, same sequence, every day for 7 days. Nothing else changes."
        success="You wake up and immediately execute your ritual without thinking. It feels automatic."
      />

      <ChallengePhaseCard
        phase="Week 2: Evening Addition"
        focus="Add ONE evening shutdown ritual"
        commitment="Continue morning ritual. Add consistent evening sequence. Two anchors now frame your day."
        success="You naturally complete evening ritual before bed. Your morning ritual still feels easy."
      />

      <ChallengePhaseCard
        phase="Week 3: Transitions"
        focus="Add 2-3 transition rituals"
        commitment="Morning and evening solid. Now add: work start, work end, and one other key transition."
        success="You notice you feel more present and less scattered between activities."
      />

      <ChallengePhaseCard
        phase="Week 4: Integration & Refinement"
        focus="Polish and optimize all rituals"
        commitment="All rituals feel natural. Fine-tune timing, sequence, or components that don't feel right."
        success="Your day flows smoothly. You feel in control. Rituals require almost no willpower."
      />

      <HighlightBox title="📅 Implementation Truth">
        <p>
          Don&apos;t try to implement everything at once. Start with morning ritual only. Master it for 2 weeks before adding anything else. Slow, sequential implementation creates lasting change. Rapid, comprehensive overhauls create overwhelm and failure.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Protecting Your Rituals When Life Gets Chaotic</h2>
        <p className="paragraph">
          Life inevitably gets messy. Here&apos;s how to maintain core rituals even during disruption:
        </p>
      </Section>

      <ProtectionStrategyCard
        situation="Travel or Disrupted Schedule"
        strategy="Maintain 2-3 core elements of your morning ritual even if timing or location changes"
        example="If normal ritual is 30 minutes, do compressed 10-minute version: hydrate, 5-minute movement, 5-minute gratitude"
        principle="Partial ritual beats no ritual. Consistency matters more than perfection."
      />

      <ProtectionStrategyCard
        situation="Sick or Extremely Low Energy"
        strategy="Switch to &quot;maintenance mode&quot;—minimal version that maintains identity without depleting you further"
        example="If you can't do full morning routine, just sit with coffee for 5 minutes without phone. That's enough."
        principle="Showing up, even minimally, preserves the identity and makes return easier."
      />

      <ProtectionStrategyCard
        situation="Family or Social Obligations"
        strategy="Communicate needs in advance. Offer compromise: shortened ritual or different timing, but non-negotiable core"
        example="&quot;I need 20 minutes for my morning routine. I can wake earlier to make sure family time isn't affected.&quot;"
        principle="People respect what you protect consistently. Ask for what you need."
      />

      <ProtectionStrategyCard
        situation="Work Crisis or Deadline"
        strategy="Protect morning ritual—it's your foundation. Compress or skip evening if necessary, but morning is sacred"
        example="Even during crisis week, maintain morning ritual. It ensures you bring your best self to the challenge."
        principle="Morning ritual prevents crisis from becoming chronic stress. It's your reset button."
      />

      <Section>
        <h2 className="section-title">Measuring Ritual Success</h2>
        <p className="paragraph">
          Track these indicators to know your ritual system is working:
        </p>
      </Section>

      <SuccessMetricCard
        metric="Ritual Completion Rate"
        measurement="Percentage of days you complete core rituals"
        target="80%+ (5-6 days per week minimum)"
        whatItMeans="Below 80% means rituals aren't sustainable. Simplify or adjust timing."
      />

      <SuccessMetricCard
        metric="Energy Stability"
        measurement="Consistency of energy throughout day; fewer crashes"
        target="Steady energy without extreme highs/lows"
        whatItMeans="Morning ritual regulates nervous system. Evening ritual improves sleep. Both stabilize daily energy."
      />

      <SuccessMetricCard
        metric="Priority Completion"
        measurement="Top 3 priorities accomplished before reactive work"
        target="2-3 of top 3 daily priorities completed by noon"
        whatItMeans="Morning ritual protects focus for what matters most. Afternoon reactivity doesn't derail progress."
      />

      <SuccessMetricCard
        metric="Decision Quality"
        measurement="How often you make decisions you later regret or need to reverse"
        target="Fewer impulsive decisions, more thoughtful choices"
        whatItMeans="Rituals reduce decision fatigue. Better cognitive resources available for important choices."
      />

      <SuccessMetricCard
        metric="Stress Level"
        measurement="Subjective stress rating (1-10) and physical stress indicators"
        target="Reduced baseline stress, faster recovery from stressful events"
        whatItMeans="Structured days reduce anxiety. Rituals create sense of control. Evening rituals prevent rumination."
      />

      <Section>
        <h2 className="section-title">Advanced Time Management Concepts</h2>
        <p className="paragraph">
          Once basic rituals are established, these advanced principles multiply effectiveness:
        </p>
      </Section>

      <AdvancedConceptCard
        concept="Energy ROI: Return on Time Investment"
        explanation="Not all productive hours are equal. One hour of deep work in peak state equals 3-4 hours of fragmented work in low energy. Optimize for high-value hours, not total hours worked."
        application="Protect 8-11 AM for your most important work. Schedule meetings and admin for afternoon when energy naturally dips."
      />

      <AdvancedConceptCard
        concept="The 80/20 of Time: Pareto Principle"
        explanation="20% of your activities produce 80% of your results. Most of what fills your calendar has minimal impact on what actually matters. Ruthlessly cut the 80%."
        application="Every month, audit your time. What activities produced real results? What was just busy work? Eliminate or delegate the low-impact majority."
      />

      <AdvancedConceptCard
        concept="Task Batching: Minimize Context Switching"
        explanation="Grouping similar tasks reduces cognitive load and increases efficiency. Each context switch costs 15-20 minutes of refocus time."
        application="Batch all admin tasks in one block. Batch all meetings together. Batch all email responses. Never scatter similar tasks throughout day."
      />

      <AdvancedConceptCard
        concept="The 2-Minute Rule"
        explanation="If something takes less than 2 minutes, do it immediately. Otherwise, schedule it. Prevents small tasks from accumulating and creating mental burden."
        application="Quick responses, simple decisions, easy logistics—handle immediately during admin block. Everything else goes into task system."
      />

      <AdvancedConceptCard
        concept="Default Calendar: Pre-Scheduled Life"
        explanation="Your ideal week should be 80% pre-scheduled with rituals, deep work blocks, exercise, and recovery. Only 20% remains flexible for the unexpected."
        application="Create recurring calendar blocks for all rituals and important activities. Protect them. Schedule around them, not through them."
      />

      <HighlightBox title="🎯 Ultimate Principle">
        <p>
          You can&apos;t manage time—it passes regardless. You can only manage yourself within time. Rituals give you the structure, energy, and focus to consistently show up as the person you want to be, doing the work that actually matters.
        </p>
      </HighlightBox>

      <Section>
        <div className="commitment-section">
          <label className="commitment-prompt">My ritual and time management commitment:</label>
          <textarea
            className="commitment-input"
            placeholder="Write your commitment to building rituals and managing your time intentionally. Which ritual will you start with? When will you begin?"
          />
        </div>
      </Section>
    </div>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

interface ComparisonCardProps {
  type: string;
  description: string;
  example: string;
  energy: string;
  purpose: string;
  feeling: string;
}

function ComparisonCard({ type, description, example, energy, purpose, feeling }: ComparisonCardProps) {
  return (
    <div className="comparison-card">
      <h3 className="comparison-type">{type}</h3>
      
      <div className="comparison-section">
        <div className="comparison-label">Definition:</div>
        <p className="comparison-text">{description}</p>
      </div>
      <div className="comparison-section">
        <div className="comparison-label">Example:</div>
        <p className="comparison-text">{example}</p>
      </div>
      <div className="comparison-section">
        <div className="comparison-label">Energy:</div>
        <p className="comparison-text">{energy}</p>
      </div>
      <div className="comparison-section">
        <div className="comparison-label">Purpose:</div>
        <p className="comparison-text">{purpose}</p>
      </div>
      <div className="comparison-feeling">
        <div className="comparison-feeling-label">Internal experience:</div>
        <p className="comparison-feeling-text">{feeling}</p>
      </div>
    </div>
  );
}

interface MorningRitualCardProps {
  ritual: string;
  duration: string;
  components: string[];
  benefits: string;
  bestFor: string;
}

function MorningRitualCard({ ritual, duration, components, benefits, bestFor }: MorningRitualCardProps) {
  return (
    <div className="ritual-card">
      <div className="ritual-header">
        <h3 className="ritual-name">{ritual}</h3>
        <div className="ritual-duration-badge">
          <span className="ritual-duration-text">{duration}</span>
        </div>
      </div>
      <div className="ritual-components">
        <div className="ritual-components-label">Components:</div>
        {components.map((component, index) => (
          <div key={index} className="ritual-component-item">
            <span className="ritual-component-bullet">•</span>
            <span className="ritual-component-text">{component}</span>
          </div>
        ))}
      </div>
      <div className="ritual-benefits">
        <div className="ritual-benefits-label">Benefits:</div>
        <p className="ritual-benefits-text">{benefits}</p>
      </div>
      <div className="ritual-best-for">
        <div className="ritual-best-for-label">Best for:</div>
        <p className="ritual-best-for-text">{bestFor}</p>
      </div>
    </div>
  );
}

interface EveningRitualCardProps {
  ritual: string;
  duration: string;
  components: string[];
  benefits: string;
  bestFor: string;
}

function EveningRitualCard({ ritual, duration, components, benefits, bestFor }: EveningRitualCardProps) {
  return (
    <div className="ritual-card">
      <div className="ritual-header">
        <h3 className="ritual-name">{ritual}</h3>
        <div className="ritual-duration-badge">
          <span className="ritual-duration-text">{duration}</span>
        </div>
      </div>
      <div className="ritual-components">
        <div className="ritual-components-label">Components:</div>
        {components.map((component, index) => (
          <div key={index} className="ritual-component-item">
            <span className="ritual-component-bullet">•</span>
            <span className="ritual-component-text">{component}</span>
          </div>
        ))}
      </div>
      <div className="ritual-benefits">
        <div className="ritual-benefits-label">Benefits:</div>
        <p className="ritual-benefits-text">{benefits}</p>
      </div>
      <div className="ritual-best-for">
        <div className="ritual-best-for-label">Best for:</div>
        <p className="ritual-best-for-text">{bestFor}</p>
      </div>
    </div>
  );
}

interface TransitionRitualCardProps {
  transition: string;
  ritual: string;
  why: string;
  duration: string;
}

function TransitionRitualCard({ transition, ritual, why, duration }: TransitionRitualCardProps) {
  return (
    <div className="transition-card">
      <div className="transition-header">
        <h3 className="transition-title">{transition}</h3>
        <div className="transition-duration-badge">
          <span className="transition-duration-text">{duration}</span>
        </div>
      </div>
      <div className="transition-ritual">
        <div className="transition-ritual-label">Ritual:</div>
        <p className="transition-ritual-text">{ritual}</p>
      </div>
      <div className="transition-why">
        <div className="transition-why-label">Why it works:</div>
        <p className="transition-why-text">{why}</p>
      </div>
    </div>
  );
}

interface TimeBlockCardProps {
  block: string;
  timing: string;
  ritual: string;
  rules: string;
  example: string;
}

function TimeBlockCard({ block, timing, ritual, rules, example }: TimeBlockCardProps) {
  return (
    <div className="block-card">
      <h3 className="block-name">{block}</h3>
      <p className="block-timing">{timing}</p>
      <div className="block-section">
        <div className="block-section-label">Setup ritual:</div>
        <p className="block-section-text">{ritual}</p>
      </div>
      <div className="block-section">
        <div className="block-section-label">Rules:</div>
        <p className="block-section-text">{rules}</p>
      </div>
      <div className="block-example">
        <div className="block-example-label">Example activities:</div>
        <p className="block-example-text">{example}</p>
      </div>
    </div>
  );
}

interface SayNoCardProps {
  situation: string;
  defaultResponse: string;
  why: string;
  alternative: string;
}

function SayNoCard({ situation, defaultResponse, why, alternative }: SayNoCardProps) {
  return (
    <div className="say-no-card">
      <h3 className="say-no-situation">{situation}</h3>
      <div className="say-no-response">
        <div className="say-no-response-label">Say this:</div>
        <p className="say-no-response-text">{defaultResponse}</p>
      </div>
      <div className="say-no-why">
        <div className="say-no-why-label">Why:</div>
        <p className="say-no-why-text">{why}</p>
      </div>
      <div className="say-no-alternative">
        <div className="say-no-alternative-label">Alternative:</div>
        <p className="say-no-alternative-text">{alternative}</p>
      </div>
    </div>
  );
}

interface WeeklyStructureCardProps {
  day: string;
  theme: string;
  focus: string;
  energyLevel: string;
  rituals: string;
}

function WeeklyStructureCard({ day, theme, focus, energyLevel, rituals }: WeeklyStructureCardProps) {
  return (
    <div className="weekly-card">
      <div className="weekly-header">
        <h3 className="weekly-day">{day}</h3>
        <div className="weekly-energy-badge">
          <span className="weekly-energy-text">{energyLevel}</span>
        </div>
      </div>
      <p className="weekly-theme">{theme}</p>
      <div className="weekly-section">
        <div className="weekly-section-label">Focus:</div>
        <p className="weekly-section-text">{focus}</p>
      </div>
      <div className="weekly-rituals">
        <div className="weekly-rituals-label">Daily rituals:</div>
        <p className="weekly-rituals-text">{rituals}</p>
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
        <span className="mistake-solution-icon">✓</span>
        <div className="mistake-solution-content">
          <div className="mistake-solution-label">Solution:</div>
          <p className="mistake-solution-text">{solution}</p>
        </div>
      </div>
    </div>
  );
}

function RitualSystemExercise() {
  return (
    <div className="system-card">
      <h3 className="system-title">Design Your Personal Ritual System</h3>
      
      <div className="system-section">
        <label className="system-label">My Morning Ritual (non-negotiable elements):</label>
        <textarea
          className="system-input"
          placeholder="Example: Wake 6 AM, no phone, water, 10-min journal, coffee with gratitude..."
        />
      </div>

      <div className="system-section">
        <label className="system-label">My Evening Shutdown Ritual:</label>
        <textarea
          className="system-input"
          placeholder="Example: Review day, write tomorrow's top 3, close all tabs, 30 min device-free before bed..."
        />
      </div>

      <div className="system-section">
        <label className="system-label">My 3 Most Important Transition Rituals:</label>
        <textarea
          className="system-input"
          placeholder="Example: Work start (3 breaths + priorities), Work end (stretch + organize), Arriving home (pause at door)..."
        />
      </div>

      <div className="system-section">
        <label className="system-label">My Peak Productivity Hours (when I'll protect deep work):</label>
        <textarea
          className="system-input"
          placeholder="Example: 8-11 AM daily, no meetings, phone silenced, most important work only..."
        />
      </div>

      <div className="system-section">
        <label className="system-label">My Weekly Theme/Structure:</label>
        <textarea
          className="system-input"
          placeholder="Example: Mon=planning, Tue/Wed=deep work, Thu=meetings, Fri=wrap-up & learning..."
        />
      </div>
    </div>
  );
}

interface ChallengePhaseCardProps {
  phase: string;
  focus: string;
  commitment: string;
  success: string;
}

function ChallengePhaseCard({ phase, focus, commitment, success }: ChallengePhaseCardProps) {
  return (
    <div className="challenge-card">
      <h3 className="challenge-phase">{phase}</h3>
      <div className="challenge-section">
        <div className="challenge-section-label">Focus:</div>
        <p className="challenge-section-text">{focus}</p>
      </div>
      <div className="challenge-section">
        <div className="challenge-section-label">Your commitment:</div>
        <p className="challenge-section-text">{commitment}</p>
      </div>
      <div className="challenge-success">
        <div className="challenge-success-label">Success looks like:</div>
        <p className="challenge-success-text">{success}</p>
      </div>
    </div>
  );
}

interface ProtectionStrategyCardProps {
  situation: string;
  strategy: string;
  example: string;
  principle: string;
}

function ProtectionStrategyCard({ situation, strategy, example, principle }: ProtectionStrategyCardProps) {
  return (
    <div className="protection-card">
      <h3 className="protection-situation">{situation}</h3>
      <div className="protection-section">
        <div className="protection-section-label">Strategy:</div>
        <p className="protection-section-text">{strategy}</p>
      </div>
      <div className="protection-example">
        <div className="protection-example-label">Example:</div>
        <p className="protection-example-text">{example}</p>
      </div>
      <div className="protection-principle">
        <div className="protection-principle-label">Principle:</div>
        <p className="protection-principle-text">{principle}</p>
      </div>
    </div>
  );
}

interface SuccessMetricCardProps {
  metric: string;
  measurement: string;
  target: string;
  whatItMeans: string;
}

function SuccessMetricCard({ metric, measurement, target, whatItMeans }: SuccessMetricCardProps) {
  return (
    <div className="metric-card">
      <h3 className="metric-name">{metric}</h3>
      <div className="metric-section">
        <div className="metric-section-label">How to measure:</div>
        <p className="metric-section-text">{measurement}</p>
      </div>
      <div className="metric-target">
        <div className="metric-target-label">Target:</div>
        <p className="metric-target-text">{target}</p>
      </div>
      <div className="metric-meaning">
        <div className="metric-meaning-label">What it means:</div>
        <p className="metric-meaning-text">{whatItMeans}</p>
      </div>
    </div>
  );
}

interface AdvancedConceptCardProps {
  concept: string;
  explanation: string;
  application: string;
}

function AdvancedConceptCard({ concept, explanation, application }: AdvancedConceptCardProps) {
  return (
    <div className="concept-card">
      <h3 className="concept-title">{concept}</h3>
      <p className="concept-explanation">{explanation}</p>
      <div className="concept-application">
        <div className="concept-application-label">How to apply:</div>
        <p className="concept-application-text">{application}</p>
      </div>
    </div>
  );
}
