import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './MinimalismMentalClarity.css';

export function MinimalismAndMentalClarity() {
  return (
    <div className="minimalism-mental-clarity-content">
      <Section>
        <h2 className="section-title">Minimalism & Mental Clarity</h2>
        <p className="subtitle">Simplify for better focus</p>
        <p className="paragraph">
          Mental clarity doesn&apos;t come from doing more—it comes from removing what&apos;s unnecessary. Every physical object, digital notification, unfinished task, and unresolved decision occupies mental space. This cognitive load drains your focus, energy, and decision-making capacity.
        </p>
        <p className="paragraph">
          Minimalism isn&apos;t about owning nothing or living like a monk. It&apos;s about intentionally keeping only what adds value to your life and ruthlessly eliminating what doesn&apos;t. When you remove the excess, you create space—physical, digital, mental, and emotional—for what truly matters.
        </p>
      </Section>

      <HighlightBox title="🧠 Key Insight">
        <p>
          Your environment shapes your mental state more than you realize. Clutter isn&apos;t just physical—it&apos;s cognitive. Every item in your environment is a decision waiting to be made, an obligation waiting to be fulfilled, or a distraction waiting to interrupt. Simplify your environment, and you simplify your mind.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The Connection: Clutter and Cognitive Load</h2>
        <p className="paragraph">
          Research reveals the profound impact of physical and digital clutter on mental performance:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">🧠</span>
            <div>
              <strong>Visual distraction:</strong> Every item in your visual field competes for attention. Cluttered spaces fragment focus and reduce working memory capacity
            </div>
          </li>
          <li>
            <span className="icon">⚡</span>
            <div>
              <strong>Decision fatigue:</strong> Every possession requires decisions—where to put it, when to use it, whether to keep it. This depletes mental energy needed for important work
            </div>
          </li>
          <li>
            <span className="icon">😰</span>
            <div>
              <strong>Cortisol elevation:</strong> Studies show cluttered spaces increase stress hormones, creating chronic low-grade anxiety and difficulty relaxing
            </div>
          </li>
          <li>
            <span className="icon">🎯</span>
            <div>
              <strong>Reduced productivity:</strong> People in clean, organized spaces are 30-40% more productive than those in cluttered environments
            </div>
          </li>
        </ul>
      </Section>

      <Section>
        <h2 className="section-title">The Five Domains of Minimalism</h2>
        <p className="paragraph">
          True mental clarity requires minimalism across all areas where clutter accumulates:
        </p>
      </Section>

      <MinimalismDomainCard
        domain="1. Physical Space"
        description="Your home, workspace, car—anywhere you spend time"
        impact="Physical clutter creates visual noise that constantly pulls your attention and increases stress"
        goal="Every item has a clear purpose and designated place. Spaces feel open, calm, and functional"
      />

      <MinimalismDomainCard
        domain="2. Digital Environment"
        description="Phone, computer, email, files, apps, browser tabs"
        impact="Digital clutter fragments attention, slows decision-making, and creates constant distraction"
        goal="Organized files, minimal apps, clean desktop, controlled notifications, manageable inbox"
      />

      <MinimalismDomainCard
        domain="3. Time Commitments"
        description="Meetings, obligations, social events, projects"
        impact="Overcommitment creates time scarcity, perpetual rushing, and inability to do anything well"
        goal="Calendar has white space. You can say yes to what matters because you&apos;ve said no to what doesn&apos;t"
      />

      <MinimalismDomainCard
        domain="4. Mental Load"
        description="Unfinished tasks, unmade decisions, open loops, worries"
        impact="Mental clutter occupies working memory, reduces focus capacity, and prevents presence"
        goal="Clear mind with systems to capture and process thoughts. Present in the moment instead of mentally elsewhere"
      />

      <MinimalismDomainCard
        domain="5. Relationships"
        description="Friendships, social obligations, family dynamics"
        impact="Draining relationships deplete energy and create obligation without reciprocal value"
        goal="Deep connections with people who energize you. Boundaries with those who drain you"
      />

      <HighlightBox title="🎯 Holistic Approach">
        <p>
          You can&apos;t achieve mental clarity by decluttering one area while others remain chaotic. A minimalist home with 500 unread emails still creates stress. Address all five domains for comprehensive clarity.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Physical Minimalism: Decluttering Your Space</h2>
        <p className="paragraph">
          Start with physical space—it&apos;s tangible and provides immediate mental relief:
        </p>
      </Section>

      <DeclutteringMethodCard
        method="The Four-Box Method"
        process={[
          'Get four boxes labeled: Keep, Donate, Trash, Undecided',
          'Choose one category (clothes, books, kitchen items)',
          'Touch every item once—make immediate decision',
          'Keep only what you use regularly or brings genuine joy',
          'Undecided items go in storage for 3 months—if unused, donate'
        ]}
        bestFor="Beginning decluttering, overwhelmed by where to start"
        timeline="1-2 hours per category, tackle one category per week"
      />

      <DeclutteringMethodCard
        method="The KonMari Method (Spark Joy)"
        process={[
          'Declutter by category, not location (all clothes, all books, etc.)',
          'Hold each item and ask: Does this spark joy?',
          'If yes, keep. If no, thank it and let it go',
          'Order: clothes, books, papers, miscellaneous, sentimental',
          'Assign a home for everything you keep'
        ]}
        bestFor="People who struggle with emotional attachment to items"
        timeline="Can take weeks or months—it&apos;s a thorough, transformative process"
      />

      <DeclutteringMethodCard
        method="The Minimalist Game"
        process={[
          'Day 1: Remove 1 item. Day 2: Remove 2 items. Day 3: Remove 3 items',
          'Continue increasing daily—by day 30, you&apos;ve removed 465 items',
          'Can play solo or with friends for accountability',
          'Donate, sell, or trash items immediately',
          'Reset and play again if needed'
        ]}
        bestFor="Making decluttering fun, building momentum, competitive motivation"
        timeline="30 days—manageable daily commitment that compounds"
      />

      <DeclutteringMethodCard
        method="The One-Year Rule"
        process={[
          'If you haven&apos;t used it in a year, you probably won&apos;t',
          'Exceptions: seasonal items, emergency supplies, sentimental items',
          'Be honest about &quot;just in case&quot;—how likely is that scenario?',
          'Take photos of sentimental items before donating',
          'Track what you actually miss—usually nothing'
        ]}
        bestFor="Practical decision-making about borderline items"
        timeline="Ongoing rule for maintenance after initial decluttering"
      />

      <Section>
        <h2 className="section-title">Room-by-Room Minimalism Strategy</h2>
        <p className="paragraph">
          Apply minimalism strategically to each space based on its purpose:
        </p>
      </Section>

      <RoomStrategyCard
        room="Bedroom"
        purpose="Rest, recovery, intimacy"
        keepOnly={[
          'Bed, nightstand, lamp, minimal clothing',
          'Nothing work-related—this is a sanctuary',
          'Clear surfaces create calm before sleep'
        ]}
        eliminate={[
          'Electronics (or charge outside bedroom)',
          'Exercise equipment',
          'Clutter on nightstands and dressers',
          'Anything that reminds you of obligations'
        ]}
        result="Deep sleep, reduced anxiety, peaceful waking"
      />

      <RoomStrategyCard
        room="Workspace"
        purpose="Focus, productivity, deep work"
        keepOnly={[
          'Computer, single notebook, one pen',
          'Items needed for current project only',
          'Clear desk = clear mind at start of work'
        ]}
        eliminate={[
          'Non-work items that create distraction',
          'Completed project materials',
          'Excess office supplies',
          'Visual clutter on walls unless inspirational'
        ]}
        result="Enhanced focus, faster work completion, reduced stress"
      />

      <RoomStrategyCard
        room="Kitchen"
        purpose="Nourishment, health, efficiency"
        keepOnly={[
          'Tools you actually use weekly',
          'One set of dishes per person + few extras',
          'Food you&apos;ll eat within a week'
        ]}
        eliminate={[
          'Duplicate tools and gadgets',
          'Expired food and spices',
          'Appliances you haven&apos;t used in 6 months',
          'Excessive tupperware without lids'
        ]}
        result="Easier cooking, faster cleanup, healthier eating habits"
      />

      <RoomStrategyCard
        room="Living Space"
        purpose="Relaxation, connection, presence"
        keepOnly={[
          'Comfortable seating for your household',
          'Items that facilitate connection or relaxation',
          'Decor that brings joy, not obligation'
        ]}
        eliminate={[
          'Furniture you navigate around, not use',
          'Decor you don&apos;t notice or like anymore',
          'Magazines, papers, mail piles',
          'Broken items waiting to be fixed'
        ]}
        result="Genuine relaxation, better conversations, easy to maintain"
      />

      <Section>
        <h2 className="section-title">Digital Minimalism: Reclaiming Your Attention</h2>
        <p className="paragraph">
          Digital clutter is invisible but equally destructive to mental clarity. Your digital environment requires the same intentional curation as your physical space:
        </p>
      </Section>

      <DigitalMinimalismCard
        area="Phone"
        problem="Average person checks phone 96 times per day, fragmenting attention and destroying focus capacity"
        actions={[
          'Delete social media apps—use browser versions only',
          'Keep only essential apps on home screen',
          'Turn off ALL notifications except calls/texts from key people',
          'Enable Do Not Disturb during work and sleep',
          'Grayscale mode reduces phone appeal'
        ]}
        result="Reclaim 2-3 hours daily, eliminate constant distraction, improve focus"
      />

      <DigitalMinimalismCard
        area="Computer Desktop"
        problem="Cluttered desktop creates visual stress and makes finding files difficult, wasting time and mental energy"
        actions={[
          'Desktop should have ZERO files—use folders',
          'Organize into Projects, Archive, Resources',
          'Delete old files monthly',
          'Use cloud storage for backup, not active storage',
          'Clean background image or solid color only'
        ]}
        result="Faster file access, reduced visual stress, professional appearance"
      />

      <DigitalMinimalismCard
        area="Email Inbox"
        problem="Overflowing inbox creates constant low-grade anxiety and makes important messages invisible"
        actions={[
          'Inbox Zero daily or weekly using 2-minute rule',
          'Unsubscribe ruthlessly—if you don&apos;t read it, delete',
          'Create folders: Action, Waiting, Archive',
          'Process email in batches 2-3 times daily only',
          'Use filters to auto-sort newsletters and notifications'
        ]}
        result="Zero anxiety about email, clear communication, faster responses"
      />

      <DigitalMinimalismCard
        area="Browser & Apps"
        problem="Too many tabs and apps fragment attention and slow devices, creating friction in work"
        actions={[
          'Close all tabs at end of day',
          'Use bookmarks or saved sessions instead of leaving tabs open',
          'Uninstall apps you haven&apos;t used in 3 months',
          'Use website blockers during focus time',
          'One task = one browser window with relevant tabs only'
        ]}
        result="Faster computer, reduced distraction, single-task focus"
      />

      <HighlightBox title="⚡ Digital Detox Impact">
        <p>
          Studies show that reducing digital clutter and notifications increases focus capacity by 50% within one week. Your phone and computer should serve you—not constantly interrupt and distract you.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Mental Minimalism: Clearing Your Mind</h2>
        <p className="paragraph">
          Mental clutter—unfinished tasks, unmade decisions, worries, and open loops—is the most exhausting form of clutter because it&apos;s always with you:
        </p>
      </Section>

      <MentalMinimalismCard
        technique="Brain Dump"
        description="Empty your mind completely onto paper to free up mental RAM"
        howTo={[
          'Set timer for 10-15 minutes',
          'Write everything on your mind—tasks, worries, ideas, random thoughts',
          'Don&apos;t organize or judge—just capture everything',
          'Once complete, categorize: do, delegate, delete, defer',
          'Process each item into your task system or calendar'
        ]}
        frequency="Daily morning or evening, or when feeling overwhelmed"
        benefit="Immediate mental relief, nothing forgotten, improved focus"
      />

      <MentalMinimalismCard
        technique="Decision Batch Processing"
        description="Make all similar decisions at once instead of throughout the day"
        howTo={[
          'List all pending decisions during week',
          'Schedule 30-minute decision session Friday afternoon',
          'Use consistent framework: pros/cons, gut feeling, deadline',
          'Make all decisions in batch—commit and move on',
          'No revisiting unless new significant information appears'
        ]}
        frequency="Weekly decision session for accumulated decisions"
        benefit="Reduced decision fatigue, fewer decisions overall, clearer choices"
      />

      <MentalMinimalismCard
        technique="Closing Open Loops"
        description="Anything incomplete occupies mental space. Complete or consciously defer."
        howTo={[
          'List all unfinished projects, conversations, tasks',
          'For each: complete it, schedule specific time to complete, or consciously decide to abandon',
          'No vague &quot;someday&quot;—if it matters, schedule it. If not, delete it',
          'Reply to pending messages or delete',
          'Finish started books or remove from list'
        ]}
        frequency="Monthly review of all open loops"
        benefit="Mental space freed up, reduced background anxiety, improved presence"
      />

      <MentalMinimalismCard
        technique="The Worry Inventory"
        description="Externalize worries to see which are actionable vs. which are just mental noise"
        howTo={[
          'Write every worry—big and small',
          'Separate into: things I can control vs. things I cannot',
          'For controllable worries: What&apos;s one action I can take?',
          'For uncontrollable worries: acknowledge and practice letting go',
          'Set worry time—15 minutes daily to address worries, then close'
        ]}
        frequency="Daily or when anxiety is high"
        benefit="Reduced rumination, actionable solutions for real problems, acceptance of what you can&apos;t control"
      />

      <Section>
        <h2 className="section-title">Time Minimalism: Protecting Your Calendar</h2>
        <p className="paragraph">
          Your time is your most finite resource. Calendar clutter creates perpetual overwhelm and prevents deep work:
        </p>
      </Section>

      <TimeMinimalismCard
        principle="The 20% Rule"
        description="Keep 20% of your calendar unscheduled for thinking, processing, and unexpected priorities"
        implementation="If your calendar is 100% full, you&apos;re overcommitted. Delete or delegate until you have breathing room."
        example="40-hour work week = 8 hours should be unscheduled buffer time"
      />

      <TimeMinimalismCard
        principle="One-Touch Meeting Rule"
        description="Before accepting any meeting, ask: Can this be an email? If yes, decline and handle async."
        implementation="Meetings are expensive—they cost everyone's time. Default to async communication. Meetings only for discussion, decision-making, or relationship-building."
        example="Status updates = email. Brainstorming = meeting. Quick questions = Slack."
      />

      <TimeMinimalismCard
        principle="The Hell Yes or No Rule"
        description="If an opportunity or commitment isn't a &quot;hell yes,&quot; it's a no."
        implementation="Don&apos;t say yes out of guilt, obligation, or fear of missing out. Saying yes to everything means saying yes to nothing fully."
        example="&quot;I&apos;d be happy to help&quot; becomes &quot;I appreciate you thinking of me, but I need to decline to protect my current commitments.&quot;"
      />

      <TimeMinimalismCard
        principle="Theme Days"
        description="Dedicate full days to similar types of work instead of fragmenting every day"
        implementation="Monday = strategy, Tuesday/Wednesday = deep creative work, Thursday = meetings, Friday = admin & planning."
        example="Batching similar work reduces context switching and increases quality of focus"
      />

      <Section>
        <h2 className="section-title">Relationship Minimalism: Energy Audit</h2>
        <p className="paragraph">
          Not all relationships add value to your life. Some drain more energy than they provide:
        </p>
      </Section>

      <RelationshipAuditCard
        category="Energy Vampires"
        characteristics={[
          'Every interaction leaves you exhausted',
          'Constant drama, complaints, negativity',
          'Take but rarely give',
          'Don&apos;t respect your boundaries',
          'You dread seeing their name on your phone'
        ]}
        action="Minimize contact, set firm boundaries, or end relationship if toxic"
      />

      <RelationshipAuditCard
        category="Neutral Relationships"
        characteristics={[
          'Neither energizing nor draining',
          'Obligation-based (distant relatives, old friends)',
          'Little in common anymore',
          'Interactions feel forced or surface-level',
          'You maintain out of guilt, not genuine connection'
        ]}
        action="Reduce frequency, let naturally fade, or be honest about changed connection"
      />

      <RelationshipAuditCard
        category="Life-Giving Relationships"
        characteristics={[
          'Leave you energized, inspired, supported',
          'Mutual give-and-take',
          'Respect boundaries and reciprocate effort',
          'Share values and genuine interest in each other',
          'You look forward to spending time together'
        ]}
        action="Prioritize these relationships—invest time and energy here"
      />

      <HighlightBox title="🤝 Relationship Truth">
        <p>
          You become the average of the five people you spend the most time with. If those five drain your energy, create drama, or pull you away from your goals, no amount of personal development will overcome that influence. Choose your inner circle intentionally.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The 30-Day Minimalism Challenge</h2>
        <p className="paragraph">
          Implement minimalism progressively across all domains:
        </p>
      </Section>

      <MinimalismWeekCard
        week="Week 1: Physical Space"
        focus="Declutter one room or category completely"
        tasks={[
          'Choose highest-impact space (bedroom or workspace)',
          'Use Four-Box Method: Keep, Donate, Trash, Undecided',
          'Remove 30 items minimum',
          'Organize what remains with designated homes',
          'Take before/after photos—notice how you feel'
        ]}
        success="Space feels open and calm. You notice immediate mental relief."
      />

      <MinimalismWeekCard
        week="Week 2: Digital Minimalism"
        focus="Clean phone, computer, and email"
        tasks={[
          'Delete unused apps (keep under 30 total)',
          'Unsubscribe from all newsletters you don&apos;t read',
          'Organize computer files—clear desktop completely',
          'Turn off all non-essential notifications',
          'Process inbox to zero (or under 20)'
        ]}
        success="Digital spaces feel clean. Reduced phone checking. Better focus."
      />

      <MinimalismWeekCard
        week="Week 3: Mental & Time Minimalism"
        focus="Clear mental clutter and protect calendar"
        tasks={[
          'Daily brain dump for 7 days straight',
          'Close all open loops—complete, schedule, or delete',
          'Cancel one recurring commitment that drains energy',
          'Create decision-making framework to reduce future decisions',
          'Block focus time on calendar—protect it'
        ]}
        success="Mind feels clearer. Less anxiety. More present in moments."
      />

      <MinimalismWeekCard
        week="Week 4: Relationship Audit & Maintenance"
        focus="Evaluate relationships and establish boundaries"
        tasks={[
          'List all relationships—categorize as energizing, neutral, or draining',
          'Reduce contact with energy vampires',
          'Reach out to 3 life-giving relationships',
          'Practice saying no to obligations without guilt',
          'Create systems to maintain minimalism (one in, one out)'
        ]}
        success="More time with people who matter. Less obligation. Clearer boundaries."
      />

      <Section>
        <h2 className="section-title">Maintaining Minimalism: Systems for Long-Term Clarity</h2>
        <p className="paragraph">
          Minimalism isn&apos;t a one-time project—it requires ongoing systems to prevent re-accumulation:
        </p>
      </Section>

      <MaintenanceSystemCard
        system="One In, One Out"
        description="For every new item entering your life, one old item must leave"
        applies="Physical possessions, apps, subscriptions, commitments"
        howTo="Before buying or agreeing to something new, identify what will be replaced or removed"
      />

      <MaintenanceSystemCard
        system="Weekly Reset"
        description="30-minute weekly maintenance prevents accumulation"
        applies="All domains—physical, digital, mental, time, relationships"
        howTo="Friday afternoon: clear workspace, process inbox, review calendar, brain dump, tidy living spaces"
      />

      <MaintenanceSystemCard
        system="90-Day Purge"
        description="Quarterly deep cleaning catches what weekly resets miss"
        applies="Closets, files, apps, subscriptions, projects"
        howTo="First day of each quarter: remove items/commitments that crept in, reassess what&apos;s serving you"
      />

      <MaintenanceSystemCard
        system="Default to No"
        description="Make &quot;no&quot; your default answer to new commitments—only say yes to exceptional opportunities"
        applies="Meetings, projects, social obligations, purchases"
        howTo="When asked for something, default response: &quot;Let me check my commitments and get back to you.&quot; Then evaluate honestly."
      />

      <Section>
        <h2 className="section-title">Common Minimalism Obstacles</h2>
        <p className="paragraph">
          Anticipate and overcome these common barriers to maintaining minimalism:
        </p>
      </Section>

      <ObstacleCard
        obstacle="&quot;But I Might Need It Someday&quot;"
        reality="You probably won&apos;t. And if you do, you can likely borrow, rent, or buy it then for less than the mental cost of storing it for years."
        reframe="If I needed this in an emergency, could I acquire it within 24 hours? If yes, let it go."
      />

      <ObstacleCard
        obstacle="Sunk Cost Fallacy"
        reality="&quot;I spent money on this&quot; isn&apos;t a reason to keep it if you&apos;re not using it. The money is already gone—don&apos;t compound the loss by keeping something that adds no value."
        reframe="The cost is already sunk. The only question is: Does this serve my life now? If not, donate it so someone else can benefit."
      />

      <ObstacleCard
        obstacle="Guilt About Gifts"
        reality="The gift was given with love. That love doesn&apos;t disappear if you donate an item you don&apos;t use. The gift served its purpose—showing care. The object is optional."
        reframe="Take a photo to remember the thought. Donate the item to someone who will use it. The giver would want you to have a clutter-free, peaceful space."
      />

      <ObstacleCard
        obstacle="Fear of Regret"
        reality="Research shows people almost never regret getting rid of things. You regret keeping clutter far more than occasionally wishing you had an item you can easily replace."
        reframe="Track what you actually miss after donating. It&apos;s almost always nothing. And if you do miss something, it&apos;s usually easily replaced."
      />

      <ObstacleCard
        obstacle="Family Pressure"
        reality="Your family members don't live in your space or experience your stress. Their opinions about your minimalism are less important than your mental health and clarity."
        reframe="&quot;I appreciate your concern. I&apos;ve found that simplifying my space has significantly improved my well-being. This is what works for me.&quot;"
      />

      <HighlightBox title="🧘 Minimalism Mindset">
        <p>
          Minimalism isn&apos;t about deprivation—it&apos;s about freedom. You&apos;re not losing things; you&apos;re gaining space, time, energy, clarity, and focus. Every item you release is a burden lifted.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Measuring Your Progress</h2>
        <p className="paragraph">
          Track these indicators to see how minimalism improves your mental clarity:
        </p>
      </Section>

      <ProgressMetricCard
        metric="Time to Find Items"
        before="Searching for keys, documents, tools regularly"
        after="Everything has a home—finding items takes seconds"
        measurement="Track how often you search for things per week"
      />

      <ProgressMetricCard
        metric="Morning Mental Load"
        before="Wake up immediately thinking about everything you need to do"
        after="Wake up calm with clear priorities already established"
        measurement="Rate morning anxiety 1-10 daily"
      />

      <ProgressMetricCard
        metric="Decision Speed"
        before="Analysis paralysis on minor decisions"
        after="Quick, confident decisions with less overthinking"
        measurement="Notice how long simple decisions take"
      />

      <ProgressMetricCard
        metric="Focus Duration"
        before="Easily distracted, fragmented attention, constant interruptions"
        after="Longer periods of unbroken focus, deeper work quality"
        measurement="Track average focus block duration before interruption"
      />

      <ProgressMetricCard
        metric="Stress Level"
        before="Constant low-grade anxiety from visual and mental clutter"
        after="Calmer baseline, better emotional regulation, improved sleep"
        measurement="Weekly stress rating 1-10, sleep quality tracking"
      />

      <Section>
        <h2 className="section-title">Advanced Minimalism Concepts</h2>
        <p className="paragraph">
          Once basics are established, these advanced principles deepen the practice:
        </p>
      </Section>

      <AdvancedMinimalismCard
        concept="Essentialism: The Disciplined Pursuit of Less"
        principle="Do less, but better. The way to accomplish more is to do fewer things—but do them exceptionally well."
        application="Instead of 10 goals, have 3. Instead of 20 projects, have 5. Quality over quantity in everything."
      />

      <AdvancedMinimalismCard
        concept="Cost Per Use"
        principle="Value isn&apos;t what you paid—it&apos;s cost divided by times used. A $200 jacket worn 100 times is $2 per use. A $50 jacket worn twice is $25 per use."
        application="Buy quality items you&apos;ll use constantly instead of cheap items that accumulate unused. Prioritize function over novelty."
      />

      <AdvancedMinimalismCard
        concept="Opportunity Cost of Ownership"
        principle="Every item you own costs more than its purchase price—it costs maintenance, storage space, mental energy, and opportunities for what that money could have bought."
        application="Before acquiring anything, consider: What am I giving up to own this? Is it worth the trade-off?"
      />

      <AdvancedMinimalismCard
        concept="Intentional Acquisition"
        principle="Most clutter enters through mindless acquisition. Create friction before purchases with waiting periods and required justification."
        application="30-day rule for non-essential purchases. Must justify in writing why you need it and where it will live before buying."
      />

      <Section>
        <h2 className="section-title">Your Minimalism Action Plan</h2>
        <p className="paragraph">
          Create your personalized minimalism strategy:
        </p>
      </Section>

      <MinimalismActionPlanExercise />

      <HighlightBox title="🌟 Final Truth">
        <p>
          The goal of minimalism isn&apos;t to own as little as possible—it&apos;s to remove everything that doesn&apos;t serve your life so you can focus completely on what does. When you simplify your external environment, you automatically simplify your internal experience. Mental clarity isn&apos;t something you achieve—it&apos;s what remains when you remove the clutter.
        </p>
      </HighlightBox>

      <Section>
        <div className="commitment-section">
          <label className="commitment-prompt">My minimalism commitment:</label>
          <textarea
            className="commitment-input"
            placeholder="Write your commitment to minimalism and mental clarity. Which domain will you tackle first? What would mental clarity look like for you?"
          />
        </div>
      </Section>
    </div>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

interface MinimalismDomainCardProps {
  domain: string;
  description: string;
  impact: string;
  goal: string;
}

function MinimalismDomainCard({ domain, description, impact, goal }: MinimalismDomainCardProps) {
  return (
    <div className="domain-card">
      <h3 className="domain-title">{domain}</h3>
      
      <div className="domain-section">
        <div className="domain-label">What it includes:</div>
        <p className="domain-text">{description}</p>
      </div>
      <div className="domain-section">
        <div className="domain-label">Impact of clutter:</div>
        <p className="domain-text">{impact}</p>
      </div>
      <div className="domain-goal">
        <div className="domain-goal-label">Goal:</div>
        <p className="domain-goal-text">{goal}</p>
      </div>
    </div>
  );
}

interface DeclutteringMethodCardProps {
  method: string;
  process: string[];
  bestFor: string;
  timeline: string;
}

function DeclutteringMethodCard({ method, process, bestFor, timeline }: DeclutteringMethodCardProps) {
  return (
    <div className="method-card">
      <h3 className="method-name">{method}</h3>
      <div className="method-process">
        <div className="method-process-label">Process:</div>
        {process.map((step, index) => (
          <div key={index} className="method-step">
            <span className="method-step-number">{index + 1}.</span>
            <span className="method-step-text">{step}</span>
          </div>
        ))}
      </div>
      <div className="method-best-for">
        <div className="method-best-for-label">Best for:</div>
        <p className="method-best-for-text">{bestFor}</p>
      </div>
      <div className="method-timeline">
        <div className="method-timeline-label">Timeline:</div>
        <p className="method-timeline-text">{timeline}</p>
      </div>
    </div>
  );
}

interface RoomStrategyCardProps {
  room: string;
  purpose: string;
  keepOnly: string[];
  eliminate: string[];
  result: string;
}

function RoomStrategyCard({ room, purpose, keepOnly, eliminate, result }: RoomStrategyCardProps) {
  return (
    <div className="room-card">
      <h3 className="room-name">{room}</h3>
      <p className="room-purpose">Purpose: {purpose}</p>
      <div className="room-section">
        <div className="room-section-label">Keep only:</div>
        {keepOnly.map((item, index) => (
          <div key={index} className="room-item">
            <span className="room-bullet">✓</span>
            <span className="room-item-text">{item}</span>
          </div>
        ))}
      </div>
      <div className="room-section">
        <div className="room-section-label">Eliminate:</div>
        {eliminate.map((item, index) => (
          <div key={index} className="room-item">
            <span className="room-bullet">✗</span>
            <span className="room-item-text">{item}</span>
          </div>
        ))}
      </div>
      <div className="room-result">
        <div className="room-result-label">Result:</div>
        <p className="room-result-text">{result}</p>
      </div>
    </div>
  );
}

interface DigitalMinimalismCardProps {
  area: string;
  problem: string;
  actions: string[];
  result: string;
}

function DigitalMinimalismCard({ area, problem, actions, result }: DigitalMinimalismCardProps) {
  return (
    <div className="digital-card">
      <h3 className="digital-area">{area}</h3>
      
      <div className="digital-problem">
        <div className="digital-problem-label">Problem:</div>
        <p className="digital-problem-text">{problem}</p>
      </div>
      <div className="digital-actions">
        <div className="digital-actions-label">Actions:</div>
        {actions.map((action, index) => (
          <div key={index} className="digital-action-item">
            <span className="digital-action-bullet">•</span>
            <span className="digital-action-text">{action}</span>
          </div>
        ))}
      </div>
      <div className="digital-result">
        <div className="digital-result-label">Result:</div>
        <p className="digital-result-text">{result}</p>
      </div>
    </div>
  );
}

interface MentalMinimalismCardProps {
  technique: string;
  description: string;
  howTo: string[];
  frequency: string;
  benefit: string;
}

function MentalMinimalismCard({ technique, description, howTo, frequency, benefit }: MentalMinimalismCardProps) {
  return (
    <div className="mental-card">
      <h3 className="mental-technique">{technique}</h3>
      <p className="mental-description">{description}</p>
      <div className="mental-how-to">
        <div className="mental-how-to-label">How to practice:</div>
        {howTo.map((step, index) => (
          <div key={index} className="mental-step">
            <span className="mental-step-number">{index + 1}.</span>
            <span className="mental-step-text">{step}</span>
          </div>
        ))}
      </div>
      <div className="mental-frequency">
        <div className="mental-frequency-label">Frequency:</div>
        <p className="mental-frequency-text">{frequency}</p>
      </div>
      <div className="mental-benefit">
        <div className="mental-benefit-label">Benefit:</div>
        <p className="mental-benefit-text">{benefit}</p>
      </div>
    </div>
  );
}

interface TimeMinimalismCardProps {
  principle: string;
  description: string;
  implementation: string;
  example: string;
}

function TimeMinimalismCard({ principle, description, implementation, example }: TimeMinimalismCardProps) {
  return (
    <div className="time-card">
      <h3 className="time-principle">{principle}</h3>
      <p className="time-description">{description}</p>
      <div className="time-implementation">
        <div className="time-implementation-label">Implementation:</div>
        <p className="time-implementation-text">{implementation}</p>
      </div>
      <div className="time-example">
        <div className="time-example-label">Example:</div>
        <p className="time-example-text">{example}</p>
      </div>
    </div>
  );
}

interface RelationshipAuditCardProps {
  category: string;
  characteristics: string[];
  action: string;
}

function RelationshipAuditCard({ category, characteristics, action }: RelationshipAuditCardProps) {
  return (
    <div className="relationship-card">
      <h3 className="relationship-category">{category}</h3>
      <div className="relationship-characteristics">
        <div className="relationship-characteristics-label">Signs:</div>
        {characteristics.map((char, index) => (
          <div key={index} className="relationship-char-item">
            <span className="relationship-char-bullet">•</span>
            <span className="relationship-char-text">{char}</span>
          </div>
        ))}
      </div>
      <div className="relationship-action">
        <div className="relationship-action-label">What to do:</div>
        <p className="relationship-action-text">{action}</p>
      </div>
    </div>
  );
}

interface MinimalismWeekCardProps {
  week: string;
  focus: string;
  tasks: string[];
  success: string;
}

function MinimalismWeekCard({ week, focus, tasks, success }: MinimalismWeekCardProps) {
  return (
    <div className="week-card">
      <h3 className="week-number">{week}</h3>
      <p className="week-focus">{focus}</p>
      <div className="week-tasks">
        <div className="week-tasks-label">Tasks:</div>
        {tasks.map((task, index) => (
          <div key={index} className="week-task-item">
            <span className="week-task-bullet">□</span>
            <span className="week-task-text">{task}</span>
          </div>
        ))}
      </div>
      <div className="week-success">
        <div className="week-success-label">Success:</div>
        <p className="week-success-text">{success}</p>
      </div>
    </div>
  );
}

interface MaintenanceSystemCardProps {
  system: string;
  description: string;
  applies: string;
  howTo: string;
}

function MaintenanceSystemCard({ system, description, applies, howTo }: MaintenanceSystemCardProps) {
  return (
    <div className="maintenance-card">
      <h3 className="maintenance-system">{system}</h3>
      <p className="maintenance-description">{description}</p>
      <div className="maintenance-applies">
        <div className="maintenance-applies-label">Applies to:</div>
        <p className="maintenance-applies-text">{applies}</p>
      </div>
      <div className="maintenance-how-to">
        <div className="maintenance-how-to-label">How:</div>
        <p className="maintenance-how-to-text">{howTo}</p>
      </div>
    </div>
  );
}

interface ObstacleCardProps {
  obstacle: string;
  reality: string;
  reframe: string;
}

function ObstacleCard({ obstacle, reality, reframe }: ObstacleCardProps) {
  return (
    <div className="obstacle-card">
      <h3 className="obstacle-title">{obstacle}</h3>
      <div className="obstacle-reality">
        <div className="obstacle-reality-label">Reality:</div>
        <p className="obstacle-reality-text">{reality}</p>
      </div>
      <div className="obstacle-reframe">
        <div className="obstacle-reframe-label">Reframe:</div>
        <p className="obstacle-reframe-text">{reframe}</p>
      </div>
    </div>
  );
}

interface ProgressMetricCardProps {
  metric: string;
  before: string;
  after: string;
  measurement: string;
}

function ProgressMetricCard({ metric, before, after, measurement }: ProgressMetricCardProps) {
  return (
    <div className="progress-card">
      <h3 className="progress-metric">{metric}</h3>
      <div className="progress-comparison">
        <div className="progress-before">
          <div className="progress-before-label">Before:</div>
          <p className="progress-before-text">{before}</p>
        </div>
        <span className="progress-arrow">→</span>
        <div className="progress-after">
          <div className="progress-after-label">After:</div>
          <p className="progress-after-text">{after}</p>
        </div>
      </div>
      <div className="progress-measurement">
        <div className="progress-measurement-label">How to track:</div>
        <p className="progress-measurement-text">{measurement}</p>
      </div>
    </div>
  );
}

interface AdvancedMinimalismCardProps {
  concept: string;
  principle: string;
  application: string;
}

function AdvancedMinimalismCard({ concept, principle, application }: AdvancedMinimalismCardProps) {
  return (
    <div className="advanced-card">
      <h3 className="advanced-concept">{concept}</h3>
      <p className="advanced-principle">{principle}</p>
      <div className="advanced-application">
        <div className="advanced-application-label">Application:</div>
        <p className="advanced-application-text">{application}</p>
      </div>
    </div>
  );
}

function MinimalismActionPlanExercise() {
  return (
    <div className="plan-card">
      <h3 className="plan-title">Create Your Minimalism Action Plan</h3>
      
      <div className="plan-section">
        <label className="plan-label">Domain causing most stress (physical, digital, time, mental, or relationships):</label>
        <textarea
          className="plan-input"
          placeholder="Example: Digital clutter - my phone and email are overwhelming..."
        />
      </div>

      <div className="plan-section">
        <label className="plan-label">First area I'll declutter (be specific):</label>
        <textarea
          className="plan-input"
          placeholder="Example: Bedroom closet - will use Four-Box Method this Saturday morning..."
        />
      </div>

      <div className="plan-section">
        <label className="plan-label">Maintenance system I'll implement:</label>
        <textarea
          className="plan-input"
          placeholder="Example: One In, One Out rule for clothes, Weekly Reset every Friday at 4 PM..."
        />
      </div>

      <div className="plan-section">
        <label className="plan-label">One commitment/obligation I'll eliminate this month:</label>
        <textarea
          className="plan-input"
          placeholder="Example: Monthly committee meeting that drains energy without meaningful impact..."
        />
      </div>

      <div className="plan-section">
        <label className="plan-label">How I'll measure mental clarity improvement:</label>
        <textarea
          className="plan-input"
          placeholder="Example: Track morning anxiety level 1-10, notice how long I can focus without distraction..."
        />
      </div>
    </div>
  );
}
