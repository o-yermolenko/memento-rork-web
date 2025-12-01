import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './DigitalDetox.css';

export function DigitalDetoxAndFocusEnhancement() {
  return (
    <div className="digital-detox-content">
      <Section>
        <h2 className="section-title">Digital Detox & Focus Enhancement</h2>
        <p className="paragraph">
          Your attention is the most valuable resource you own. Every notification, app, and digital distraction is designed by teams of engineers to capture and monetize that attention. The average person now checks their phone 96 times per day—every 10 minutes during waking hours. Each check fragments your focus, disrupts deep work, and drains mental energy.
        </p>
        <p className="paragraph">
          Digital detox isn&apos;t about abandoning technology—it&apos;s about intentionally reclaiming control over when, where, and how you engage with digital devices. It&apos;s the practice of creating boundaries with technology so it serves you rather than enslaves you. When you detox from constant digital stimulation, your capacity for sustained attention, creative thinking, and meaningful work expands dramatically.
        </p>
      </Section>

      <HighlightBox title="🎯 Key Insight">
        <p>
          Your phone isn&apos;t a tool—it&apos;s a slot machine. Every notification triggers a dopamine response designed to keep you checking, scrolling, and clicking. The cost isn&apos;t just lost time—it&apos;s lost focus capacity. Deep work, creativity, and presence require uninterrupted attention blocks that digital devices systematically destroy.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The Neuroscience of Digital Distraction</h2>
        <p className="paragraph">
          Understanding how technology hijacks your brain helps you reclaim control:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">⚡</span>
            <div>
              <strong>Attention residue:</strong> When you switch from task to phone and back, part of your attention remains on the previous task. It takes 23 minutes to fully refocus after an interruption
            </div>
          </li>
          <li>
            <span className="icon">🧠</span>
            <div>
              <strong>Dopamine loop addiction:</strong> Variable rewards (new likes, messages, content) create the same neurological patterns as gambling. Your brain craves the unpredictable reward
            </div>
          </li>
          <li>
            <span className="icon">📉</span>
            <div>
              <strong>Reduced attention span:</strong> Heavy digital device users show measurably shorter attention spans—down from 12 seconds in 2000 to 8 seconds today, less than a goldfish
            </div>
          </li>
          <li>
            <span className="icon">😰</span>
            <div>
              <strong>Chronic stress activation:</strong> Constant connectivity keeps your nervous system in low-grade fight-or-flight, elevating cortisol and preventing recovery
            </div>
          </li>
        </ul>
      </Section>

      <Section>
        <h2 className="section-title">The Hidden Costs of Digital Distraction</h2>
        <p className="paragraph">
          Beyond lost time, digital distraction creates cascading consequences across your life:
        </p>
      </Section>

      <CostCategoryCard
        icon="💼"
        category="Productivity & Career"
        costs={[
          'Average worker loses 2.1 hours daily to digital distractions',
          'Deep work capacity—the ability to focus without distraction on cognitively demanding tasks—atrophies with constant phone checking',
          'Career-defining work requires hours of uninterrupted focus that digital habits make impossible',
          'Multitasking with digital devices reduces IQ by 10 points—equivalent to missing a night of sleep'
        ]}
      />

      <CostCategoryCard
        icon="🧠"
        category="Mental Health & Cognition"
        costs={[
          'Heavy social media users are 3x more likely to develop anxiety and depression',
          'Constant context switching exhausts mental resources, leading to decision fatigue and burnout',
          'Working memory degrades when your brain expects constant interruptions',
          'Reading comprehension and retention drop significantly in the presence of phones—even when not actively using them'
        ]}
      />

      <CostCategoryCard
        icon="❤️"
        category="Relationships & Presence"
        costs={[
          'Phubbing (phone snubbing) damages relationship satisfaction and intimacy',
          'Children of parents who use phones frequently show increased behavioral problems and reduced emotional connection',
          'Meals with phones present reduce conversation quality and depth',
          'Inability to be fully present prevents meaningful connection and genuine intimacy'
        ]}
      />

      <CostCategoryCard
        icon="😴"
        category="Physical Health & Sleep"
        costs={[
          'Blue light suppresses melatonin production, delaying sleep onset and reducing sleep quality',
          'Phone use before bed increases time to fall asleep by 45+ minutes',
          'Constant sitting and phone posture create neck strain, eye strain, and postural problems',
          'Reduced physical activity as digital entertainment replaces movement'
        ]}
      />

      <HighlightBox title="⚠️ The Distraction Crisis">
        <p>
          Research shows that the mere presence of a smartphone—even face down and silent—reduces available cognitive capacity. Your brain allocates resources to not checking it, draining focus from your actual task. The only solution is physical separation.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Levels of Digital Detox</h2>
        <p className="paragraph">
          Choose the detox level that matches your needs and readiness:
        </p>
      </Section>

      <DetoxLevelCard
        level="Level 1: Awareness & Boundaries"
        commitment="Low - Beginner-friendly"
        description="Create friction and awareness around digital habits without eliminating devices"
        strategies={[
          'Track screen time for one week without judgment—just observe',
          'Turn off all non-essential notifications (keep only calls and texts from key people)',
          'Remove social media from phone home screen—access via browser only',
          'No phones during meals—leave in another room',
          'Charge phone outside bedroom—use traditional alarm clock'
        ]}
        expectedResult="Increased awareness of habits, reduced interruptions, better sleep onset"
        duration="Ongoing foundation—build these permanently"
      />

      <DetoxLevelCard
        level="Level 2: Strategic Disconnection"
        commitment="Moderate - Requires discipline"
        description="Create significant phone-free blocks and digital boundaries"
        strategies={[
          'Phone stays in drawer/locker during work hours—check only at designated times',
          'Delete social media apps completely—access desktop versions 2x weekly max',
          'No phones 1 hour before bed and 1 hour after waking',
          'Weekend morning digital sabbath—no screens until noon Saturday/Sunday',
          'Use app blockers (Freedom, Cold Turkey) during focus blocks'
        ]}
        expectedResult="Restored focus capacity, deeper work, improved presence with others"
        duration="30-day commitment to build new habits"
      />

      <DetoxLevelCard
        level="Level 3: Full Digital Reset"
        commitment="High - Transformative challenge"
        description="Complete break from non-essential digital devices to reset your relationship with technology"
        strategies={[
          '7-30 day complete social media deletion and smartphone replacement with basic phone',
          'Computer use only for essential work—no recreational browsing',
          'No streaming services, YouTube, or digital entertainment',
          'Replace digital habits with reading, nature, conversation, creative work',
          'Journal about your experience—notice withdrawal, then clarity'
        ]}
        expectedResult="Attention span restoration, reduced anxiety, new perspective on technology role"
        duration="1-4 weeks, then reintroduce technology intentionally"
      />

      <Section>
        <h2 className="section-title">Practical Digital Detox Strategies</h2>
        <p className="paragraph">
          Implement these specific tactics to reclaim your attention:
        </p>
      </Section>

      <DetoxStrategyCard
        strategy="Phone-Free Zones"
        description="Designate specific physical spaces where phones never enter"
        implementation={[
          'Bedroom: charge phone outside—protects sleep and morning routine',
          'Dining table: meals are for eating and conversation, not scrolling',
          'Bathroom: break the compulsive check habit',
          'Car (when parked): trunk or glove box—prevents checking at red lights',
          'Workspace during deep work blocks: different room entirely'
        ]}
        whyItWorks="Physical separation removes temptation. If your phone requires effort to access, you won&apos;t check it compulsively."
      />

      <DetoxStrategyCard
        strategy="Time-Based Boundaries"
        description="Create temporal boundaries for when devices are allowed"
        implementation={[
          'No screens before 9 AM—morning is for journaling, exercise, breakfast, intention-setting',
          'No screens after 8 PM—evenings for reading, conversation, relaxation',
          'Email/Slack only during 10-12 and 2-4—batch process communication',
          'Social media only on weekends (if at all)—never on weekdays',
          'One full day per week completely phone-free (digital sabbath)'
        ]}
        whyItWorks="Time boundaries create predictable structure. Your brain stops expecting constant availability, reducing anxiety."
      />

      <DetoxStrategyCard
        strategy="Functionality Reduction"
        description="Make your phone less appealing and more utilitarian"
        implementation={[
          'Grayscale mode: removes color dopamine triggers, makes scrolling boring',
          'Delete all social media apps—use browser versions with strict time limits',
          'Remove email from phone—check on computer only',
          'Uninstall games, news apps, streaming apps',
          'Keep only: maps, calendar, messaging, calls, camera, meditation app'
        ]}
        whyItWorks="A boring phone isn&apos;t tempting. You&apos;ll check it less because there&apos;s nothing compelling to check."
      />

      <DetoxStrategyCard
        strategy="Replacement Rituals"
        description="Replace digital habits with analog alternatives"
        implementation={[
          'Morning scroll → morning pages (3 pages longhand writing)',
          'Social media → phone call to actual friend',
          'Netflix → physical book or outdoor walk',
          'Digital news → single daily newspaper or weekly magazine',
          'YouTube → creative hobby (instrument, art, writing)'
        ]}
        whyItWorks="You can&apos;t eliminate a habit—you must replace it. Give your brain better alternatives that don&apos;t damage focus."
      />

      <DetoxStrategyCard
        strategy="Environmental Design"
        description="Change your environment to make focus easy and distraction difficult"
        implementation={[
          'Keep phone in different room when working—out of sight, out of mind',
          'Use website blockers on computer during focus time',
          'Physical books visible on desk—phone invisible in drawer',
          'Smart watch on airplane mode or off—vibrations still distract',
          'Delete bookmarks to distracting websites'
        ]}
        whyItWorks="Your environment shapes behavior more than willpower. Design spaces that make focused work the path of least resistance."
      />

      <Section>
        <h2 className="section-title">Building Deep Focus Capacity</h2>
        <p className="paragraph">
          Digital detox clears space—now you must actively rebuild your attention muscle:
        </p>
      </Section>

      <FocusPracticeCard
        practice="Progressive Focus Training"
        description="Systematically increase your ability to sustain attention on a single task"
        protocol={[
          'Week 1: 15-minute uninterrupted focus blocks on single task',
          'Week 2: 25-minute blocks (one Pomodoro)',
          'Week 3: 50-minute blocks (two Pomodoros with 5-min break)',
          'Week 4: 90-minute blocks (ultradian rhythm—natural focus cycle)',
          'Track: Time until first distraction urge. Celebrate increases.'
        ]}
        tips={[
          'Phone in different room, all tabs closed except work',
          'Tell others you&apos;re unavailable during this block',
          'Timer creates accountability—you can do anything for 25 minutes',
          'Start with tasks you enjoy—build the muscle before tackling hard tasks'
        ]}
        result="Attention span increases measurably. You&apos;ll notice previous &quot;hard&quot; focus durations become comfortable."
      />

      <FocusPracticeCard
        practice="Monotasking Days"
        description="Dedicate entire days to single types of work—no multitasking or context switching"
        protocol={[
          'Choose one type of work for the full day (writing, coding, strategy, etc.)',
          'All other work types are off-limits—no exceptions',
          'No meetings on monotasking days—protect this time fiercely',
          'Work in 90-minute blocks with 20-minute breaks',
          'End day by reviewing what you accomplished with single-task focus'
        ]}
        tips={[
          'Schedule monotasking days in advance—put on calendar',
          'Communicate boundaries: "I&apos;m unavailable Tuesday—it&apos;s my deep work day"',
          'Prepare everything needed the day before—eliminate friction',
          'Track output quality and volume—notice the difference from fragmented days'
        ]}
        result="Career-defining work that requires sustained, uninterrupted focus becomes possible again."
      />

      <FocusPracticeCard
        practice="Attention Meditation"
        description="Formal practice to strengthen attention control outside of work"
        protocol={[
          'Set timer for 10-20 minutes',
          'Focus exclusively on breath—count each breath 1 to 10, then restart',
          'When mind wanders (it will), notice without judgment, return to 1',
          'Each return to focus is a rep—like lifting weights for attention',
          'Practice daily—consistency builds capacity more than duration'
        ]}
        tips={[
          'Morning is ideal—sets attention tone for the day',
          'Don&apos;t judge yourself for wandering—noticing IS the practice',
          'Apps like Headspace or Waking Up provide guided versions',
          'Notice how meditation practice improves work focus over weeks'
        ]}
        result="Meta-attention develops—you become aware when focus drifts and can recapture it faster."
      />

      <FocusPracticeCard
        practice="Analog Deep Work Sessions"
        description="Work without any digital devices to eliminate possibility of distraction"
        protocol={[
          'Choose task suitable for analog: brainstorming, planning, writing drafts, problem-solving',
          'Turn off phone completely—not just silent. Off.',
          'Use paper, pens, whiteboards—no laptop, no tablet',
          'Set 60-90 minute timer—commit to full analog session',
          'Type up or digitize results afterward if needed'
        ]}
        tips={[
          'Skeptical? Try once. The quality of thinking without digital interruption is stunning.',
          'Keep analog tools ready—notebooks, pens, index cards',
          'Some of history&apos;s greatest work was done with pen and paper—it still works',
          'Your handwriting doesn&apos;t matter—nobody needs to read it but you'
        ]}
        result="Breakthrough thinking and creative solutions emerge when your brain isn&apos;t interrupted every 3 minutes."
      />

      <HighlightBox title="🧠 Focus Research">
        <p>
          Cal Newport&apos;s research shows that the ability to perform deep work—sustained focus on cognitively demanding tasks—is becoming simultaneously more rare and more valuable. Those who cultivate deep focus have an exponential career advantage.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The Detox Withdrawal Period</h2>
        <p className="paragraph">
          When you first reduce digital stimulation, you&apos;ll experience withdrawal. This is normal and temporary:
        </p>
      </Section>

      <WithdrawalPhaseCard
        phase="Days 1-3: Acute Discomfort"
        symptoms={[
          'Constant urge to check phone—phantom vibrations',
          'Boredom and restlessness without constant stimulation',
          'Anxiety about missing something important',
          'Feeling disconnected or socially isolated',
          'Difficulty concentrating—ironically, focus gets worse before better'
        ]}
        whatToDo="Acknowledge this is withdrawal from dopamine stimulation. Sit with the discomfort. Replace phone-checking urges with deep breaths. Remind yourself: nothing urgent is happening on your phone."
      />

      <WithdrawalPhaseCard
        phase="Days 4-7: Adaptation"
        symptoms={[
          'Urges become less frequent but still present',
          'Moments of clarity between moments of craving',
          'Boredom starts feeling less unbearable',
          'You start noticing things you usually miss—birds, conversations, your own thoughts',
          'Sleep may improve as nervous system calms'
        ]}
        whatToDo="Notice what fills the space that scrolling occupied. Read. Think. Stare out windows. Let yourself be bored—boredom is where creativity lives."
      />

      <WithdrawalPhaseCard
        phase="Days 8-14: Emerging Clarity"
        symptoms={[
          'Phone-checking urges significantly reduced',
          'Attention span noticeably longer on tasks',
          'Less background anxiety—nervous system calming',
          'Ideas and creative thoughts emerging more frequently',
          'Presence in conversations improving'
        ]}
        whatToDo="Protect this progress. Don&apos;t reintroduce apps or habits yet. Notice how different you feel compared to two weeks ago."
      />

      <WithdrawalPhaseCard
        phase="Days 15-30: New Normal"
        symptoms={[
          'Phone feels like a tool again, not a compulsion',
          'You can focus for extended periods without discomfort',
          'Boredom feels comfortable—even welcome',
          'Stronger sense of control over attention and time',
          'Reduced anxiety, improved sleep, better relationships'
        ]}
        whatToDo="Decide what, if anything, to reintroduce. Don&apos;t go back to old patterns. Build from this foundation of reclaimed attention."
      />

      <Section>
        <h2 className="section-title">Reintroducing Technology Intentionally</h2>
        <p className="paragraph">
          After a detox period, reintroduce technology with clear boundaries and purpose:
        </p>
      </Section>

      <ReintroductionCard
        category="What to Keep Out"
        items={[
          'Social media apps on phone—if you must use, browser only with time limits',
          'Work email on phone—computer only during work hours',
          'News apps and push notifications—choose one time daily to check',
          'Infinite scroll platforms (TikTok, Instagram, Twitter)—designed for addiction',
          'Games and entertainment apps—your phone should be boring'
        ]}
        reasoning="These destroy focus, provide minimal value, and will recreate the attention problems you just solved."
      />

      <ReintroductionCard
        category="What to Bring Back Carefully"
        items={[
          'Messaging apps—but only check 3x daily at scheduled times',
          'Calendar and productivity apps—essential tools, not distractions',
          'Maps and practical utilities—these serve you',
          'Camera—capturing moments has value',
          'Meditation or health apps that genuinely improve wellbeing'
        ]}
        reasoning="These serve specific purposes. Use them intentionally, then put phone away. Tool, not toy."
      />

      <ReintroductionCard
        category="New Rules to Implement"
        items={[
          'One-hour rule: No phones first hour after waking or last hour before bed',
          'No phones during meals, conversations, or social time—ever',
          'Phone stays in bag/drawer during work—set times to check',
          'Weekend no-phone mornings—protect creative, restorative time',
          'Airplane mode default—turn on connectivity only when needed'
        ]}
        reasoning="Technology serves you when you control when and how you engage. These boundaries preserve your reclaimed attention."
      />

      <HighlightBox title="⚖️ The Technology Balance">
        <p>
          The goal isn&apos;t technology elimination—it&apos;s intentional technology. Ask before each use: Is this technology serving my goals and values, or am I serving its attention-extraction algorithm? Use tools. Avoid toys.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Focus-Enhancing Environmental Design</h2>
        <p className="paragraph">
          Your environment either supports deep focus or sabotages it. Design intentionally:
        </p>
      </Section>

      <EnvironmentCard
        element="Visual Field"
        distractionVersion="Cluttered desk, multiple monitors, phone visible, notifications popping up, open browser tabs, messy surroundings"
        focusVersion="Clear desk with only current task materials, single monitor or laptop, phone in different room, single browser window, organized space"
        impact="Visual distractions fragment attention. Each item in view creates cognitive load as your brain processes whether it needs attention."
      />

      <EnvironmentCard
        element="Auditory Environment"
        distractionVersion="Open office noise, message notification sounds, phone ringers, TV in background, unpredictable interruptions"
        focusVersion="Noise-canceling headphones, white noise or focus music, all notifications silenced, door closed with do-not-disturb sign, predictable quiet"
        impact="Sound disrupts focus—even background noise reduces cognitive performance by fragmenting auditory attention."
      />

      <EnvironmentCard
        element="Digital Workspace"
        distractionVersion="20+ browser tabs, cluttered desktop, email constantly open, Slack/Teams notifications on, multiple apps running"
        focusVersion="One task = one window, desktop completely clear, email closed except scheduled checking, chat on do-not-disturb, minimal running apps"
        impact="Digital clutter creates same cognitive drain as physical clutter. Clean digital workspace = cleaner thinking."
      />

      <EnvironmentCard
        element="Temporal Structure"
        distractionVersion="Reactive schedule, back-to-back meetings, no protected time, responding to whatever&apos;s loudest, constant context switching"
        focusVersion="Batched meeting days, protected deep work blocks on calendar, single-task focus periods, proactive schedule control"
        impact="Time fragmentation prevents flow states. Protected blocks allow the 90-minute deep focus your best work requires."
      />

      <Section>
        <h2 className="section-title">Common Obstacles & Solutions</h2>
        <p className="paragraph">
          Anticipate these challenges to digital detox and focus-building:
        </p>
      </Section>

      <ObstacleCard
        obstacle="&quot;But I Need My Phone for Work&quot;"
        reality="You need some phone functions for work. You don&apos;t need constant access, social media, or 24/7 availability."
        solution="Separate work necessity from habit. Schedule specific times to check work messages. Use do-not-disturb with exceptions for true emergencies. Most &quot;urgent&quot; work messages can wait 2 hours."
      />

      <ObstacleCard
        obstacle="&quot;What If There&apos;s an Emergency?&quot;"
        reality="Genuine emergencies are extremely rare. And people managed emergencies fine before smartphones existed."
        solution="Enable do-not-disturb with exceptions for key contacts (spouse, parents, kids). Actual emergencies will reach you. Everything else can wait."
      />

      <ObstacleCard
        obstacle="&quot;I&apos;ll Miss Out on Important Information&quot;"
        reality="FOMO is manufactured by platforms to keep you checking. Truly important information finds you through multiple channels."
        solution="Ask: What did I miss during my last vacation? Probably nothing important. The world continues fine without your constant monitoring."
      />

      <ObstacleCard
        obstacle="&quot;My Job Requires Constant Availability&quot;"
        reality="Very few jobs truly require instant responses. Most &quot;urgent&quot; culture is organizational dysfunction, not genuine necessity."
        solution="Set expectations: &quot;I check messages at 10 AM, 2 PM, and 4 PM. For true emergencies, call me.&quot; Most will respect boundaries once set clearly."
      />

      <ObstacleCard
        obstacle="&quot;I Can&apos;t Focus Even Without My Phone&quot;"
        reality="Your focus muscle has atrophied from years of distraction. It requires deliberate rebuilding—you can&apos;t expect instant restoration."
        solution="Start with 10-minute focus blocks. Gradually increase. Your brain is neuroplastic—sustained attention is trainable, but it takes weeks of practice."
      />

      <Section>
        <h2 className="section-title">Measuring Your Progress</h2>
        <p className="paragraph">
          Track these metrics to see how digital detox and focus practices improve your life:
        </p>
      </Section>

      <ProgressMetricCard
        metric="Screen Time"
        measurement="Use phone&apos;s built-in screen time tracker"
        baseline="Average person: 4-6 hours daily"
        target="Under 2 hours daily (ideally under 1 hour)"
        tracking="Weekly average trending down over 30 days"
      />

      <ProgressMetricCard
        metric="Focus Block Duration"
        measurement="Time you can sustain single-task focus before distraction urge"
        baseline="Often 5-10 minutes for heavy device users"
        target="90 minutes (one ultradian cycle)"
        tracking="Weekly max focus block length increasing"
      />

      <ProgressMetricCard
        metric="Deep Work Hours"
        measurement="Hours per week in uninterrupted, cognitively demanding work"
        baseline="Many knowledge workers: less than 5 hours/week"
        target="15-20 hours per week minimum"
        tracking="Weekly log of deep work sessions"
      />

      <ProgressMetricCard
        metric="Sleep Quality"
        measurement="Time to fall asleep, hours of sleep, wake feeling"
        baseline="30+ minutes to sleep, 6-7 hours, groggy waking"
        target="Under 15 minutes to sleep, 7-8 hours, alert waking"
        tracking="Daily sleep journal or tracking app"
      />

      <ProgressMetricCard
        metric="Presence in Relationships"
        measurement="Feedback from partner/family about your attention during time together"
        baseline="Frequent phone checking during conversations and meals"
        target="Full presence—no phone visibility during social time"
        tracking="Weekly check-in: Ask loved ones if they notice difference"
      />

      <Section>
        <h2 className="section-title">The 30-Day Digital Detox & Focus Challenge</h2>
        <p className="paragraph">
          Commit to this progressive program to reclaim your attention:
        </p>
      </Section>

      <ChallengeWeekCard
        week="Week 1: Awareness & Foundation"
        focus="Understand your current relationship with technology"
        dailyPractices={[
          'Track screen time without changing behavior—just observe',
          'Note each time you check phone: what triggered it?',
          'Remove phone from bedroom—charge in different room',
          'Turn off all non-essential notifications',
          'One 15-minute phone-free focus block daily'
        ]}
        weekendAction="Delete 5 most time-wasting apps. Review screen time report—notice patterns."
      />

      <ChallengeWeekCard
        week="Week 2: Creating Distance"
        focus="Build separation between you and digital devices"
        dailyPractices={[
          'Phone in drawer during all work hours—check only at 12 PM and 4 PM',
          'No phones during meals—make this non-negotiable',
          'One 25-minute Pomodoro focus block daily',
          'Replace one digital habit with analog (e.g., book instead of social media)',
          'Grayscale mode activated on phone'
        ]}
        weekendAction="Digital sabbath Saturday morning—no screens until noon. Notice how you feel."
      />

      <ChallengeWeekCard
        week="Week 3: Depth Building"
        focus="Actively train your focus capacity"
        dailyPractices={[
          'Phone completely off during work hours—emergency contacts know to call desk line',
          'Two 25-minute focus blocks daily on single tasks',
          'No screens 1 hour before bed or 1 hour after waking',
          'Delete social media apps entirely—browser only',
          'Daily 10-minute attention meditation practice'
        ]}
        weekendAction="Plan a monotasking day for next week—full day of single-type work."
      />

      <ChallengeWeekCard
        week="Week 4: New Operating System"
        focus="Establish sustainable systems for long-term success"
        dailyPractices={[
          'One 90-minute deep work block daily—this is your new standard',
          'Phone-free zones and times permanent—bedroom, meals, mornings, evenings',
          'Weekly digital sabbath—one full day minimal/no screens',
          'Analog morning routine—journaling, reading, planning',
          'Communication batching—check messages only at set times'
        ]}
        weekendAction="Evaluate what to reintroduce (if anything). Create your personal technology use manifesto."
      />

      <Section>
        <h2 className="section-title">Your Focus Enhancement Action Plan</h2>
        <p className="paragraph">
          Create your personalized digital detox and focus strategy:
        </p>
      </Section>

      <FocusActionPlanExercise />

      <HighlightBox title="🎯 Final Truth">
        <p>
          Your attention determines your reality. What you focus on becomes your life. Every minute spent scrolling is a minute you didn&apos;t spend creating, connecting, or growing. Digital detox isn&apos;t about sacrifice—it&apos;s about reclaiming the capacity for deep work, creative thinking, and genuine presence that makes life meaningful. The world needs your best work. That work requires focus. Protect it fiercely.
        </p>
      </HighlightBox>

      <Section>
        <div className="commitment-section">
          <label className="commitment-prompt">My digital detox and focus commitment:</label>
          <textarea
            className="commitment-input"
            placeholder="Write your commitment to reclaiming your attention. What boundaries will you set? Which detox level will you try? What deep work matters most to you?"
          />
        </div>
      </Section>
    </div>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

interface CostCategoryCardProps {
  icon: string;
  category: string;
  costs: string[];
}

function CostCategoryCard({ icon, category, costs }: CostCategoryCardProps) {
  return (
    <div className="cost-card">
      <div className="cost-header">
        <span className="cost-icon">{icon}</span>
        <h3 className="cost-category">{category}</h3>
      </div>
      {costs.map((cost, index) => (
        <div key={index} className="cost-item">
          <span className="cost-bullet">•</span>
          <span className="cost-text">{cost}</span>
        </div>
      ))}
    </div>
  );
}

interface DetoxLevelCardProps {
  level: string;
  commitment: string;
  description: string;
  strategies: string[];
  expectedResult: string;
  duration: string;
}

function DetoxLevelCard({ level, commitment, description, strategies, expectedResult, duration }: DetoxLevelCardProps) {
  return (
    <div className="detox-level-card">
      <div className="detox-level-header">
        <h3 className="detox-level-title">{level}</h3>
        <div className="detox-commitment-badge">
          <span className="detox-commitment-text">{commitment}</span>
        </div>
      </div>
      <p className="detox-level-description">{description}</p>
      
      <div className="detox-strategies">
        <div className="detox-strategies-label">Strategies:</div>
        {strategies.map((strategy, index) => (
          <div key={index} className="detox-strategy-item">
            <span className="detox-strategy-bullet">•</span>
            <span className="detox-strategy-text">{strategy}</span>
          </div>
        ))}
      </div>
      
      <div className="detox-result">
        <div className="detox-result-label">Expected result:</div>
        <p className="detox-result-text">{expectedResult}</p>
      </div>
      
      <div className="detox-duration">
        <div className="detox-duration-label">Duration:</div>
        <p className="detox-duration-text">{duration}</p>
      </div>
    </div>
  );
}

interface DetoxStrategyCardProps {
  strategy: string;
  description: string;
  implementation: string[];
  whyItWorks: string;
}

function DetoxStrategyCard({ strategy, description, implementation, whyItWorks }: DetoxStrategyCardProps) {
  return (
    <div className="strategy-card">
      <h3 className="strategy-title">{strategy}</h3>
      <p className="strategy-description">{description}</p>
      
      <div className="strategy-implementation">
        <div className="strategy-implementation-label">Implementation:</div>
        {implementation.map((item, index) => (
          <div key={index} className="strategy-implementation-item">
            <span className="strategy-bullet">•</span>
            <span className="strategy-text">{item}</span>
          </div>
        ))}
      </div>
      
      <div className="strategy-why">
        <div className="strategy-why-label">Why it works:</div>
        <p className="strategy-why-text">{whyItWorks}</p>
      </div>
    </div>
  );
}

interface FocusPracticeCardProps {
  practice: string;
  description: string;
  protocol: string[];
  tips: string[];
  result: string;
}

function FocusPracticeCard({ practice, description, protocol, tips, result }: FocusPracticeCardProps) {
  return (
    <div className="focus-practice-card">
      <h3 className="focus-practice-title">{practice}</h3>
      <p className="focus-practice-description">{description}</p>
      
      <div className="focus-protocol">
        <div className="focus-protocol-label">Protocol:</div>
        {protocol.map((step, index) => (
          <div key={index} className="focus-protocol-item">
            <span className="focus-protocol-bullet">•</span>
            <span className="focus-protocol-text">{step}</span>
          </div>
        ))}
      </div>
      
      <div className="focus-tips">
        <div className="focus-tips-label">Tips:</div>
        {tips.map((tip, index) => (
          <div key={index} className="focus-tip-item">
            <span className="focus-tip-bullet">💡</span>
            <span className="focus-tip-text">{tip}</span>
          </div>
        ))}
      </div>
      
      <div className="focus-result">
        <div className="focus-result-label">Result:</div>
        <p className="focus-result-text">{result}</p>
      </div>
    </div>
  );
}

interface WithdrawalPhaseCardProps {
  phase: string;
  symptoms: string[];
  whatToDo: string;
}

function WithdrawalPhaseCard({ phase, symptoms, whatToDo }: WithdrawalPhaseCardProps) {
  return (
    <div className="withdrawal-card">
      <h3 className="withdrawal-phase">{phase}</h3>
      
      <div className="withdrawal-symptoms">
        <div className="withdrawal-symptoms-label">What to expect:</div>
        {symptoms.map((symptom, index) => (
          <div key={index} className="withdrawal-symptom-item">
            <span className="withdrawal-symptom-bullet">•</span>
            <span className="withdrawal-symptom-text">{symptom}</span>
          </div>
        ))}
      </div>
      
      <div className="withdrawal-action">
        <div className="withdrawal-action-label">What to do:</div>
        <p className="withdrawal-action-text">{whatToDo}</p>
      </div>
    </div>
  );
}

interface ReintroductionCardProps {
  category: string;
  items: string[];
  reasoning: string;
}

function ReintroductionCard({ category, items, reasoning }: ReintroductionCardProps) {
  return (
    <div className="reintro-card">
      <h3 className="reintro-category">{category}</h3>
      
      <div className="reintro-items">
        {items.map((item, index) => (
          <div key={index} className="reintro-item">
            <span className="reintro-bullet">•</span>
            <span className="reintro-text">{item}</span>
          </div>
        ))}
      </div>
      
      <div className="reintro-reasoning">
        <div className="reintro-reasoning-label">Why:</div>
        <p className="reintro-reasoning-text">{reasoning}</p>
      </div>
    </div>
  );
}

interface EnvironmentCardProps {
  element: string;
  distractionVersion: string;
  focusVersion: string;
  impact: string;
}

function EnvironmentCard({ element, distractionVersion, focusVersion, impact }: EnvironmentCardProps) {
  return (
    <div className="environment-card">
      <h3 className="environment-element">{element}</h3>
      
      <div className="environment-comparison">
        <div className="environment-distraction">
          <div className="environment-label">❌ Distraction:</div>
          <p className="environment-text">{distractionVersion}</p>
        </div>
        
        <div className="environment-focus">
          <div className="environment-label">✓ Focus:</div>
          <p className="environment-text">{focusVersion}</p>
        </div>
      </div>
      
      <div className="environment-impact">
        <div className="environment-impact-label">Impact:</div>
        <p className="environment-impact-text">{impact}</p>
      </div>
    </div>
  );
}

interface ObstacleCardProps {
  obstacle: string;
  reality: string;
  solution: string;
}

function ObstacleCard({ obstacle, reality, solution }: ObstacleCardProps) {
  return (
    <div className="obstacle-card">
      <h3 className="obstacle-title">{obstacle}</h3>
      
      <div className="obstacle-reality">
        <div className="obstacle-reality-label">Reality check:</div>
        <p className="obstacle-reality-text">{reality}</p>
      </div>
      
      <div className="obstacle-solution">
        <div className="obstacle-solution-label">Solution:</div>
        <p className="obstacle-solution-text">{solution}</p>
      </div>
    </div>
  );
}

interface ProgressMetricCardProps {
  metric: string;
  measurement: string;
  baseline: string;
  target: string;
  tracking: string;
}

function ProgressMetricCard({ metric, measurement, baseline, target, tracking }: ProgressMetricCardProps) {
  return (
    <div className="progress-card">
      <h3 className="progress-metric">{metric}</h3>
      
      <div className="progress-measurement">
        <div className="progress-measurement-label">How to measure:</div>
        <p className="progress-measurement-text">{measurement}</p>
      </div>
      
      <div className="progress-baseline">
        <div className="progress-baseline-label">Typical baseline:</div>
        <p className="progress-baseline-text">{baseline}</p>
      </div>
      
      <div className="progress-target">
        <div className="progress-target-label">Target:</div>
        <p className="progress-target-text">{target}</p>
      </div>
      
      <div className="progress-tracking">
        <div className="progress-tracking-label">Track:</div>
        <p className="progress-tracking-text">{tracking}</p>
      </div>
    </div>
  );
}

interface ChallengeWeekCardProps {
  week: string;
  focus: string;
  dailyPractices: string[];
  weekendAction: string;
}

function ChallengeWeekCard({ week, focus, dailyPractices, weekendAction }: ChallengeWeekCardProps) {
  return (
    <div className="challenge-week-card">
      <h3 className="challenge-week-title">{week}</h3>
      <p className="challenge-week-focus">{focus}</p>
      
      <div className="challenge-daily">
        <div className="challenge-daily-label">Daily practices:</div>
        {dailyPractices.map((practice, index) => (
          <div key={index} className="challenge-practice-item">
            <span className="challenge-practice-bullet">□</span>
            <span className="challenge-practice-text">{practice}</span>
          </div>
        ))}
      </div>
      
      <div className="challenge-weekend">
        <div className="challenge-weekend-label">Weekend action:</div>
        <p className="challenge-weekend-text">{weekendAction}</p>
      </div>
    </div>
  );
}

function FocusActionPlanExercise() {
  return (
    <div className="action-plan-card">
      <h3 className="action-plan-title">Create Your Focus Enhancement Plan</h3>
      
      <div className="action-plan-section">
        <label className="action-plan-label">My biggest digital distraction (be specific):</label>
        <textarea
          className="action-plan-input"
          placeholder="Example: Checking Instagram 20+ times per day when I feel bored or anxious..."
        />
      </div>

      <div className="action-plan-section">
        <label className="action-plan-label">Detox level I'll commit to (1, 2, or 3):</label>
        <textarea
          className="action-plan-input"
          placeholder="Example: Level 2 - Strategic Disconnection for 30 days..."
        />
      </div>

      <div className="action-plan-section">
        <label className="action-plan-label">Phone-free zones and times I'll establish:</label>
        <textarea
          className="action-plan-input"
          placeholder="Example: Bedroom (charge outside), meals, 8 PM - 9 AM, during work focus blocks..."
        />
      </div>

      <div className="action-plan-section">
        <label className="action-plan-label">Deep work practice I'll start with:</label>
        <textarea
          className="action-plan-input"
          placeholder="Example: Progressive Focus Training - start with 15-minute blocks, increase weekly..."
        />
      </div>

      <div className="action-plan-section">
        <label className="action-plan-label">One analog replacement ritual:</label>
        <textarea
          className="action-plan-input"
          placeholder="Example: Replace morning social media scroll with 10 minutes of journaling..."
        />
      </div>

      <div className="action-plan-section">
        <label className="action-plan-label">How I'll measure success:</label>
        <textarea
          className="action-plan-input"
          placeholder="Example: Track screen time weekly, measure longest focus block duration, notice sleep quality..."
        />
      </div>
    </div>
  );
}
