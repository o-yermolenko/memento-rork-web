import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './MeditationMindfulness.css';

export function MeditationAndMindfulness() {
  return (
    <div className="meditation-mindfulness-content">
      <Section>
        <h2 className="section-title">Meditation & Mindfulness</h2>
        <p className="paragraph">
          Mindfulness is the practice of being fully present in the current moment, aware of where you are and what you&apos;re doing, without being overly reactive or overwhelmed by what&apos;s happening around you. Meditation is one formal way to cultivate mindfulness—a dedicated practice where you train your attention and awareness.
        </p>
        <p className="paragraph">
          Together, meditation and mindfulness aren&apos;t about stopping your thoughts or achieving a perfectly calm mind. They&apos;re about developing a different relationship with your thoughts, emotions, and experiences—observing them without judgment, creating space between stimulus and response.
        </p>
      </Section>

      <HighlightBox title="🧘 Key Insight">
        <p>
          Mindfulness isn&apos;t about emptying your mind—it&apos;s about changing your relationship with what fills it. You learn to witness your thoughts and feelings without becoming them, creating a gap where conscious choice becomes possible.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The Science Behind Mindfulness</h2>
        <p className="paragraph">
          Decades of neuroscience research demonstrate that regular mindfulness practice physically changes your brain:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">🧠</span>
            <div>
              <strong>Increased gray matter:</strong> 8 weeks of mindfulness meditation increases gray matter density in areas related to learning, memory, emotional regulation, and perspective-taking
            </div>
          </li>
          <li>
            <span className="icon">📉</span>
            <div>
              <strong>Reduced amygdala activation:</strong> The amygdala (fear/stress center) becomes less reactive, leading to decreased anxiety and emotional reactivity
            </div>
          </li>
          <li>
            <span className="icon">🔗</span>
            <div>
              <strong>Strengthened prefrontal cortex:</strong> Enhanced executive function, attention control, and decision-making abilities
            </div>
          </li>
          <li>
            <span className="icon">⚡</span>
            <div>
              <strong>Default mode network regulation:</strong> Reduces mind-wandering and rumination by quieting the brain&apos;s &quot;narrative self&quot; network
            </div>
          </li>
        </ul>
      </Section>

      <Section>
        <h2 className="section-title">Proven Benefits of Regular Practice</h2>
        <p className="paragraph">
          Research shows that consistent meditation and mindfulness practice leads to measurable improvements:
        </p>
      </Section>

      <BenefitCategoryCard
        icon="💚"
        category="Mental Health"
        benefits={[
          '30% reduction in symptoms of anxiety and depression',
          'Decreased rumination and overthinking',
          'Improved emotional regulation and resilience',
          'Reduced symptoms of PTSD and trauma',
          'Lower stress hormone (cortisol) levels',
          'Enhanced overall psychological well-being'
        ]}
      />

      <BenefitCategoryCard
        icon="🧠"
        category="Cognitive Function"
        benefits={[
          'Improved focus and attention span',
          'Enhanced working memory and recall',
          'Better decision-making under pressure',
          'Increased creativity and problem-solving',
          'Reduced cognitive decline with aging',
          'Greater mental clarity and processing speed'
        ]}
      />

      <BenefitCategoryCard
        icon="🫀"
        category="Physical Health"
        benefits={[
          'Lower blood pressure and heart rate',
          'Reduced chronic pain perception',
          'Improved immune system function',
          'Better sleep quality and duration',
          'Reduced inflammation markers',
          'Enhanced energy levels throughout the day'
        ]}
      />

      <BenefitCategoryCard
        icon="🤝"
        category="Relationships & Work"
        benefits={[
          'Increased empathy and compassion',
          'Better communication and active listening',
          'Reduced interpersonal conflict',
          'Enhanced productivity and focus at work',
          'Improved emotional intelligence',
          'Greater life satisfaction and purpose'
        ]}
      />

      <HighlightBox title="📊 Research Finding">
        <p>
          A landmark study found that just 12 minutes of daily meditation for 8 weeks produced measurable changes in brain structure and significant improvements in stress, anxiety, and emotional regulation. Small, consistent practice creates lasting transformation.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Common Meditation Myths</h2>
        <p className="paragraph">
          Let&apos;s clear up the misconceptions that prevent people from starting or continuing a practice:
        </p>
      </Section>

      <MythCard
        myth="You have to clear your mind completely"
        reality="Your mind will wander—that's normal and expected. Meditation is about noticing when your mind wanders and gently bringing it back. Each return is the practice, not a failure."
      />

      <MythCard
        myth="You need to meditate for 30+ minutes to see benefits"
        reality="Research shows benefits from as little as 5-10 minutes daily. Consistency matters more than duration. A short daily practice beats an occasional long one."
      />

      <MythCard
        myth="Meditation is religious or spiritual"
        reality="While meditation has roots in various traditions, mindfulness meditation is secular and evidence-based. You don't need any spiritual beliefs to benefit from the practice."
      />

      <MythCard
        myth="I'm too anxious/restless to meditate"
        reality="Meditation isn't for calm people—it's for everyone, especially those with busy minds. Anxiety and restlessness are exactly what you learn to work with through practice."
      />

      <MythCard
        myth="If I'm having thoughts, I'm doing it wrong"
        reality="Having thoughts during meditation is like having waves in the ocean—it's the nature of the mind. The practice is observing thoughts without getting swept away by them."
      />

      <Section>
        <h2 className="section-title">Types of Meditation Practices</h2>
        <p className="paragraph">
          Different meditation techniques serve different purposes. Explore to find what resonates with you:
        </p>
      </Section>

      <MeditationTypeCard
        type="Focused Attention (Breath Meditation)"
        description="Concentrating on a single point of focus, usually the breath"
        howTo="Sit comfortably. Focus on the physical sensation of breathing—the rise and fall of your chest or belly, air moving through your nostrils. When your mind wanders, gently return to the breath."
        bestFor="Building concentration, reducing anxiety, training attention"
        duration="Start with 5-10 minutes"
      />

      <MeditationTypeCard
        type="Body Scan"
        description="Systematically bringing awareness to different parts of your body"
        howTo="Lie down or sit comfortably. Starting from your toes, slowly move attention up through your body, noticing sensations without judgment. Release tension as you breathe into each area."
        bestFor="Reducing physical tension, improving body awareness, relaxation before sleep"
        duration="10-20 minutes"
      />

      <MeditationTypeCard
        type="Loving-Kindness (Metta)"
        description="Cultivating feelings of compassion and goodwill toward yourself and others"
        howTo="Silently repeat phrases: &quot;May I be happy. May I be healthy. May I be safe. May I live with ease.&quot; Then extend these wishes to loved ones, neutral people, difficult people, and all beings."
        bestFor="Self-compassion, reducing self-criticism, improving relationships, countering anger"
        duration="10-15 minutes"
      />

      <MeditationTypeCard
        type="Open Monitoring (Mindfulness)"
        description="Observing all thoughts, feelings, and sensations without attachment"
        howTo="Sit comfortably with open awareness. Notice whatever arises—thoughts, emotions, sounds, sensations—without following or judging them. Simply observe them come and go like clouds passing."
        bestFor="Developing non-reactivity, understanding thought patterns, emotional regulation"
        duration="10-20 minutes"
      />

      <MeditationTypeCard
        type="Walking Meditation"
        description="Bringing mindful awareness to the act of walking"
        howTo="Walk slowly, paying attention to each step—the lifting, moving, and placing of each foot. Notice your balance, the feeling of your feet on the ground, your body moving through space."
        bestFor="Restless energy, connecting with body, beginners who struggle sitting still"
        duration="10-15 minutes"
      />

      <MeditationTypeCard
        type="Visualization"
        description="Using guided imagery to create calm or work toward goals"
        howTo="Close your eyes and imagine a peaceful place in vivid detail—sights, sounds, smells, temperature. Or visualize yourself achieving a goal, experiencing success in detail."
        bestFor="Stress relief, performance enhancement, creative problem-solving, positive mindset"
        duration="10-15 minutes"
      />

      <Section>
        <h2 className="section-title">Building Your Meditation Practice</h2>
        <p className="paragraph">
          Starting a meditation practice is simple, but consistency is key. Follow these principles to establish a sustainable habit:
        </p>
      </Section>

      <PracticeStepCard
        number="1"
        step="Start Absurdly Small"
        guidance="Begin with just 3-5 minutes daily. It's easier to expand a tiny habit than maintain an ambitious one you can't sustain."
        tip="Set a timer so you're not checking the clock. When the timer ends, you can stop or continue if you want more."
      />

      <PracticeStepCard
        number="2"
        step="Choose a Consistent Time"
        guidance="Link meditation to an existing habit: after brushing your teeth, before your morning coffee, or right before bed. Consistency in timing builds automaticity."
        tip="Morning meditation sets the tone for your day. Evening meditation helps transition into rest. Choose what fits your life."
      />

      <PracticeStepCard
        number="3"
        step="Create a Dedicated Space"
        guidance="Designate a specific spot for meditation—even just a chair or cushion in a corner. This creates environmental cues that trigger the habit."
        tip="Keep your space simple and inviting. A cushion, a blanket, maybe a candle or plant. Make it a place you want to return to."
      />

      <PracticeStepCard
        number="4"
        step="Use Guided Support"
        guidance="Apps like Headspace, Calm, Insight Timer, or 10% Happier provide structured guidance when starting. Teachers walk you through the process."
        tip="Guided meditations remove the guesswork and keep you accountable. Switch to unguided practice once you feel comfortable."
      />

      <PracticeStepCard
        number="5"
        step="Track Your Practice"
        guidance="Mark each day you meditate on a calendar or app. Visual streaks create motivation and accountability."
        tip="Focus on showing up, not on quality. A &quot;bad&quot; meditation where you were distracted still counts as practice."
      />

      <PracticeStepCard
        number="6"
        step="Expect Resistance"
        guidance="Your mind will create reasons to skip: &quot;I don't have time,&quot; &quot;I'm too stressed,&quot; &quot;It's not working.&quot; Recognize resistance as normal, then practice anyway."
        tip="The days you least want to meditate are often the days you need it most. Show up especially on those days."
      />

      <HighlightBox title="⏰ The 1% Rule">
        <p>
          Missing one day is human. Missing two days starts a pattern. Never miss twice. If you skip a day, get back to it the very next day. Consistency over perfection builds the habit.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Working With Common Challenges</h2>
        <p className="paragraph">
          Every meditator faces obstacles. Here&apos;s how to work through the most common ones:
        </p>
      </Section>

      <ChallengeCard
        challenge="My mind won't stop racing"
        why="This is the most common experience—your mind is designed to think. You're not failing; you're discovering how busy your mind actually is."
        solution="Notice the racing thoughts without judgment: &quot;Thinking is happening.&quot; Label them gently: &quot;planning,&quot; &quot;worrying,&quot; then return to your breath. Each return strengthens your attention muscle."
      />

      <ChallengeCard
        challenge="I fall asleep every time"
        why="If you're chronically tired, your body will use meditation as sleep time. This signals you need more actual sleep."
        solution="Meditate sitting upright rather than lying down. Try meditating earlier in the day when you're more alert. If drowsiness persists, prioritize getting adequate sleep first."
      />

      <ChallengeCard
        challenge="I feel more anxious during meditation"
        why="When you slow down, suppressed emotions and anxiety can surface. This is actually progress—what was hidden is now visible."
        solution="Start with shorter sessions (3-5 minutes). Try focusing on body sensations rather than breath. If anxiety is overwhelming, pair meditation with therapy to process what arises."
      />

      <ChallengeCard
        challenge="I don't have time"
        why="This is usually about priorities, not actual time. We find time for what we value. You have time—you may not be prioritizing it."
        solution="Start with 3 minutes. You have 3 minutes. If you genuinely don't, examine your schedule: what's actually more important than your mental health?"
      />

      <ChallengeCard
        challenge="I'm not seeing any benefits"
        why="Benefits are often subtle and cumulative. You might not notice them directly, but others might see changes in your reactivity, mood, or presence."
        solution="Commit to 30 days before evaluating. Keep a brief journal noting your stress, mood, and sleep quality to track changes. Benefits compound over time."
      />

      <ChallengeCard
        challenge="I can't sit still - physical discomfort"
        why="Sitting still brings awareness to discomfort your movement usually masks. Some discomfort teaches you to be with difficulty; some indicates poor posture."
        solution="Adjust your position—use cushions, sit in a chair, or try walking meditation. Gentle stretching before meditating helps. Notice the difference between growth discomfort and injury."
      />

      <Section>
        <h2 className="section-title">Integrating Mindfulness Into Daily Life</h2>
        <p className="paragraph">
          Formal meditation practice is valuable, but mindfulness can be woven into your entire day. These informal practices bring present-moment awareness to routine activities:
        </p>
      </Section>

      <InformalPracticeCard
        practice="Mindful Morning Routine"
        howTo="As you brush your teeth, feel the bristles, taste the toothpaste, notice the sensations. As you shower, feel the water temperature, hear the sound, smell the soap."
        benefit="Starts your day with presence rather than racing toward the future. Sets a calm tone that influences the rest of your day."
      />

      <InformalPracticeCard
        practice="Mindful Eating"
        howTo="Eat one meal without screens or distractions. Notice colors, textures, smells. Chew slowly, tasting each bite. Pause between bites."
        benefit="Improves digestion, prevents overeating, deepens appreciation for food, and creates a natural pause in your day."
      />

      <InformalPracticeCard
        practice="Mindful Transitions"
        howTo="When moving between activities—closing your laptop, getting in your car, opening a door—take three conscious breaths. Notice where you are before rushing to the next thing."
        benefit="Prevents autopilot living. Creates space between tasks instead of carrying stress from one activity into the next."
      />

      <InformalPracticeCard
        practice="S.T.O.P. Practice"
        howTo="S: Stop what you're doing. T: Take a breath. O: Observe your body, thoughts, and emotions. P: Proceed with awareness. Use this anytime you feel stressed."
        benefit="Interrupts stress reactions, creates space for conscious response, grounds you in the present moment during difficulty."
      />

      <InformalPracticeCard
        practice="Mindful Listening"
        howTo="In conversations, truly listen without planning your response. Notice when your mind wanders to your own thoughts. Return attention to the other person's words, tone, and body language."
        benefit="Dramatically improves relationships. People feel truly heard and valued. Reduces misunderstandings and conflict."
      />

      <InformalPracticeCard
        practice="One-Thing-at-a-Time Practice"
        howTo="Choose one activity and do only that—no multitasking. If washing dishes, just wash dishes. If writing an email, just write. Give your full attention."
        benefit="Increases quality of work, reduces errors and stress, makes tasks more satisfying, improves focus and presence."
      />

      <HighlightBox title="💡 Mindfulness Reminder">
        <p>
          Mindfulness isn&apos;t an addition to your life—it&apos;s a way of doing what you&apos;re already doing. Every moment is an opportunity to be present. You don&apos;t need more time; you need more awareness in the time you have.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Meditation Posture & Setup</h2>
        <p className="paragraph">
          Proper posture supports sustained practice without physical discomfort. The goal is alert relaxation—awake but comfortable:
        </p>
      </Section>

      <PostureCard
        position="Seated on Cushion (Traditional)"
        description="Sit cross-legged on a firm cushion, zafu, or folded blankets that elevate your hips above your knees"
        keyPoints={[
          'Spine naturally upright, not rigid or slouched',
          'Shoulders relaxed, hands resting on knees or in lap',
          'Chin slightly tucked, gaze soft or eyes closed',
          'Rock side to side to find your center of balance'
        ]}
        benefits="Traditional position that promotes alertness and stability. Good for flexibility and longer sessions."
      />

      <PostureCard
        position="Chair Sitting"
        description="Sit upright in a firm chair with feet flat on the floor"
        keyPoints={[
          'Sit toward front of chair, not leaning against backrest',
          'Feet hip-width apart, planted firmly on ground',
          'Thighs parallel to floor, knees at 90-degree angle',
          'Hands on thighs or in lap, shoulders relaxed'
        ]}
        benefits="Accessible for everyone, especially those with knee or back issues. No flexibility required."
      />

      <PostureCard
        position="Kneeling (Seiza)"
        description="Kneel with a meditation bench or cushion between your legs supporting your weight"
        keyPoints={[
          'Knees on floor with cushion/bench supporting sitting bones',
          'Shins and tops of feet flat on ground',
          'Spine upright, weight distributed evenly',
          'Reduces pressure on knees and ankles'
        ]}
        benefits="Excellent for those who find cross-legged sitting uncomfortable but want a floor-based position."
      />

      <PostureCard
        position="Lying Down (Body Scan)"
        description="Lie on your back with legs extended and arms at sides"
        keyPoints={[
          'Use a mat or carpet for cushioning',
          'Place small pillow under head and knees if needed',
          'Arms slightly away from body, palms up or down',
          'Use blanket if you tend to get cold'
        ]}
        benefits="Ideal for body scan meditation or when very tired. Risk of falling asleep—use strategically."
      />

      <Section>
        <h2 className="section-title">Guided Practice: Basic Breath Meditation</h2>
        <p className="paragraph">
          This foundational practice trains attention and presence. Start here if you&apos;re new to meditation:
        </p>
      </Section>

      <GuidedMeditationCard
        duration="5-10 minutes"
        steps={[
          {
            title: "Setup (30 seconds)",
            instruction: "Find a comfortable seated position. Set a timer for 5 minutes. Close your eyes or soften your gaze downward."
          },
          {
            title: "Arrival (1 minute)",
            instruction: "Take three deep breaths—in through nose, out through mouth. Let your breathing return to its natural rhythm. Settle into this moment."
          },
          {
            title: "Anchor Attention (3 minutes)",
            instruction: "Bring attention to your breath. Notice where you feel it most—nose, chest, or belly. Don't control it; just observe the natural rhythm. In... and out... In... and out."
          },
          {
            title: "Working With Wandering (ongoing)",
            instruction: "Your mind will wander—this is guaranteed. When you notice you're lost in thought, silently note &quot;thinking&quot; without judgment, then gently return to the breath. Each return is the practice."
          },
          {
            title: "Closing (30 seconds)",
            instruction: "When the timer sounds, take a moment to notice how you feel. Gently open your eyes. Carry this quality of attention into your next activity."
          }
        ]}
      />

      <Section>
        <h2 className="section-title">Creating Your Meditation Routine</h2>
        <p className="paragraph">
          Design a personal practice that fits your life and goals. Use this framework to build consistency:
        </p>
      </Section>

      <RoutineExercise />

      <Section>
        <h2 className="section-title">Deepening Your Practice Over Time</h2>
        <p className="paragraph">
          As you establish consistency, you can expand and deepen your practice:
        </p>
      </Section>

      <DeepeningCard
        milestone="Week 1-4: Building the Habit"
        focus="Show up daily, even for 3-5 minutes. Focus on consistency, not quality. Celebrate every session."
        nextLevel="Once it feels automatic, gradually extend time by 1-2 minutes per week until you reach 10-15 minutes."
      />

      <DeepeningCard
        milestone="Month 2-3: Exploring Techniques"
        focus="Try different meditation types: breath focus, body scan, loving-kindness. Notice what resonates and what challenges you."
        nextLevel="Develop a rotation—breath meditation most days, body scan when stressed, loving-kindness when self-critical."
      />

      <DeepeningCard
        milestone="Month 4-6: Working With Difficulty"
        focus="Notice patterns in your resistance, distraction, and emotional states. Use meditation to study your mind, not just calm it."
        nextLevel="Consider attending a meditation class, joining a sangha (community), or trying a day-long retreat."
      />

      <DeepeningCard
        milestone="6+ Months: Integration"
        focus="Meditation becomes a non-negotiable part of your life. You notice its absence when you skip. Informal mindfulness spreads throughout your day."
        nextLevel="Explore longer sits (20-30 minutes), silent retreats, or studying meditation philosophy and teachings."
      />

      <HighlightBox title="🌱 Long-Term Perspective">
        <p>
          Meditation is a lifelong practice, not a destination. There&apos;s no &quot;mastery&quot; or finish line. Each session is complete in itself. The practice is showing up, again and again, to train your mind in the art of being present.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Resources for Continued Learning</h2>
        <p className="paragraph">
          These tools and resources can support and deepen your practice:
        </p>
      </Section>

      <ResourceCard
        category="Meditation Apps"
        resources={[
          'Headspace: Excellent for beginners, guided courses',
          'Calm: Sleep stories, music, variety of meditation types',
          'Insight Timer: Free, huge library, community features',
          '10% Happier: Practical, no-nonsense approach',
          'Waking Up: Deep philosophical exploration'
        ]}
      />

      <ResourceCard
        category="Books for Beginners"
        resources={[
          'Wherever You Go, There You Are by Jon Kabat-Zinn',
          'The Miracle of Mindfulness by Thich Nhat Hanh',
          '10% Happier by Dan Harris',
          'Radical Acceptance by Tara Brach',
          'The Mind Illuminated by Culadasa John Yates'
        ]}
      />

      <ResourceCard
        category="In-Person Practice"
        resources={[
          'Local meditation centers or Buddhist temples (most welcome beginners)',
          'MBSR (Mindfulness-Based Stress Reduction) courses at hospitals',
          'Yoga studios often offer meditation classes',
          'Silent meditation retreats (start with day-long, then weekend)',
          'Meditation meetup groups in your area'
        ]}
      />

      <Section>
        <h2 className="section-title">Your Practice, Your Path</h2>
        <p className="paragraph">
          Remember: there&apos;s no single &quot;right&quot; way to meditate. Your practice is uniquely yours. What matters is showing up consistently with an open, curious mind. The benefits unfold naturally when you create space for them to emerge.
        </p>
      </Section>

      <HighlightBox title="🙏 Final Truth">
        <p>
          You already have everything you need to meditate—breath, awareness, and a willingness to begin. You don&apos;t need special cushions, perfect silence, or endless time. Start where you are, with what you have, for as long as you can. That&apos;s enough.
        </p>
      </HighlightBox>

      <Section>
        <div className="commitment-section">
          <label className="commitment-prompt">My meditation commitment:</label>
          <textarea
            className="commitment-input"
            placeholder="Write your commitment to starting or deepening your meditation practice. Be specific about when, where, and how long you'll practice..."
          />
        </div>
      </Section>
    </div>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

interface BenefitCategoryCardProps {
  icon: string;
  category: string;
  benefits: string[];
}

function BenefitCategoryCard({ icon, category, benefits }: BenefitCategoryCardProps) {
  return (
    <div className="benefit-card">
      <div className="benefit-header">
        <span className="benefit-icon">{icon}</span>
        <h3 className="benefit-category">{category}</h3>
      </div>
      {benefits.map((benefit, index) => (
        <div key={index} className="benefit-item">
          <span className="benefit-bullet">✓</span>
          <span className="benefit-text">{benefit}</span>
        </div>
      ))}
    </div>
  );
}

interface MythCardProps {
  myth: string;
  reality: string;
}

function MythCard({ myth, reality }: MythCardProps) {
  return (
    <div className="myth-card">
      <div className="myth-header">
        <span className="myth-icon">❌</span>
        <h3 className="myth-title">{myth}</h3>
      </div>
      <div className="myth-reality">
        <span className="myth-reality-icon">✓</span>
        <div className="myth-reality-content">
          <div className="myth-reality-label">Reality:</div>
          <p className="myth-reality-text">{reality}</p>
        </div>
      </div>
    </div>
  );
}

interface MeditationTypeCardProps {
  type: string;
  description: string;
  howTo: string;
  bestFor: string;
  duration: string;
}

function MeditationTypeCard({ type, description, howTo, bestFor, duration }: MeditationTypeCardProps) {
  return (
    <div className="type-card">
      <h3 className="type-title">{type}</h3>
      <p className="type-description">{description}</p>
      <div className="type-section">
        <div className="type-section-label">How to practice:</div>
        <p className="type-section-text">{howTo}</p>
      </div>
      <div className="type-section">
        <div className="type-section-label">Best for:</div>
        <p className="type-section-text">{bestFor}</p>
      </div>
      <div className="type-duration">
        <div className="type-duration-label">Recommended duration:</div>
        <p className="type-duration-text">{duration}</p>
      </div>
    </div>
  );
}

interface PracticeStepCardProps {
  number: string;
  step: string;
  guidance: string;
  tip: string;
}

function PracticeStepCard({ number, step, guidance, tip }: PracticeStepCardProps) {
  return (
    <div className="step-card">
      <div className="step-header">
        <div className="step-number">
          <span className="step-number-text">{number}</span>
        </div>
        <h3 className="step-title">{step}</h3>
      </div>
      <p className="step-guidance">{guidance}</p>
      <div className="step-tip">
        <div className="step-tip-label">💡 Tip:</div>
        <p className="step-tip-text">{tip}</p>
      </div>
    </div>
  );
}

interface ChallengeCardProps {
  challenge: string;
  why: string;
  solution: string;
}

function ChallengeCard({ challenge, why, solution }: ChallengeCardProps) {
  return (
    <div className="challenge-card">
      <h3 className="challenge-title">{challenge}</h3>
      <div className="challenge-section">
        <div className="challenge-section-label">Why this happens:</div>
        <p className="challenge-section-text">{why}</p>
      </div>
      <div className="challenge-solution">
        <div className="challenge-solution-label">Solution:</div>
        <p className="challenge-solution-text">{solution}</p>
      </div>
    </div>
  );
}

interface InformalPracticeCardProps {
  practice: string;
  howTo: string;
  benefit: string;
}

function InformalPracticeCard({ practice, howTo, benefit }: InformalPracticeCardProps) {
  return (
    <div className="informal-card">
      <h3 className="informal-title">{practice}</h3>
      <div className="informal-section">
        <div className="informal-section-label">How:</div>
        <p className="informal-section-text">{howTo}</p>
      </div>
      <div className="informal-benefit">
        <div className="informal-benefit-label">Why it matters:</div>
        <p className="informal-benefit-text">{benefit}</p>
      </div>
    </div>
  );
}

interface PostureCardProps {
  position: string;
  description: string;
  keyPoints: string[];
  benefits: string;
}

function PostureCard({ position, description, keyPoints, benefits }: PostureCardProps) {
  return (
    <div className="posture-card">
      <h3 className="posture-title">{position}</h3>
      <p className="posture-description">{description}</p>
      <div className="posture-points">
        <div className="posture-points-label">Key points:</div>
        {keyPoints.map((point, index) => (
          <div key={index} className="posture-point-item">
            <span className="posture-point-bullet">•</span>
            <span className="posture-point-text">{point}</span>
          </div>
        ))}
      </div>
      <div className="posture-benefits">
        <div className="posture-benefits-label">Benefits:</div>
        <p className="posture-benefits-text">{benefits}</p>
      </div>
    </div>
  );
}

interface GuidedMeditationCardProps {
  duration: string;
  steps: Array<{
    title: string;
    instruction: string;
  }>;
}

function GuidedMeditationCard({ duration, steps }: GuidedMeditationCardProps) {
  return (
    <div className="guided-card">
      <div className="guided-header">
        <h3 className="guided-title">Basic Breath Meditation</h3>
        <div className="guided-duration-badge">
          <span className="guided-duration-text">{duration}</span>
        </div>
      </div>
      {steps.map((step, index) => (
        <div key={index} className="guided-step">
          <div className="guided-step-title">{step.title}</div>
          <p className="guided-step-instruction">{step.instruction}</p>
        </div>
      ))}
    </div>
  );
}

function RoutineExercise() {
  return (
    <div className="routine-card">
      <h3 className="routine-title">Design Your Personal Practice</h3>
      
      <div className="routine-section">
        <label className="routine-label">What time will I meditate?</label>
        <textarea
          className="routine-input"
          placeholder="Example: 7:00 AM right after waking up"
        />
      </div>

      <div className="routine-section">
        <label className="routine-label">Where will I meditate?</label>
        <textarea
          className="routine-input"
          placeholder="Example: In my bedroom corner on a cushion"
        />
      </div>

      <div className="routine-section">
        <label className="routine-label">How long will I practice?</label>
        <textarea
          className="routine-input"
          placeholder="Example: Start with 5 minutes, increase to 10 after 2 weeks"
        />
      </div>

      <div className="routine-section">
        <label className="routine-label">What type(s) of meditation will I try?</label>
        <textarea
          className="routine-input"
          placeholder="Example: Breath meditation on weekdays, body scan on Sundays"
        />
      </div>

      <div className="routine-section">
        <label className="routine-label">How will I remember to practice?</label>
        <textarea
          className="routine-input"
          placeholder="Example: Phone alarm, app reminder, meditation cushion in plain sight"
        />
      </div>
    </div>
  );
}

interface DeepeningCardProps {
  milestone: string;
  focus: string;
  nextLevel: string;
}

function DeepeningCard({ milestone, focus, nextLevel }: DeepeningCardProps) {
  return (
    <div className="deepening-card">
      <h3 className="deepening-milestone">{milestone}</h3>
      <div className="deepening-section">
        <div className="deepening-section-label">Focus:</div>
        <p className="deepening-section-text">{focus}</p>
      </div>
      <div className="deepening-next">
        <div className="deepening-next-label">Next level:</div>
        <p className="deepening-next-text">{nextLevel}</p>
      </div>
    </div>
  );
}

interface ResourceCardProps {
  category: string;
  resources: string[];
}

function ResourceCard({ category, resources }: ResourceCardProps) {
  return (
    <div className="resource-card">
      <h3 className="resource-category">{category}</h3>
      {resources.map((resource, index) => (
        <div key={index} className="resource-item">
          <span className="resource-bullet">•</span>
          <span className="resource-text">{resource}</span>
        </div>
      ))}
    </div>
  );
}
