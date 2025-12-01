import { useState } from 'react';
import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './SettingMeaningfulGoals.css';

export function SettingMeaningfulGoals() {
  return (
    <div className="meaningful-goals-content">
      <Section>
        <h2 className="section-title">Setting Meaningful Goals</h2>
        <p className="paragraph">
          Most people set goals wrong. They chase external achievements—promotions, money, possessions—without asking whether these goals actually connect to what they value most deeply. They achieve the goal and feel empty, or worse, they sacrifice their wellbeing pursuing something that was never truly theirs.
        </p>
        <p className="paragraph">
          Meaningful goals are different. They emerge from your values, align with your authentic self, and create lasting fulfillment when achieved. This section will help you set goals that matter—goals that energize you, reflect who you are becoming, and contribute to a life well-lived.
        </p>
      </Section>

      <HighlightBox title="🎯 The Goal Paradox">
        <p>
          Research shows that achieving goals only brings lasting happiness when those goals align with intrinsic values. Externally-motivated goals (money, status, approval) often leave people less satisfied than before they achieved them. The quality of your goals matters more than the quantity.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Why Most Goals Fail</h2>
        <p className="paragraph">
          Before learning how to set meaningful goals, understand why most goals fail. These patterns sabotage even well-intentioned efforts:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">❌</span>
            <div>
              <strong>Disconnected from values:</strong> Goals chosen because &quot;you should&quot; rather than because they genuinely matter to you
            </div>
          </li>
          <li>
            <span className="icon">❌</span>
            <div>
              <strong>Outcome-only focus:</strong> Fixating on the destination without enjoying or designing the journey
            </div>
          </li>
          <li>
            <span className="icon">❌</span>
            <div>
              <strong>Too vague:</strong> &quot;Get healthier&quot; or &quot;be more productive&quot; without specific, measurable criteria
            </div>
          </li>
          <li>
            <span className="icon">❌</span>
            <div>
              <strong>Too many at once:</strong> Splitting energy across too many goals dilutes focus and guarantees mediocre progress
            </div>
          </li>
          <li>
            <span className="icon">❌</span>
            <div>
              <strong>No system for progress:</strong> Goals without habits and routines to support them remain wishes
            </div>
          </li>
          <li>
            <span className="icon">❌</span>
            <div>
              <strong>External validation seeking:</strong> Pursuing what impresses others rather than what fulfills you
            </div>
          </li>
        </ul>
      </Section>

      <Section>
        <h2 className="section-title">The Foundation: Values-Based Goal Setting</h2>
        <p className="paragraph">
          Meaningful goals must be rooted in your core values—the principles that define who you are and what matters most to you. Goals that align with values create intrinsic motivation that sustains effort through inevitable challenges:
        </p>
      </Section>

      <ValuesExplorationCard
        title="Identifying Your Core Values"
        instructions={[
          'Reflect on moments when you felt most alive, fulfilled, and proud of yourself',
          'What were you doing? Who were you with? What about the experience mattered?',
          'Notice patterns across peak experiences—these reveal your authentic values',
          'Distinguish between "aspirational" values (what you think you should value) and "actual" values (what you genuinely care about)'
        ]}
        commonValues={[
          'Growth & Learning', 'Family & Relationships', 'Freedom & Independence',
          'Creativity & Expression', 'Health & Vitality', 'Service & Contribution',
          'Adventure & Exploration', 'Security & Stability', 'Achievement & Excellence',
          'Authenticity & Integrity', 'Connection & Community', 'Peace & Balance'
        ]}
        warning="If you struggle to identify values, that's information—you may have been living by others' expectations rather than your own compass"
      />

      <HighlightBox title="💡 Values Test">
        <p>
          Ask yourself: &quot;If no one would ever know about this accomplishment—no recognition, no praise, no external reward—would I still want to pursue it?&quot; If yes, the goal likely reflects intrinsic values. If no, examine whether you&apos;re chasing someone else&apos;s definition of success.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The Three Dimensions of Meaningful Goals</h2>
        <p className="paragraph">
          Truly meaningful goals balance three interconnected dimensions. Neglecting any dimension creates imbalance and eventual dissatisfaction:
        </p>
      </Section>

      <GoalDimensionCard
        dimension="1"
        title="Being Goals"
        subtitle="Who You Are Becoming"
        description="Goals about character development, identity, and the person you want to become. These are the foundation—achievement without becoming creates hollow success."
        examples={[
          'Become someone who prioritizes health and fitness',
          'Develop into a patient, present parent',
          'Grow into a confident, authentic leader',
          'Cultivate resilience in the face of setbacks',
          'Become someone who lives with integrity'
        ]}
        question="Who do you need to become to achieve what you want? What character traits must you develop?"
      />

      <GoalDimensionCard
        dimension="2"
        title="Doing Goals"
        subtitle="What You Are Creating"
        description="Goals about actions, achievements, and tangible results. These give direction and create milestones—but must serve your being goals."
        examples={[
          'Complete a marathon or half-marathon',
          'Launch a business or side project',
          'Write and publish a book',
          'Achieve a professional certification',
          'Travel to 5 new countries'
        ]}
        question="What specific achievements would express who you're becoming? What would you be proud to have done?"
      />

      <GoalDimensionCard
        dimension="3"
        title="Having Goals"
        subtitle="What You Want to Experience"
        description="Goals about circumstances, possessions, and life conditions. These support being and doing—but pursuing them directly often backfires."
        examples={[
          'Financial security and freedom from money stress',
          'A home that supports wellbeing and creativity',
          'Deep, meaningful relationships',
          'Good physical health and energy',
          'Work-life balance and time flexibility'
        ]}
        question="What circumstances would support your becoming and doing? What life conditions would enable your best self?"
      />

      <HighlightBox title="🔄 The Priority Order">
        <p>
          Most people prioritize backwards: Having → Doing → Being. (&quot;When I have more money, I&apos;ll do what I love, then I&apos;ll be happy.&quot;) This rarely works. Reverse the order: Being → Doing → Having. Become first, act from that identity, and having follows naturally.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">SMART Goals Enhanced: The SMARTERV Framework</h2>
        <p className="paragraph">
          SMART goals (Specific, Measurable, Achievable, Relevant, Time-bound) are a good start but incomplete. Add three dimensions for meaningful goals:
        </p>
      </Section>

      <SMARTERVCard
        letter="S"
        title="Specific"
        description="Crystal clear what success looks like"
        bad="Get in shape"
        good="Exercise 4x weekly: 2 strength sessions + 2 cardio sessions"
        tip="Use the 'newspaper test'—could someone write a headline about your achievement?"
      />

      <SMARTERVCard
        letter="M"
        title="Measurable"
        description="Quantifiable progress indicators"
        bad="Save more money"
        good="Save $500/month, reaching $6,000 emergency fund by December"
        tip="Define both lead metrics (behaviors) and lag metrics (outcomes)"
      />

      <SMARTERVCard
        letter="A"
        title="Achievable"
        description="Challenging but realistic given your current situation"
        bad="Become fluent in Japanese in 3 months"
        good="Complete Japanese N5 level certification in 12 months with 30 min daily study"
        tip="Stretch goals inspire; impossible goals demoralize. Find the zone."
      />

      <SMARTERVCard
        letter="R"
        title="Relevant"
        description="Connected to larger life vision and priorities"
        bad="Learn to code because it's trendy"
        good="Learn Python to automate reporting, freeing 5 hours weekly for strategic work"
        tip="Ask: Does this goal serve my bigger picture or distract from it?"
      />

      <SMARTERVCard
        letter="T"
        title="Time-Bound"
        description="Clear deadline creating urgency"
        bad="Write a book someday"
        good="Complete 50,000-word first draft by March 31st"
        tip="Break big goals into quarterly, monthly, and weekly milestones"
      />

      <SMARTERVCard
        letter="E"
        title="Exciting"
        description="Generates genuine enthusiasm and energy"
        bad="Exercise because I should"
        good="Train for the charity 5K because I love supporting the cause and the community of runners"
        tip="If the goal doesn't excite you, you won't sustain the effort. Find the spark."
      />

      <SMARTERVCard
        letter="R"
        title="Reviewed"
        description="Regularly assessed and adjusted"
        bad="Set and forget annual goals"
        good="Weekly review of progress, quarterly goal adjustment based on learnings"
        tip="Goals should evolve as you do. Rigid goals become outdated or irrelevant."
      />

      <SMARTERVCard
        letter="V"
        title="Values-Aligned"
        description="Rooted in what matters most to you"
        bad="Pursue promotion for status"
        good="Pursue promotion because leadership role enables mentoring others—my core value"
        tip="Every goal should pass the values test. If it doesn't align, reconsider it."
      />

      <Section>
        <h2 className="section-title">The Goal Hierarchy: From Vision to Action</h2>
        <p className="paragraph">
          Meaningful goals exist in a hierarchy—from life vision down to daily actions. Each level informs and supports the others:
        </p>
      </Section>

      <GoalHierarchyCard
        level="1"
        title="Life Vision"
        timeframe="20+ years"
        description="Your overarching sense of what a life well-lived looks like for you. Not specific achievements—the essence of how you want to experience life."
        example="Live with creative freedom, deep relationships, continuous growth, and meaningful contribution to others"
        question="When I'm 80, looking back, what will have made my life meaningful?"
      />

      <GoalHierarchyCard
        level="2"
        title="5-Year Goals"
        timeframe="3-5 years"
        description="Major life milestones and transformations. The big shifts in circumstances, capabilities, or identity you want to achieve."
        example="Build a sustainable creative business, raise emotionally healthy children, achieve financial independence"
        question="What major accomplishments or changes would make me proud in 5 years?"
      />

      <GoalHierarchyCard
        level="3"
        title="Annual Goals"
        timeframe="12 months"
        description="Specific, measurable achievements that move you toward 5-year goals. The concrete results you commit to this year."
        example="Launch first digital product generating $2K/month, complete parenting course, max out 401k contribution"
        question="What must I accomplish this year to stay on track for my 5-year vision?"
      />

      <GoalHierarchyCard
        level="4"
        title="Quarterly Milestones"
        timeframe="3 months"
        description="Chunks of annual goals into 90-day sprints. Short enough to maintain urgency, long enough for meaningful progress."
        example="Q1: Research and validate product idea. Q2: Build MVP and test with 20 users. Q3: Launch and iterate..."
        question="What must be true 90 days from now for my annual goal to remain achievable?"
      />

      <GoalHierarchyCard
        level="5"
        title="Monthly Targets"
        timeframe="30 days"
        description="Specific projects, tasks, and habits that advance quarterly milestones. Clear, actionable deliverables."
        example="Complete market research interviews with 15 potential customers, analyze findings, define product requirements"
        question="What specific outputs will I complete this month?"
      />

      <GoalHierarchyCard
        level="6"
        title="Weekly Actions"
        timeframe="7 days"
        description="The actual work that gets scheduled. Tasks small enough to complete, specific enough to track."
        example="Monday: 3 customer interviews. Wednesday: 3 interviews. Friday: Begin analysis document."
        question="What goes on my calendar this week to ensure monthly progress?"
      />

      <GoalHierarchyCard
        level="7"
        title="Daily Habits"
        timeframe="Daily"
        description="The non-negotiable behaviors that compound over time. Small actions that, done consistently, guarantee progress."
        example="30 min morning deep work on product. 10 min evening reflection and planning. Daily exercise."
        question="What daily habits will make my goals inevitable rather than hopeful?"
      />

      <Section>
        <h2 className="section-title">The Goldilocks Rule: Finding the Right Challenge Level</h2>
        <p className="paragraph">
          Goals that are too easy bore you; goals that are too hard demoralize you. Peak motivation happens at about 4% beyond your current ability—challenging enough to require growth, achievable enough to maintain belief:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">😴</span>
            <div>
              <strong>Too easy:</strong> Goals well within your current ability create boredom and apathy. There&apos;s no growth, no engagement, no satisfaction in achieving them.
            </div>
          </li>
          <li>
            <span className="icon">✨</span>
            <div>
              <strong>Just right (Flow Zone):</strong> Goals that stretch your abilities require focus and growth but remain achievable. This is where flow states happen—where you feel challenged but capable.
            </div>
          </li>
          <li>
            <span className="icon">😰</span>
            <div>
              <strong>Too hard:</strong> Goals far beyond current ability create anxiety and overwhelm. You avoid the work because failure seems inevitable.
            </div>
          </li>
        </ul>
      </Section>

      <HighlightBox title="🎚️ Calibration Tip">
        <p>
          Your goal should make you feel about 70% confident you can achieve it. If you&apos;re 90%+ confident, raise the bar. If you&apos;re below 50% confident, break it into smaller steps or extend the timeline. The sweet spot: &quot;I&apos;ll have to grow, but I believe I can do this.&quot;
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Process Goals vs. Outcome Goals</h2>
        <p className="paragraph">
          Most people only set outcome goals—the results they want. But outcomes are partially outside your control. Process goals—the behaviors and systems that lead to outcomes—are 100% within your control:
        </p>
      </Section>

      <GoalTypeComparisonCard
        outcomeGoal="Lose 20 pounds"
        processGoal="Exercise 4x weekly, eat protein with every meal, track food daily"
        insight="You can't directly control fat loss, but you can control these behaviors. Do the behaviors consistently, and the outcome follows."
      />

      <GoalTypeComparisonCard
        outcomeGoal="Get promoted to senior role"
        processGoal="Complete one visible project per quarter, volunteer for leadership opportunities, document accomplishments monthly"
        insight="Promotions depend on many factors beyond your control. Focus on controllable behaviors that make promotion likely."
      />

      <GoalTypeComparisonCard
        outcomeGoal="Build $100K emergency fund"
        processGoal="Automate $1,500 monthly transfer to savings, review expenses weekly, increase savings rate 1% quarterly"
        insight="Market returns vary, unexpected expenses happen. Control the savings behavior, and wealth accumulates."
      />

      <GoalTypeComparisonCard
        outcomeGoal="Publish a bestselling book"
        processGoal="Write 500 words daily, submit to 2 publishers weekly, build email list with consistent content"
        insight="Bestseller status involves luck, timing, and market forces. Write consistently and create opportunities."
      />

      <HighlightBox title="🔑 The Formula">
        <p>
          Set ONE compelling outcome goal (your destination) + THREE daily/weekly process goals (your vehicle). Track process goals religiously. Review outcome progress quarterly. Adjust process if outcomes aren&apos;t materializing despite consistent behavior.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Avoiding Common Goal-Setting Traps</h2>
        <p className="paragraph">
          Even well-designed goals can go wrong. Watch for these patterns:
        </p>
      </Section>

      <GoalTrapCard
        trap="The Comparison Trap"
        description="Setting goals based on others' achievements rather than your own values and circumstances"
        example="&quot;She runs a 7-figure business—I should too&quot; when you actually value work-life balance over maximum revenue"
        solution="Filter all external inspiration through your values. Ask: Is this MY goal or am I borrowing someone else's?"
      />

      <GoalTrapCard
        trap="The Perfection Trap"
        description="Waiting until you have the perfect goal before starting, or abandoning goals that need adjustment"
        example="Spending months &quot;researching&quot; the perfect business idea instead of testing simple versions"
        solution="Good goals evolve. Start with your best guess and refine as you learn. Action creates clarity."
      />

      <GoalTrapCard
        trap="The 'Someday' Trap"
        description="Setting vague future goals without concrete timelines or first steps"
        example="&quot;I want to travel more&quot; without booking anything or saving specific travel funds"
        solution="Every goal needs a deadline and an immediate first action. Book the trip or start the savings account TODAY."
      />

      <GoalTrapCard
        trap="The Overcommitment Trap"
        description="Saying yes to too many goals, diluting energy and guaranteeing mediocre results everywhere"
        example="New Year's resolutions covering fitness, diet, career, relationships, hobbies, learning, and finances"
        solution="Choose 1-3 major goals maximum. It's better to fully achieve one goal than partially achieve five."
      />

      <GoalTrapCard
        trap="The All-or-Nothing Trap"
        description="Abandoning goals completely after any setback or imperfect execution"
        example="Missing one workout leading to &quot;I've already failed this week, might as well skip the rest&quot;"
        solution="Track streaks but don't chain success to perfection. &quot;Never miss twice&quot; is more sustainable than &quot;never miss.&quot;"
      />

      <GoalTrapCard
        trap="The Arrival Fallacy"
        description="Believing you'll finally be happy/satisfied when you reach the goal"
        example="&quot;When I get the promotion, then I'll be content&quot;—but you immediately set a new 'arrival' point"
        solution="Find satisfaction in progress, not just arrival. Goals are directions, not destinations."
      />

      <Section>
        <h2 className="section-title">The Goal-Setting Process</h2>
        <p className="paragraph">
          Follow this systematic process to create meaningful goals:
        </p>
      </Section>

      <GoalProcessStepCard
        step="1"
        title="Clarify Your Values (30-60 minutes)"
        actions={[
          'Review peak life experiences—what made them meaningful?',
          'Identify 3-5 core values that define who you are',
          'Notice where current life conflicts with stated values',
          'Accept your actual values, not your "should" values'
        ]}
        output="Written list of 3-5 core values with personal definitions"
      />

      <GoalProcessStepCard
        step="2"
        title="Envision Your Future Self (45-60 minutes)"
        actions={[
          'Imagine yourself 5 years from now, living your ideal life',
          'What does a typical day look like? Who are you with?',
          'What are you doing? How do you feel?',
          'Write a detailed description from future-you perspective'
        ]}
        output="Vivid written description of your future self and life"
      />

      <GoalProcessStepCard
        step="3"
        title="Identify Gap Areas (30 minutes)"
        actions={[
          'Compare future vision to current reality',
          'In which life areas is the gap largest?',
          'Which gaps create the most pain or limit the most potential?',
          'Rank areas by importance AND urgency'
        ]}
        output="Prioritized list of life areas requiring goal-setting"
      />

      <GoalProcessStepCard
        step="4"
        title="Draft Goal Candidates (45 minutes)"
        actions={[
          'For top 2-3 priority areas, brainstorm possible goals',
          'Apply SMARTERV criteria—specific, measurable, etc.',
          'Test against values—does this goal align?',
          'Apply Goldilocks Rule—is difficulty calibrated?'
        ]}
        output="3-5 candidate goals meeting all criteria"
      />

      <GoalProcessStepCard
        step="5"
        title="Select and Commit (30 minutes)"
        actions={[
          'Choose 1-3 goals maximum for the next 90 days',
          'Write each goal using the full SMARTERV format',
          'Identify the process goals (daily/weekly behaviors)',
          'Share goals with accountability partner if helpful'
        ]}
        output="Final 1-3 goals with process goals defined"
      />

      <GoalProcessStepCard
        step="6"
        title="Design Your System (60 minutes)"
        actions={[
          'Schedule process goals in your calendar',
          'Set up tracking system (app, journal, spreadsheet)',
          'Remove obstacles—what could derail you?',
          'Plan for setbacks—what\'s your recovery protocol?'
        ]}
        output="Complete system: calendar blocks, tracking, obstacle plan"
      />

      <Section>
        <h2 className="section-title">The Weekly and Quarterly Review</h2>
        <p className="paragraph">
          Goals require regular review to stay relevant and on track. Build these review rituals:
        </p>
      </Section>

      <ReviewRitualCard
        type="Weekly Review"
        duration="30-45 minutes"
        when="Sunday evening or Monday morning"
        questions={[
          'Did I complete my process goals this week? If not, why?',
          'What progress did I make toward outcome goals?',
          'What worked well? What will I do differently?',
          'What\'s the single most important focus for next week?'
        ]}
        actions="Adjust next week's plan based on learnings. Celebrate wins. Address obstacles."
      />

      <ReviewRitualCard
        type="Quarterly Review"
        duration="2-3 hours"
        when="End of each quarter"
        questions={[
          'Am I on track for my annual goals? What\'s the % progress?',
          'Do these goals still align with my values and vision?',
          'What major lessons have I learned this quarter?',
          'What should I start, stop, or continue?'
        ]}
        actions="Revise goals if needed. Set next quarter milestones. Update systems and processes."
      />

      <Section>
        <h2 className="section-title">Goal Setting for Different Life Areas</h2>
        <p className="paragraph">
          Meaningful goals span multiple life dimensions. Consider goals in each area, but don&apos;t try to pursue major goals in all areas simultaneously:
        </p>
      </Section>

      <LifeAreaCard
        area="Health & Energy"
        icon="💪"
        questions={[
          'What energy level do I want daily?',
          'How do I want to feel in my body?',
          'What health habits would transform my wellbeing?'
        ]}
        exampleGoals={[
          'Build to 30 minutes cardio 4x weekly by Q2',
          'Establish consistent 7-hour sleep schedule',
          'Reduce processed food to 20% of meals'
        ]}
      />

      <LifeAreaCard
        area="Career & Work"
        icon="💼"
        questions={[
          'What impact do I want to have through my work?',
          'What skills would open new possibilities?',
          'What does career success mean to ME?'
        ]}
        exampleGoals={[
          'Complete leadership certification program',
          'Build side income stream to $1K/month',
          'Reduce work hours to 45/week while maintaining output'
        ]}
      />

      <LifeAreaCard
        area="Relationships"
        icon="❤️"
        questions={[
          'Which relationships deserve more investment?',
          'What relationship skills would benefit all connections?',
          'How do I want people to experience me?'
        ]}
        exampleGoals={[
          'Weekly date night with partner (scheduled, protected)',
          'Monthly 1:1 time with each close friend',
          'Daily 15 minutes of undistracted family time'
        ]}
      />

      <LifeAreaCard
        area="Financial"
        icon="💰"
        questions={[
          'What role do I want money to play in my life?',
          'What financial position would reduce stress?',
          'What does "enough" actually look like?'
        ]}
        exampleGoals={[
          'Build 6-month emergency fund',
          'Eliminate consumer debt by December',
          'Increase savings rate to 25% of income'
        ]}
      />

      <LifeAreaCard
        area="Personal Growth"
        icon="🌱"
        questions={[
          'What would I learn if I had unlimited time?',
          'What mental/emotional patterns limit me?',
          'Who do I want to become?'
        ]}
        exampleGoals={[
          'Read 24 books this year (2/month)',
          'Complete meditation course and build daily practice',
          'Work with therapist on anxiety patterns'
        ]}
      />

      <LifeAreaCard
        area="Fun & Recreation"
        icon="🎮"
        questions={[
          'What activities bring me genuine joy?',
          'When did I last do something just for fun?',
          'What adventures would I regret not having?'
        ]}
        exampleGoals={[
          'Take one weekend trip per month',
          'Join recreational sports league',
          'Schedule weekly hobby time (protected like work)'
        ]}
      />

      <GoalSettingExercise />

      <Section>
        <h2 className="section-title">Making Goals Visible and Present</h2>
        <p className="paragraph">
          Goals stored in a document you never revisit might as well not exist. Make your goals impossible to forget:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">📱</span>
            <div>
              <strong>Phone wallpaper:</strong> Put your top goal as your lock screen. You&apos;ll see it 50+ times daily.
            </div>
          </li>
          <li>
            <span className="icon">📝</span>
            <div>
              <strong>Daily writing:</strong> Rewrite your top goal by hand each morning. Repetition creates focus.
            </div>
          </li>
          <li>
            <span className="icon">🪞</span>
            <div>
              <strong>Visible reminders:</strong> Post-it on bathroom mirror, sticky note on laptop, goal card in wallet.
            </div>
          </li>
          <li>
            <span className="icon">🗣️</span>
            <div>
              <strong>Tell someone:</strong> Sharing goals with trusted others creates gentle accountability.
            </div>
          </li>
          <li>
            <span className="icon">📊</span>
            <div>
              <strong>Track visibly:</strong> Progress chart on wall, app with daily check-in, visual streak counter.
            </div>
          </li>
        </ul>
      </Section>

      <Section>
        <h2 className="section-title">When Goals Need to Change</h2>
        <p className="paragraph">
          Meaningful goals aren&apos;t permanent. Your values clarify, circumstances shift, you grow and change. Here&apos;s when to adjust:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">✓</span>
            <div>
              <strong>Legitimate reasons to change goals:</strong> Values have genuinely shifted, circumstances have dramatically changed, goal was based on incomplete information, pursuing the goal is causing harm
            </div>
          </li>
          <li>
            <span className="icon">⚠️</span>
            <div>
              <strong>Warning signs of premature quitting:</strong> Quitting when it gets hard (not when it&apos;s wrong), changing goals every few weeks, always finding &quot;better&quot; opportunities, fear of failure disguised as strategic pivoting
            </div>
          </li>
        </ul>
      </Section>

      <HighlightBox title="💎 The Commitment Test">
        <p>
          Before changing a goal, ask: &quot;Am I quitting because this is wrong for me, or because it&apos;s hard?&quot; If it&apos;s hard but still aligned with your values, find a way to make it easier rather than abandoning it. If it&apos;s genuinely misaligned, release it without guilt.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Your Goal-Setting Commitment</h2>
        <p className="paragraph">
          Setting meaningful goals is a skill that develops over time. Commit to the practice:
        </p>
        <GoalCommitment />
      </Section>
    </div>
  );
}

// Component Definitions

interface ValuesExplorationCardProps {
  title: string;
  instructions: string[];
  commonValues: string[];
  warning: string;
}

function ValuesExplorationCard({ title, instructions, commonValues, warning }: ValuesExplorationCardProps) {
  return (
    <div className="values-exploration-card">
      <h3 className="values-card-title">{title}</h3>
      <div className="values-instructions">
        {instructions.map((instruction, index) => (
          <div key={index} className="values-instruction">
            <span className="instruction-number">{index + 1}</span>
            <span className="instruction-text">{instruction}</span>
          </div>
        ))}
      </div>
      <div className="common-values-section">
        <h4 className="common-values-title">Common Core Values</h4>
        <div className="values-grid">
          {commonValues.map((value, index) => (
            <span key={index} className="value-chip">{value}</span>
          ))}
        </div>
      </div>
      <div className="values-warning">
        <span className="warning-icon">💡</span>
        <span className="warning-text">{warning}</span>
      </div>
    </div>
  );
}

interface GoalDimensionCardProps {
  dimension: string;
  title: string;
  subtitle: string;
  description: string;
  examples: string[];
  question: string;
}

function GoalDimensionCard({ dimension, title, subtitle, description, examples, question }: GoalDimensionCardProps) {
  return (
    <div className="goal-dimension-card">
      <div className="dimension-header">
        <div className="dimension-number">
          <span className="dimension-number-text">{dimension}</span>
        </div>
        <div className="dimension-title-box">
          <h3 className="dimension-title">{title}</h3>
          <p className="dimension-subtitle">{subtitle}</p>
        </div>
      </div>
      <p className="dimension-description">{description}</p>
      <div className="dimension-examples">
        <h4 className="examples-title">Examples:</h4>
        <ul className="examples-list">
          {examples.map((example, index) => (
            <li key={index}>{example}</li>
          ))}
        </ul>
      </div>
      <div className="dimension-question">
        <span className="question-icon">🤔</span>
        <span className="question-text">{question}</span>
      </div>
    </div>
  );
}

interface SMARTERVCardProps {
  letter: string;
  title: string;
  description: string;
  bad: string;
  good: string;
  tip: string;
}

function SMARTERVCard({ letter, title, description, bad, good, tip }: SMARTERVCardProps) {
  return (
    <div className="smarterv-card">
      <div className="smarterv-header">
        <div className="smarterv-letter">
          <span className="letter-text">{letter}</span>
        </div>
        <div className="smarterv-title-box">
          <h3 className="smarterv-title">{title}</h3>
          <p className="smarterv-description">{description}</p>
        </div>
      </div>
      <div className="smarterv-comparison">
        <div className="comparison-bad">
          <span className="comparison-label">❌ Weak:</span>
          <span className="comparison-text">{bad}</span>
        </div>
        <div className="comparison-good">
          <span className="comparison-label">✓ Strong:</span>
          <span className="comparison-text">{good}</span>
        </div>
      </div>
      <div className="smarterv-tip">
        <span className="tip-icon">💡</span>
        <span className="tip-text">{tip}</span>
      </div>
    </div>
  );
}

interface GoalHierarchyCardProps {
  level: string;
  title: string;
  timeframe: string;
  description: string;
  example: string;
  question: string;
}

function GoalHierarchyCard({ level, title, timeframe, description, example, question }: GoalHierarchyCardProps) {
  return (
    <div className="goal-hierarchy-card">
      <div className="hierarchy-header">
        <div className="hierarchy-level">
          <span className="level-text">Level {level}</span>
        </div>
        <div className="hierarchy-timeframe">
          <span className="timeframe-text">{timeframe}</span>
        </div>
      </div>
      <h3 className="hierarchy-title">{title}</h3>
      <p className="hierarchy-description">{description}</p>
      <div className="hierarchy-example">
        <span className="example-label">Example:</span>
        <span className="example-text">{example}</span>
      </div>
      <div className="hierarchy-question">
        <span className="question-icon">❓</span>
        <span className="question-text">{question}</span>
      </div>
    </div>
  );
}

interface GoalTypeComparisonCardProps {
  outcomeGoal: string;
  processGoal: string;
  insight: string;
}

function GoalTypeComparisonCard({ outcomeGoal, processGoal, insight }: GoalTypeComparisonCardProps) {
  return (
    <div className="goal-type-card">
      <div className="goal-type-row">
        <div className="goal-type-outcome">
          <span className="goal-type-label">🎯 Outcome Goal</span>
          <span className="goal-type-text">{outcomeGoal}</span>
        </div>
        <div className="goal-type-arrow">→</div>
        <div className="goal-type-process">
          <span className="goal-type-label">⚙️ Process Goals</span>
          <span className="goal-type-text">{processGoal}</span>
        </div>
      </div>
      <div className="goal-type-insight">
        <span className="insight-icon">💡</span>
        <span className="insight-text">{insight}</span>
      </div>
    </div>
  );
}

interface GoalTrapCardProps {
  trap: string;
  description: string;
  example: string;
  solution: string;
}

function GoalTrapCard({ trap, description, example, solution }: GoalTrapCardProps) {
  return (
    <div className="goal-trap-card">
      <div className="trap-header">
        <span className="trap-icon">⚠️</span>
        <h3 className="trap-title">{trap}</h3>
      </div>
      <p className="trap-description">{description}</p>
      <div className="trap-example">
        <span className="example-label">Example:</span>
        <span className="example-text">{example}</span>
      </div>
      <div className="trap-solution">
        <span className="solution-label">✓ Solution:</span>
        <span className="solution-text">{solution}</span>
      </div>
    </div>
  );
}

interface GoalProcessStepCardProps {
  step: string;
  title: string;
  actions: string[];
  output: string;
}

function GoalProcessStepCard({ step, title, actions, output }: GoalProcessStepCardProps) {
  return (
    <div className="goal-process-card">
      <div className="process-header">
        <div className="process-step">
          <span className="step-text">{step}</span>
        </div>
        <h3 className="process-title">{title}</h3>
      </div>
      <div className="process-actions">
        {actions.map((action, index) => (
          <div key={index} className="process-action">
            <span className="action-bullet">•</span>
            <span className="action-text">{action}</span>
          </div>
        ))}
      </div>
      <div className="process-output">
        <span className="output-label">📄 Output:</span>
        <span className="output-text">{output}</span>
      </div>
    </div>
  );
}

interface ReviewRitualCardProps {
  type: string;
  duration: string;
  when: string;
  questions: string[];
  actions: string;
}

function ReviewRitualCard({ type, duration, when, questions, actions }: ReviewRitualCardProps) {
  return (
    <div className="review-ritual-card">
      <div className="ritual-header">
        <h3 className="ritual-type">{type}</h3>
        <div className="ritual-meta">
          <span className="ritual-duration">⏱️ {duration}</span>
          <span className="ritual-when">📅 {when}</span>
        </div>
      </div>
      <div className="ritual-questions">
        <h4 className="questions-title">Key Questions:</h4>
        {questions.map((question, index) => (
          <div key={index} className="ritual-question">
            <span className="question-number">{index + 1}.</span>
            <span className="question-text">{question}</span>
          </div>
        ))}
      </div>
      <div className="ritual-actions">
        <span className="actions-label">Actions:</span>
        <span className="actions-text">{actions}</span>
      </div>
    </div>
  );
}

interface LifeAreaCardProps {
  area: string;
  icon: string;
  questions: string[];
  exampleGoals: string[];
}

function LifeAreaCard({ area, icon, questions, exampleGoals }: LifeAreaCardProps) {
  return (
    <div className="life-area-card">
      <div className="life-area-header">
        <span className="life-area-icon">{icon}</span>
        <h3 className="life-area-title">{area}</h3>
      </div>
      <div className="life-area-questions">
        <h4 className="questions-label">Reflection Questions:</h4>
        {questions.map((question, index) => (
          <p key={index} className="life-area-question">• {question}</p>
        ))}
      </div>
      <div className="life-area-examples">
        <h4 className="examples-label">Example Goals:</h4>
        {exampleGoals.map((goal, index) => (
          <p key={index} className="life-area-goal">✓ {goal}</p>
        ))}
      </div>
    </div>
  );
}

function GoalSettingExercise() {
  const [values, setValues] = useState('');
  const [futureVision, setFutureVision] = useState('');
  const [primaryGoal, setPrimaryGoal] = useState('');
  const [processGoals, setProcessGoals] = useState('');
  const [firstAction, setFirstAction] = useState('');

  return (
    <div className="goal-setting-exercise">
      <h3 className="exercise-title">✍️ Your Meaningful Goal Plan</h3>
      <p className="exercise-intro">
        Use this exercise to create one meaningful goal. Take your time—a well-designed goal is worth more than a dozen poorly considered ones.
      </p>

      <div className="exercise-section">
        <label className="exercise-label">1. My Core Values (list 3-5)</label>
        <textarea
          className="exercise-input"
          value={values}
          onChange={(e) => setValues(e.target.value)}
          placeholder="What matters most to me? What principles guide my decisions?"
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">2. My Future Vision (5 years from now)</label>
        <textarea
          className="exercise-input large"
          value={futureVision}
          onChange={(e) => setFutureVision(e.target.value)}
          placeholder="Describe your ideal life in detail. What are you doing? How do you feel? Who are you with?"
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">3. My Primary Goal (SMARTERV Format)</label>
        <textarea
          className="exercise-input large"
          value={primaryGoal}
          onChange={(e) => setPrimaryGoal(e.target.value)}
          placeholder="Write your goal with specific metrics, deadline, and clear success criteria..."
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">4. Process Goals (daily/weekly behaviors)</label>
        <textarea
          className="exercise-input"
          value={processGoals}
          onChange={(e) => setProcessGoals(e.target.value)}
          placeholder="What 2-3 behaviors will I do consistently that make this goal inevitable?"
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">5. My First Action (within 24 hours)</label>
        <textarea
          className="exercise-input"
          value={firstAction}
          onChange={(e) => setFirstAction(e.target.value)}
          placeholder="What's one concrete action I can take TODAY to begin?"
        />
      </div>
    </div>
  );
}

function GoalCommitment() {
  const [commitment, setCommitment] = useState('');

  return (
    <div className="commitment-section">
      <label className="commitment-prompt">
        I commit to setting meaningful, values-aligned goals and reviewing them regularly. My most important goal right now is:
      </label>
      <textarea
        className="commitment-input"
        value={commitment}
        onChange={(e) => setCommitment(e.target.value)}
        placeholder="Write your primary goal and why it matters to you..."
      />
    </div>
  );
}
