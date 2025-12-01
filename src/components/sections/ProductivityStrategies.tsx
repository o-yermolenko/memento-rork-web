import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './ProductivityStrategies.css';

export function ProductivityStrategies() {
  return (
    <div className="productivity-strategies-content">
      <Section>
        <h2 className="section-title">Productivity Strategies</h2>
        <p className="paragraph">
          Productivity isn&apos;t about doing more—it&apos;s about doing what matters most with your limited time and energy. The most productive people aren&apos;t the busiest; they&apos;re the most strategic about what they do, when they do it, and how they protect their focus.
        </p>
        <p className="paragraph">
          These evidence-based strategies transform how you work. They&apos;re not productivity hacks or tricks—they&apos;re fundamental frameworks that compound over time. Master these strategies, and you&apos;ll accomplish more in less time while experiencing less stress and burnout.
        </p>
      </Section>

      <HighlightBox title="🎯 Key Insight">
        <p>
          The goal isn&apos;t to fill every hour with work—it&apos;s to accomplish what&apos;s truly important while preserving energy for life outside of work. Sustainable productivity creates results without sacrifice.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The Foundation: Energy Management Over Time Management</h2>
        <p className="paragraph">
          Traditional productivity advice focuses on managing time. But time is fixed—everyone has 24 hours. What varies dramatically is your energy, attention quality, and cognitive capacity throughout the day:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">⚡</span>
            <div>
              <strong>Peak cognitive hours:</strong> Most people have 2-4 hours of peak mental energy per day. Protect these hours ruthlessly for your most important work
            </div>
          </li>
          <li>
            <span className="icon">🔋</span>
            <div>
              <strong>Decision fatigue:</strong> Every decision depletes willpower. Automate and systematize decisions to preserve mental energy for what matters
            </div>
          </li>
          <li>
            <span className="icon">🎯</span>
            <div>
              <strong>Context switching costs:</strong> Switching between tasks wastes 40% of productive time. Single-tasking with blocks of uninterrupted focus multiplies output
            </div>
          </li>
          <li>
            <span className="icon">🧠</span>
            <div>
              <strong>Ultradian rhythms:</strong> Your brain works in 90-120 minute cycles of focus followed by need for rest. Work with your biology, not against it
            </div>
          </li>
        </ul>
      </Section>

      <Section>
        <h2 className="section-title">Strategy 1: The Eisenhower Matrix (Urgent vs. Important)</h2>
        <p className="paragraph">
          Most people confuse urgent with important. This framework helps you prioritize ruthlessly by separating what demands attention from what deserves attention:
        </p>
      </Section>

      <EisenhowerQuadrantCard
        quadrant="1"
        title="Urgent & Important"
        description="Crisis, deadlines, emergencies"
        action="DO IMMEDIATELY"
        examples={[
          'Critical deadline due today',
          'Emergency client issue',
          'Medical emergency',
          'Urgent family matter'
        ]}
        goal="Minimize time here through better planning and prevention"
      />

      <EisenhowerQuadrantCard
        quadrant="2"
        title="Not Urgent but Important"
        description="Strategic work, relationships, growth, prevention"
        action="SCHEDULE & PROTECT"
        examples={[
          'Strategic planning and thinking',
          'Relationship building',
          'Learning and skill development',
          'Health, exercise, and recovery',
          'Deep creative work on major projects'
        ]}
        goal="Spend MOST of your time here—this quadrant creates long-term results and prevents Quadrant 1 crises"
      />

      <EisenhowerQuadrantCard
        quadrant="3"
        title="Urgent but Not Important"
        description="Interruptions, some emails, some meetings"
        action="DELEGATE OR MINIMIZE"
        examples={[
          'Most email and messages',
          'Many meetings and calls',
          'Other people\'s requests',
          'Minor administrative tasks'
        ]}
        goal="Minimize dramatically—these feel urgent but don't move your goals forward"
      />

      <EisenhowerQuadrantCard
        quadrant="4"
        title="Not Urgent & Not Important"
        description="Time wasters, distractions, busywork"
        action="ELIMINATE COMPLETELY"
        examples={[
          'Mindless social media scrolling',
          'Excessive TV or streaming',
          'Gossip and drama',
          'Busywork that feels productive but isn\'t'
        ]}
        goal="Delete these activities—they provide neither urgency nor value"
      />

      <HighlightBox title="💎 Implementation Rule">
        <p>
          Block Quadrant 2 time FIRST each week before any Quadrant 3 activities get scheduled. If you don&apos;t protect strategic time, urgent-but-unimportant tasks will fill your calendar by default.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Strategy 2: Deep Work Blocks</h2>
        <p className="paragraph">
          Deep work is the ability to focus without distraction on cognitively demanding tasks. It&apos;s becoming rare—and therefore extremely valuable. Most people never experience true deep work because they never create the conditions for it:
        </p>
      </Section>

      <DeepWorkCard
        principle="Single-Tasking in 90-Minute Blocks"
        setup={[
          'Clear workspace: one task only, no clutter',
          'Close all apps except what you need',
          'Phone on airplane mode or in another room',
          'Block calendar: show as busy, no interruptions',
          'Set timer for 90 minutes'
        ]}
        during="Work on ONE thing only. When distractions arise, write them down for later and return to task. No email, no messages, no multitasking."
        after="Take 10-15 minute break: move, hydrate, look at distance, no screens. Then decide: another block or switch to different work."
        results="90 minutes of deep work produces more quality output than 3-4 hours of distracted, multitasking work"
      />

      <Section>
        <h2 className="section-title">The 4 Rules of Deep Work</h2>
        <p className="paragraph">
          Creating deep work capability requires intentional practice and environmental design:
        </p>
      </Section>

      <DeepWorkRuleCard
        rule="1"
        title="Work Deeply"
        description="Schedule deep work blocks like meetings—non-negotiable appointments with yourself. Protect them as fiercely as client meetings."
        howTo="Block 2-4 hours each morning for deep work. Put on calendar as recurring. Treat as sacred. Never reschedule for anything non-emergency."
      />

      <DeepWorkRuleCard
        rule="2"
        title="Embrace Boredom"
        description="Constant stimulation destroys your ability to concentrate. Practice being bored without reaching for distractions."
        howTo="Wait in lines without checking phone. Take walks without podcasts. Eat meals without screens. Train your attention muscle."
      />

      <DeepWorkRuleCard
        rule="3"
        title="Quit Social Media (or Radically Reduce)"
        description="Social media is engineered to fragment your attention. It trains your brain for distraction, making deep focus nearly impossible."
        howTo="Delete social apps from phone. Check only on computer at scheduled times (e.g., 15 minutes after lunch). Track how time was actually spent."
      />

      <DeepWorkRuleCard
        rule="4"
        title="Drain the Shallows"
        description="Shallow work (email, meetings, admin) expands to fill available time. Contain it ruthlessly or it will consume your day."
        howTo="Batch all shallow work in one afternoon block. Set strict time limits. Use templates and automation. Say no to low-value meetings."
      />

      <Section>
        <h2 className="section-title">Strategy 3: The Ivy Lee Method (Rule of 6)</h2>
        <p className="paragraph">
          This century-old strategy remains one of the most effective for daily productivity. Its power lies in its simplicity and forced prioritization:
        </p>
      </Section>

      <IvyLeeStepCard
        step="1"
        instruction="End each day by writing down 6 tasks for tomorrow"
        why="Forces conscious prioritization instead of reactive morning scrambling. Prevents decision fatigue at start of day."
        detail="Only 6—not 10, not 15. Constrain forces you to be ruthless about what actually matters."
      />

      <IvyLeeStepCard
        step="2"
        instruction="Prioritize those 6 in order of true importance"
        why="Importance = long-term impact, not urgency. What will matter in 6 months? That's #1."
        detail="Be honest about importance. Don't let urgency or ease determine order."
      />

      <IvyLeeStepCard
        step="3"
        instruction="Tomorrow, work on #1 until it's complete"
        why="Starting with #1 ensures your best energy goes to your most important work. Even if nothing else gets done, you've accomplished what matters most."
        detail="Don't touch #2 until #1 is finished or at a stopping point. No multitasking."
      />

      <IvyLeeStepCard
        step="4"
        instruction="Then move to #2, then #3..."
        why="Sequential single-tasking beats scattered multitasking. Quality focus on each task produces better results faster."
        detail="If you only complete 1-3 tasks, that's success—you did the most important work."
      />

      <IvyLeeStepCard
        step="5"
        instruction="Move unfinished tasks to tomorrow's list"
        why="If a task never makes the top 3, ask: Is this actually important? Maybe it should be deleted."
        detail="Chronic unfinished tasks reveal priorities misalignment or overcommitment."
      />

      <HighlightBox title="📊 Historical Proof">
        <p>
          In 1918, Charles Schwab (one of the richest men in America) paid consultant Ivy Lee $25,000 for this advice—equivalent to $400,000 today. He credited it with turning around his company&apos;s productivity. Simple doesn&apos;t mean ineffective.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Strategy 4: The Pomodoro Technique (Time Boxing)</h2>
        <p className="paragraph">
          For tasks you resist or struggle to start, the Pomodoro Technique makes daunting work manageable through structured intervals:
        </p>
      </Section>

      <PomodoroCard
        component="Work Period: 25 Minutes"
        description="Set timer for 25 minutes. Work with complete focus on one task. No interruptions allowed—if something comes up, note it and return to task."
        why="25 minutes is short enough to maintain intense focus, long enough to make progress. Knowing a break is coming makes it easier to resist distractions."
      />

      <PomodoroCard
        component="Break: 5 Minutes"
        description="Stand up, move, hydrate, look at distance, stretch. No work, no screens. Complete mental rest."
        why="Brief breaks prevent burnout and decision fatigue. Movement and distance vision rest your eyes and recharge focus."
      />

      <PomodoroCard
        component="Repeat: 4 Rounds"
        description="After 4 pomodoros (2 hours of work), take longer 15-30 minute break. Walk, eat, rest, recharge fully before next session."
        why="Matches your brain's ultradian rhythms. Sustained focus requires regular recovery periods."
      />

      <Section>
        <h2 className="section-title">Pomodoro Adaptations</h2>
        <p className="paragraph">
          Adjust the technique to match your work and energy patterns:
        </p>
      </Section>

      <PomodoroVariationCard
        variation="Extended Pomodoro: 50/10"
        description="50 minutes work, 10 minutes break"
        bestFor="Deep work sessions when you're in flow and 25 minutes feels too short"
      />

      <PomodoroVariationCard
        variation="Micro Pomodoro: 15/3"
        description="15 minutes work, 3 minutes break"
        bestFor="Tasks you're avoiding, days when focus is difficult, getting started on overwhelming projects"
      />

      <PomodoroVariationCard
        variation="Reverse Pomodoro"
        description="Work until you lose focus, then take proportional break (60 min work = 15 min break)"
        bestFor="Flexible schedules, creative work, when you need to ride flow states of varying lengths"
      />

      <Section>
        <h2 className="section-title">Strategy 5: Eat the Frog (Tackle Hardest Task First)</h2>
        <p className="paragraph">
          Your willpower and decision-making capacity are highest in the morning and decline throughout the day. Use peak energy for peak-difficulty work:
        </p>
      </Section>

      <EatTheFrogCard
        principle="Identify Your &quot;Frog&quot;"
        description="Your frog is the most important, most difficult, or most avoided task on your list. The one that will have the biggest impact if completed."
        howTo="Ask: What task, if completed today, would make everything else easier or unnecessary? That's your frog."
      />

      <EatTheFrogCard
        principle="Do It First Thing"
        description="Before email, before meetings, before anything else—tackle your frog. Protect morning hours for this."
        howTo="Start work by immediately opening the project or task that's your frog. No warm-up tasks. Jump directly into the hard thing."
      />

      <EatTheFrogCard
        principle="No Distractions Until Frog Is Eaten"
        description="Email, messages, social media, news—all forbidden until frog is complete or significant progress is made."
        howTo="Create physical barrier: phone in drawer, email closed, door closed. Make distractions physically difficult to access."
      />

      <HighlightBox title="🐸 Mark Twain Wisdom">
        <p>
          &quot;If it&apos;s your job to eat a frog, it&apos;s best to do it first thing in the morning. And if it&apos;s your job to eat two frogs, it&apos;s best to eat the biggest one first.&quot; Most productivity anxiety comes from avoiding the thing you know you should do.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Strategy 6: The Two-Minute Rule</h2>
        <p className="paragraph">
          Small tasks accumulate and create mental burden. This simple rule prevents minor tasks from becoming overwhelming:
        </p>
      </Section>

      <TwoMinuteRuleCard
        scenario="If It Takes Less Than 2 Minutes"
        action="DO IT NOW"
        examples={[
          'Responding to simple emails',
          'Filing documents',
          'Scheduling appointments',
          'Quick text responses',
          'Putting things away'
        ]}
        why="Tracking and remembering 2-minute tasks costs more mental energy than just completing them immediately"
      />

      <TwoMinuteRuleCard
        scenario="If It Takes More Than 2 Minutes"
        action="SCHEDULE IT OR CAPTURE IT"
        examples={[
          'Add to task list with priority',
          'Schedule specific time block',
          'Delegate to someone else',
          'Delete if not truly important'
        ]}
        why="Don't interrupt deep work for non-urgent tasks. Capture and schedule for later administrative blocks."
      />

      <Section>
        <h2 className="section-title">Strategy 7: Batching Similar Tasks</h2>
        <p className="paragraph">
          Context switching is expensive. Grouping similar tasks minimizes cognitive load and increases efficiency dramatically:
        </p>
      </Section>

      <BatchingCard
        taskType="Email & Messages"
        batchingStrategy="Check and respond 2-3 times daily at scheduled times only (e.g., 11 AM, 2 PM, 4:30 PM)"
        timeSaved="Saves 2-3 hours per day compared to constant checking"
        implementation="Turn off all notifications. Set auto-responder with your email schedule. Batch process all messages in 30-45 minute blocks."
      />

      <BatchingCard
        taskType="Meetings & Calls"
        batchingStrategy="Schedule all meetings on same 1-2 days per week, or batch in afternoon blocks only"
        timeSaved="Protects 3-4 full mornings for deep work instead of fragmented calendar"
        implementation="Set calendar availability. Offer specific time slots. Decline meetings that don't fit batch schedule unless truly critical."
      />

      <BatchingCard
        taskType="Administrative Work"
        batchingStrategy="Group all admin tasks (expense reports, scheduling, filing, planning) into one weekly 2-3 hour block"
        timeSaved="Completes in 2-3 focused hours what would take 5-6 hours if scattered throughout week"
        implementation="Friday afternoon works well. Create checklist of all recurring admin tasks. Process batch-style with templates and systems."
      />

      <BatchingCard
        taskType="Content Creation"
        batchingStrategy="Dedicate full days or half-days to creating multiple pieces of similar content at once"
        timeSaved="Creates 4-5 pieces in time it would take to create 2-3 separately"
        implementation="Research all topics at once. Write all drafts in sequence. Edit all together. Schedule all together. Stay in creative mode."
      />

      <BatchingCard
        taskType="Decision-Making"
        batchingStrategy="Collect decisions throughout week, make all similar decisions in one decision-making session"
        timeSaved="Reduces decision fatigue by making similar decisions in same mental context"
        implementation="Keep running list of pending decisions. Weekly or bi-weekly, review all and decide in batch using consistent framework."
      />

      <Section>
        <h2 className="section-title">Strategy 8: The 80/20 Rule (Pareto Principle)</h2>
        <p className="paragraph">
          80% of your results come from 20% of your efforts. Identifying and doubling down on your high-leverage activities multiplies productivity:
        </p>
      </Section>

      <ParetoAnalysisCard
        step="1"
        title="Track Your Activities for 1 Week"
        action="Log everything you do and how long it takes. Every task, meeting, project—everything."
        why="You can't optimize what you don't measure. Most people have no idea where time actually goes."
      />

      <ParetoAnalysisCard
        step="2"
        title="Identify Your 20%"
        action="Which activities produced the most value? Which moved your goals forward significantly? Which generated revenue or major outcomes?"
        why="These high-leverage activities deserve more time. Everything else should be minimized, delegated, or eliminated."
      />

      <ParetoAnalysisCard
        step="3"
        title="Eliminate or Delegate the 80%"
        action="Low-value activities that fill time but produce minimal results—cut them ruthlessly. Delegate what others can do. Automate what's repetitive."
        why="Every hour spent on low-value work is an hour not spent on high-value work. Opportunity cost is real."
      />

      <ParetoAnalysisCard
        step="4"
        title="Double Down on the 20%"
        action="Protect and expand time spent on high-leverage activities. Schedule them first. Develop systems to make them more effective."
        why="If 20% of activities produce 80% of results, doing more of that 20% compounds returns exponentially."
      />

      <HighlightBox title="💡 Radical Insight">
        <p>
          Most people could eliminate 50% of their activities with minimal impact on results. The challenge isn&apos;t identifying low-value work—it&apos;s having the courage to stop doing it. Busy feels productive; ruthless prioritization feels risky. But the latter creates actual results.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Strategy 9: Implementation Intentions</h2>
        <p className="paragraph">
          Vague goals fail. Specific if-then plans dramatically increase follow-through by removing decision-making in the moment:
        </p>
      </Section>

      <ImplementationIntentionCard
        format="If [TRIGGER], then I will [ACTION]"
        example1="If I sit at my desk in the morning, then I will immediately start my most important task before checking email"
        example2="If it's 2 PM, then I will batch process all email and messages for 30 minutes"
        example3="If someone requests a meeting during my deep work hours, then I will offer alternative time in my meeting block"
        why="Pre-deciding removes in-the-moment willpower battles. Your behavior becomes automatic when triggered by specific cues."
        howTo="Write 3-5 implementation intentions for your most important productivity behaviors. Review weekly. They become automatic within 2-3 weeks."
      />

      <Section>
        <h2 className="section-title">Strategy 10: The Power of No</h2>
        <p className="paragraph">
          Every yes to something unimportant is a no to something important. Protecting your productivity requires strategic refusal:
        </p>
      </Section>

      <SayingNoCard
        request="Meetings Without Clear Agenda"
        response="&quot;What's the agenda and desired outcome? If we can accomplish this via email or quick call, that would be more efficient.&quot;"
        alternative="Offer 15-minute call instead of 60-minute meeting. Or handle via email/Slack if truly simple."
      />

      <SayingNoCard
        request="Low-Priority Projects"
        response="&quot;I'm focused on [current priority] through [date]. I can revisit this afterward if it's still relevant.&quot;"
        alternative="Suggest someone else who might be better suited. Or ask: &quot;Which current priority should I deprioritize?&quot;"
      />

      <SayingNoCard
        request="Social Obligations During Work Hours"
        response="&quot;I'm working until [time]. Would [evening/weekend] work instead?&quot;"
        alternative="Protect work hours. Suggest alternative that doesn't compromise productivity or self-care time."
      />

      <SayingNoCard
        request="Urgent But Not Important Tasks"
        response="&quot;I can't prioritize this right now. If it's truly urgent, what should I stop working on instead?&quot;"
        alternative="Force the requester to articulate the trade-off. Often reveals the request isn't actually urgent."
      />

      <Section>
        <h2 className="section-title">Common Productivity Killers</h2>
        <p className="paragraph">
          Knowing what destroys productivity is as important as knowing what creates it:
        </p>
      </Section>

      <ProductivityKillerCard
        killer="Notifications & Interruptions"
        cost="Average 23 minutes to refocus after each interruption. 10 interruptions = 3.8 hours of lost productive time daily."
        solution="Turn off ALL notifications except critical ones. Set phone to Do Not Disturb. Close email. Batch check messages at scheduled times only."
      />

      <ProductivityKillerCard
        killer="Multitasking"
        cost="Reduces productivity by 40% and IQ by 10 points (more than marijuana). Quality suffers dramatically."
        solution="One task at a time, always. Close all tabs except what you're working on. Single window, single focus."
      />

      <ProductivityKillerCard
        killer="Poorly Defined Tasks"
        cost="Vague tasks create activation energy and procrastination. &quot;Work on project&quot; is paralyzing."
        solution="Break tasks into specific, actionable next steps: &quot;Write introduction paragraph for Chapter 3.&quot; Clarity enables action."
      />

      <ProductivityKillerCard
        killer="No Clear Priorities"
        cost="Without priorities, you work on what's easiest or most urgent, rarely what's most important. Results suffer."
        solution="Use Eisenhower Matrix. Plan each day with Ivy Lee Method. Always know your #1 priority before starting work."
      />

      <ProductivityKillerCard
        killer="Working When Energy Is Low"
        cost="Forcing focus during low-energy times produces poor quality work and takes 2-3x longer than during peak energy."
        solution="Match task difficulty to energy level. Deep work in morning. Admin in afternoon. Rest when depleted."
      />

      <ProductivityKillerCard
        killer="Perfectionism"
        cost="Perfect is the enemy of done. Perfectionism creates endless revision cycles and prevents completion and learning."
        solution="Set done criteria before starting: &quot;Good enough&quot; is defined as X, Y, Z. Ship at that point. Iterate later if needed."
      />

      <Section>
        <h2 className="section-title">Building Your Productivity System</h2>
        <p className="paragraph">
          Combine multiple strategies into a cohesive personal system:
        </p>
      </Section>

      <ProductivitySystemExercise />

      <Section>
        <h2 className="section-title">The 30-Day Productivity Challenge</h2>
        <p className="paragraph">
          Implement these strategies progressively to build sustainable productivity:
        </p>
      </Section>

      <WeekChallengeCard
        week="Week 1"
        focus="Foundation: Ivy Lee + Energy Audit"
        implementation="Practice Ivy Lee Method daily: list 6 tasks each evening, prioritize, work sequentially. Track energy levels throughout day to identify peak hours."
        success="You consistently complete your top 1-2 tasks before reactive work. You know when your peak energy occurs."
      />

      <WeekChallengeCard
        week="Week 2"
        focus="Deep Work Blocks"
        implementation="Schedule one 90-minute deep work block each morning during peak energy. Protect fiercely. Phone off, email closed, single task only."
        success="You complete at least 4 deep work sessions this week. You notice significant quality improvement in focused work."
      />

      <WeekChallengeCard
        week="Week 3"
        focus="Batching + Elimination"
        implementation="Batch all email/messages into 2-3 daily time slots. Identify and eliminate/delegate one low-value recurring activity using 80/20 analysis."
        success="You check email only during scheduled times. You've stopped doing at least one activity that wasn't producing results."
      />

      <WeekChallengeCard
        week="Week 4"
        focus="Integration + Optimization"
        implementation="Combine all strategies: Ivy Lee for priorities, deep work blocks for important tasks, batching for admin, ruthless elimination of low-value work."
        success="Your productivity system feels natural. You accomplish more in less time with less stress. Strategies are becoming automatic."
      />

      <HighlightBox title="📈 Compound Effect">
        <p>
          These strategies compound. Each 1% improvement in how you work multiplies over time. A 1% daily improvement becomes 37x better over a year. Small, consistent optimization creates extraordinary long-term results.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Measuring Productivity Success</h2>
        <p className="paragraph">
          Track these metrics to ensure your strategies are working:
        </p>
      </Section>

      <ProductivityMetricCard
        metric="Weekly Goal Completion Rate"
        measurement="Percentage of your most important goals/tasks completed each week"
        target="80%+ of top priorities completed"
        insight="If below 80%, you're either over-committing or not protecting focus time enough."
      />

      <ProductivityMetricCard
        metric="Deep Work Hours Per Week"
        measurement="Total hours spent in uninterrupted, single-task focus on important work"
        target="12-20 hours weekly minimum"
        insight="Elite performers average 4 hours daily of deep work. Most people get less than 1 hour daily."
      />

      <ProductivityMetricCard
        metric="Time to First Important Task"
        measurement="Minutes from starting work until beginning most important task"
        target="0-15 minutes"
        insight="Longer delays indicate reactive patterns. Morning should begin with #1 priority, not email/messages."
      />

      <ProductivityMetricCard
        metric="Interruption Frequency"
        measurement="Number of times focus is broken by notifications, people, or self-distraction per work session"
        target="0-1 interruptions per 90-minute block"
        insight="More interruptions indicate insufficient boundary-setting and environmental control."
      />

      <ProductivityMetricCard
        metric="Energy-Task Alignment"
        measurement="How often high-difficulty work happens during high-energy hours"
        target="90%+ of deep work during peak energy"
        insight="Misalignment means fighting your biology. Strategic scheduling multiplies output."
      />

      <Section>
        <h2 className="section-title">Advanced Productivity Concepts</h2>
        <p className="paragraph">
          Once fundamentals are solid, these advanced principles multiply effectiveness:
        </p>
      </Section>

      <AdvancedConceptCard
        concept="Pre-Commitment Devices"
        explanation="Remove the option to fail by creating external accountability or making failure costly/difficult before you need willpower."
        examples={[
          'Public commitment: Tell others your goals',
          'Financial stakes: Bet money on completion',
          'Delete distracting apps entirely',
          'Block distracting websites at router level',
          'Work in library where leaving = failure'
        ]}
      />

      <AdvancedConceptCard
        concept="Keystone Habits"
        explanation="Certain habits trigger cascading positive changes. Identify and prioritize habits that make everything else easier."
        examples={[
          'Morning deep work block → rest of day feels productive',
          'Evening planning → mornings start smoothly',
          'Regular exercise → better energy for all work',
          'Adequate sleep → better decisions and focus'
        ]}
      />

      <AdvancedConceptCard
        concept="Productive Procrastination"
        explanation="When avoiding important work, channel energy into the second-most-important task. Still productive, reduces guilt, sometimes provides necessary mental break."
        examples={[
          'Avoiding writing? Organize research notes',
          'Avoiding difficult call? Handle admin tasks',
          'Avoiding creative work? Do planning or learning',
          'Always working on something valuable, even when avoiding the hardest thing'
        ]}
      />

      <AdvancedConceptCard
        concept="N-1 Strategy"
        explanation="Do one less thing than you think you can handle. Overcommitment is the enemy of excellence. Doing less, better, produces more value than doing more, mediocrely."
        examples={[
          'Say no to good opportunities that aren\'t great',
          'Cancel meetings that aren\'t essential',
          'Drop projects that aren\'t moving the needle',
          'Create buffer time by doing less'
        ]}
      />

      <HighlightBox title="🎯 Ultimate Truth">
        <p>
          Productivity isn&apos;t about working harder or longer—it&apos;s about working smarter on the right things. The most productive people work fewer hours than the average person but accomplish exponentially more because they&apos;re ruthlessly strategic about what they do and how they protect their focus.
        </p>
      </HighlightBox>

      <Section>
        <div className="commitment-section">
          <label className="commitment-prompt">My productivity commitment:</label>
          <textarea
            className="commitment-input"
            placeholder="Write your commitment to implementing these productivity strategies. Which strategy will you start with? What will success look like in 30 days?"
          />
        </div>
      </Section>
    </div>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

interface EisenhowerQuadrantCardProps {
  quadrant: string;
  title: string;
  description: string;
  action: string;
  examples: string[];
  goal: string;
}

function EisenhowerQuadrantCard({ quadrant, title, description, action, examples, goal }: EisenhowerQuadrantCardProps) {
  return (
    <div className="quadrant-card">
      <div className="quadrant-header">
        <div className="quadrant-number">
          <span className="quadrant-number-text">{quadrant}</span>
        </div>
        <div className="quadrant-title-box">
          <h3 className="quadrant-title">{title}</h3>
          <p className="quadrant-description">{description}</p>
        </div>
      </div>
      <div className="quadrant-action">
        <span className="quadrant-action-text">{action}</span>
      </div>
      <div className="quadrant-examples">
        <div className="quadrant-examples-label">Examples:</div>
        {examples.map((example, index) => (
          <div key={index} className="quadrant-example-item">
            <span className="quadrant-example-bullet">•</span>
            <span className="quadrant-example-text">{example}</span>
          </div>
        ))}
      </div>
      <div className="quadrant-goal">
        <div className="quadrant-goal-label">Goal:</div>
        <p className="quadrant-goal-text">{goal}</p>
      </div>
    </div>
  );
}

interface DeepWorkCardProps {
  principle: string;
  setup: string[];
  during: string;
  after: string;
  results: string;
}

function DeepWorkCard({ principle, setup, during, after, results }: DeepWorkCardProps) {
  return (
    <div className="deep-work-card">
      <h3 className="deep-work-principle">{principle}</h3>
      <div className="deep-work-section">
        <div className="deep-work-section-label">Setup:</div>
        {setup.map((item, index) => (
          <div key={index} className="deep-work-item">
            <span className="deep-work-bullet">•</span>
            <span className="deep-work-text">{item}</span>
          </div>
        ))}
      </div>
      <div className="deep-work-section">
        <div className="deep-work-section-label">During the block:</div>
        <p className="deep-work-text">{during}</p>
      </div>
      <div className="deep-work-section">
        <div className="deep-work-section-label">After the block:</div>
        <p className="deep-work-text">{after}</p>
      </div>
      <div className="deep-work-results">
        <div className="deep-work-results-label">Results:</div>
        <p className="deep-work-results-text">{results}</p>
      </div>
    </div>
  );
}

interface DeepWorkRuleCardProps {
  rule: string;
  title: string;
  description: string;
  howTo: string;
}

function DeepWorkRuleCard({ rule, title, description, howTo }: DeepWorkRuleCardProps) {
  return (
    <div className="rule-card">
      <div className="rule-header">
        <div className="rule-number">
          <span className="rule-number-text">{rule}</span>
        </div>
        <h3 className="rule-title">{title}</h3>
      </div>
      <p className="rule-description">{description}</p>
      <div className="rule-how-to">
        <div className="rule-how-to-label">How to practice:</div>
        <p className="rule-how-to-text">{howTo}</p>
      </div>
    </div>
  );
}

interface IvyLeeStepCardProps {
  step: string;
  instruction: string;
  why: string;
  detail: string;
}

function IvyLeeStepCard({ step, instruction, why, detail }: IvyLeeStepCardProps) {
  return (
    <div className="ivy-lee-card">
      <div className="ivy-lee-header">
        <div className="ivy-lee-number">
          <span className="ivy-lee-number-text">{step}</span>
        </div>
        <p className="ivy-lee-instruction">{instruction}</p>
      </div>
      <div className="ivy-lee-why">
        <div className="ivy-lee-why-label">Why:</div>
        <p className="ivy-lee-why-text">{why}</p>
      </div>
      <div className="ivy-lee-detail">
        <p className="ivy-lee-detail-text">{detail}</p>
      </div>
    </div>
  );
}

interface PomodoroCardProps {
  component: string;
  description: string;
  why: string;
}

function PomodoroCard({ component, description, why }: PomodoroCardProps) {
  return (
    <div className="pomodoro-card">
      <h3 className="pomodoro-component">{component}</h3>
      <p className="pomodoro-description">{description}</p>
      
      <div className="pomodoro-why">
        <div className="pomodoro-why-label">Why it works:</div>
        <p className="pomodoro-why-text">{why}</p>
      </div>
    </div>
  );
}

interface PomodoroVariationCardProps {
  variation: string;
  description: string;
  bestFor: string;
}

function PomodoroVariationCard({ variation, description, bestFor }: PomodoroVariationCardProps) {
  return (
    <div className="variation-card">
      <h3 className="variation-name">{variation}</h3>
      <p className="variation-description">{description}</p>
      
      <div className="variation-best-for">
        <div className="variation-best-for-label">Best for:</div>
        <p className="variation-best-for-text">{bestFor}</p>
      </div>
    </div>
  );
}

interface EatTheFrogCardProps {
  principle: string;
  description: string;
  howTo: string;
}

function EatTheFrogCard({ principle, description, howTo }: EatTheFrogCardProps) {
  return (
    <div className="frog-card">
      <h3 className="frog-principle">{principle}</h3>
      <p className="frog-description">{description}</p>
      
      <div className="frog-how-to">
        <div className="frog-how-to-label">How:</div>
        <p className="frog-how-to-text">{howTo}</p>
      </div>
    </div>
  );
}

interface TwoMinuteRuleCardProps {
  scenario: string;
  action: string;
  examples: string[];
  why: string;
}

function TwoMinuteRuleCard({ scenario, action, examples, why }: TwoMinuteRuleCardProps) {
  return (
    <div className="two-min-card">
      <h3 className="two-min-scenario">{scenario}</h3>
      
      <div className="two-min-action">
        <span className="two-min-action-text">{action}</span>
      </div>
      <div className="two-min-examples">
        <div className="two-min-examples-label">Examples:</div>
        {examples.map((example, index) => (
          <div key={index} className="two-min-example-item">
            <span className="two-min-example-bullet">•</span>
            <span className="two-min-example-text">{example}</span>
          </div>
        ))}
      </div>
      <div className="two-min-why">
        <div className="two-min-why-label">Why:</div>
        <p className="two-min-why-text">{why}</p>
      </div>
    </div>
  );
}

interface BatchingCardProps {
  taskType: string;
  batchingStrategy: string;
  timeSaved: string;
  implementation: string;
}

function BatchingCard({ taskType, batchingStrategy, timeSaved, implementation }: BatchingCardProps) {
  return (
    <div className="batch-card">
      <h3 className="batch-type">{taskType}</h3>
      <div className="batch-section">
        <div className="batch-section-label">Batching strategy:</div>
        <p className="batch-section-text">{batchingStrategy}</p>
      </div>
      <div className="batch-time-saved">
        <div className="batch-time-saved-label">Time saved:</div>
        <p className="batch-time-saved-text">{timeSaved}</p>
      </div>
      <div className="batch-implementation">
        <div className="batch-implementation-label">How to implement:</div>
        <p className="batch-implementation-text">{implementation}</p>
      </div>
    </div>
  );
}

interface ParetoAnalysisCardProps {
  step: string;
  title: string;
  action: string;
  why: string;
}

function ParetoAnalysisCard({ step, title, action, why }: ParetoAnalysisCardProps) {
  return (
    <div className="pareto-card">
      <div className="pareto-header">
        <div className="pareto-number">
          <span className="pareto-number-text">{step}</span>
        </div>
        <h3 className="pareto-title">{title}</h3>
      </div>
      <p className="pareto-action">{action}</p>
      <div className="pareto-why">
        <div className="pareto-why-label">Why:</div>
        <p className="pareto-why-text">{why}</p>
      </div>
    </div>
  );
}

interface ImplementationIntentionCardProps {
  format: string;
  example1: string;
  example2: string;
  example3: string;
  why: string;
  howTo: string;
}

function ImplementationIntentionCard({ format, example1, example2, example3, why, howTo }: ImplementationIntentionCardProps) {
  return (
    <div className="intention-card">
      <div className="intention-format">
        <div className="intention-format-label">Format:</div>
        <p className="intention-format-text">{format}</p>
      </div>
      <div className="intention-examples">
        <div className="intention-examples-label">Examples:</div>
        <p className="intention-example">• {example1}</p>
        <p className="intention-example">• {example2}</p>
        <p className="intention-example">• {example3}</p>
      </div>
      <div className="intention-why">
        <div className="intention-why-label">Why it works:</div>
        <p className="intention-why-text">{why}</p>
      </div>
      <div className="intention-how-to">
        <div className="intention-how-to-label">How to use:</div>
        <p className="intention-how-to-text">{howTo}</p>
      </div>
    </div>
  );
}

interface SayingNoCardProps {
  request: string;
  response: string;
  alternative: string;
}

function SayingNoCard({ request, response, alternative }: SayingNoCardProps) {
  return (
    <div className="say-no-card">
      <h3 className="say-no-request">{request}</h3>
      <div className="say-no-response">
        <div className="say-no-response-label">Say this:</div>
        <p className="say-no-response-text">{response}</p>
      </div>
      <div className="say-no-alternative">
        <div className="say-no-alternative-label">Alternative:</div>
        <p className="say-no-alternative-text">{alternative}</p>
      </div>
    </div>
  );
}

interface ProductivityKillerCardProps {
  killer: string;
  cost: string;
  solution: string;
}

function ProductivityKillerCard({ killer, cost, solution }: ProductivityKillerCardProps) {
  return (
    <div className="killer-card">
      <h3 className="killer-title">{killer}</h3>
      <div className="killer-cost">
        <div className="killer-cost-label">Cost:</div>
        <p className="killer-cost-text">{cost}</p>
      </div>
      <div className="killer-solution">
        <div className="killer-solution-label">Solution:</div>
        <p className="killer-solution-text">{solution}</p>
      </div>
    </div>
  );
}

function ProductivitySystemExercise() {
  return (
    <div className="system-card">
      <h3 className="system-title">Design Your Productivity System</h3>
      
      <div className="system-section">
        <label className="system-label">My top 3 daily priorities (using Ivy Lee Method):</label>
        <textarea
          className="system-input"
          placeholder="Example: 1. Write 1000 words on Chapter 3, 2. Client strategy call, 3. Exercise 30 min..."
        />
      </div>

      <div className="system-section">
        <label className="system-label">My daily deep work block (time + task):</label>
        <textarea
          className="system-input"
          placeholder="Example: 8-10 AM, writing only, phone off, email closed, no interruptions..."
        />
      </div>

      <div className="system-section">
        <label className="system-label">Tasks I'll batch (what + when):</label>
        <textarea
          className="system-input"
          placeholder="Example: Email at 11 AM and 3 PM only, all meetings Tuesday/Thursday afternoons..."
        />
      </div>

      <div className="system-section">
        <label className="system-label">Low-value activities I'll eliminate (80/20 analysis):</label>
        <textarea
          className="system-input"
          placeholder="Example: Stop checking social media during work, decline non-essential meetings, delegate X..."
        />
      </div>

      <div className="system-section">
        <label className="system-label">My implementation intentions (if-then plans):</label>
        <textarea
          className="system-input"
          placeholder="Example: If I sit at desk, then I start deep work immediately. If it's 3 PM, then I batch process email..."
        />
      </div>
    </div>
  );
}

interface WeekChallengeCardProps {
  week: string;
  focus: string;
  implementation: string;
  success: string;
}

function WeekChallengeCard({ week, focus, implementation, success }: WeekChallengeCardProps) {
  return (
    <div className="week-card">
      <h3 className="week-number">{week}</h3>
      <p className="week-focus">{focus}</p>
      <div className="week-section">
        <div className="week-section-label">Implementation:</div>
        <p className="week-section-text">{implementation}</p>
      </div>
      <div className="week-success">
        <div className="week-success-label">Success looks like:</div>
        <p className="week-success-text">{success}</p>
      </div>
    </div>
  );
}

interface ProductivityMetricCardProps {
  metric: string;
  measurement: string;
  target: string;
  insight: string;
}

function ProductivityMetricCard({ metric, measurement, target, insight }: ProductivityMetricCardProps) {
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
      <div className="metric-insight">
        <div className="metric-insight-label">What it tells you:</div>
        <p className="metric-insight-text">{insight}</p>
      </div>
    </div>
  );
}

interface AdvancedConceptCardProps {
  concept: string;
  explanation: string;
  examples: string[];
}

function AdvancedConceptCard({ concept, explanation, examples }: AdvancedConceptCardProps) {
  return (
    <div className="advanced-card">
      <h3 className="advanced-concept">{concept}</h3>
      <p className="advanced-explanation">{explanation}</p>
      <div className="advanced-examples">
        <div className="advanced-examples-label">Examples:</div>
        {examples.map((example, index) => (
          <div key={index} className="advanced-example-item">
            <span className="advanced-example-bullet">•</span>
            <span className="advanced-example-text">{example}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
