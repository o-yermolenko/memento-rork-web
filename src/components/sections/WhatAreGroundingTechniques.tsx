import { useState } from 'react';
import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './WhatAreGroundingTechniques.css';

export function WhatAreGroundingTechniques() {
  return (
    <div className="grounding-techniques-content">
      <Section>
        <h2 className="section-title">What Are Grounding Techniques?</h2>
        <p className="paragraph">
          Grounding techniques are evidence-based practices that help you reconnect with the present moment when you feel overwhelmed, anxious, dissociated, or emotionally flooded. They anchor you back into your body and your immediate environment, interrupting the cycle of anxiety, panic, or emotional dysregulation.
        </p>
        <p className="paragraph">
          Think of grounding as hitting a reset button for your nervous system. When stress activates your fight-flight-freeze response, grounding techniques help signal to your brain that you&apos;re safe right now, allowing your body to return to a state of calm regulation.
        </p>
      </Section>

      <HighlightBox title="⚡ Key Insight">
        <p>
          Grounding isn&apos;t about eliminating difficult emotions or avoiding problems—it&apos;s about regaining enough stability to think clearly, make decisions, and respond skillfully rather than reacting impulsively.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Why Grounding Techniques Work</h2>
        <p className="paragraph">
          The neuroscience behind grounding is powerful and well-researched:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">🧠</span>
            <div>
              <strong>Shifts attention from internal to external:</strong> When anxious or overwhelmed, we get stuck in rumination. Grounding redirects focus to sensory input, interrupting the thought loop
            </div>
          </li>
          <li>
            <span className="icon">🫀</span>
            <div>
              <strong>Activates the parasympathetic nervous system:</strong> Grounding triggers the body&apos;s &quot;rest and digest&quot; response, counteracting the stress response
            </div>
          </li>
          <li>
            <span className="icon">🎯</span>
            <div>
              <strong>Engages the prefrontal cortex:</strong> By requiring conscious attention, grounding reactivates the logical, thinking part of your brain
            </div>
          </li>
          <li>
            <span className="icon">⚓</span>
            <div>
              <strong>Creates present-moment awareness:</strong> Anxiety lives in the future, and trauma lives in the past. Grounding brings you to now—the only moment you have control over
            </div>
          </li>
        </ul>
      </Section>

      <Section>
        <h2 className="section-title">When to Use Grounding Techniques</h2>
        <p className="paragraph">
          Grounding is most helpful when you experience:
        </p>
        
        <GroundingSituationCard
          emoji="😰"
          situation="Panic or Anxiety Attacks"
          description="When your heart races, breathing becomes rapid, or you feel like you're losing control"
          example="During a panic attack at work, feeling like you can't breathe or that something terrible is about to happen"
        />
        
        <GroundingSituationCard
          emoji="😶‍🌫️"
          situation="Dissociation"
          description="When you feel disconnected from your body, surroundings, or reality—like you're watching life from outside yourself"
          example="After a triggering conversation, feeling spacey, numb, or like nothing is real"
        />
        
        <GroundingSituationCard
          emoji="💥"
          situation="Emotional Overwhelm"
          description="When emotions feel too intense to manage or you're flooded with feelings"
          example="Receiving difficult news and feeling like you might break down or can't cope"
        />
        
        <GroundingSituationCard
          emoji="🌀"
          situation="Rumination or Intrusive Thoughts"
          description="When you're caught in repetitive, distressing thought patterns you can't escape"
          example="Obsessing over a past mistake or worrying endlessly about worst-case scenarios"
        />
        
        <GroundingSituationCard
          emoji="⚡"
          situation="Flashbacks or Trauma Responses"
          description="When memories of past trauma surface intensely, making you feel like you're reliving the experience"
          example="Being triggered by a sound, smell, or situation that reminds you of a traumatic event"
        />
        
        <GroundingSituationCard
          emoji="😡"
          situation="Intense Anger or Reactivity"
          description="When you're on the edge of saying or doing something you'll regret"
          example="In a heated argument, feeling rage building and knowing you need to pause before responding"
        />
      </Section>

      <HighlightBox title="💡 Important Note">
        <p>
          Grounding is a tool, not a cure. It helps you manage symptoms in the moment, but underlying issues may need deeper therapeutic work. If you frequently need grounding, consider working with a mental health professional.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The Three Types of Grounding</h2>
        <p className="paragraph">
          Grounding techniques fall into three main categories. Different situations call for different approaches:
        </p>
        
        <GroundingTypeCard
          number="1"
          type="Physical Grounding"
          description="Uses physical sensations and your body to anchor you in the present"
          whenToUse="Best for panic attacks, dissociation, feeling disconnected from your body"
          examples={[
            'Holding ice cubes or splashing cold water on your face',
            'Stomping your feet or pressing them firmly into the ground',
            'Touching different textures (smooth stone, soft fabric, rough bark)'
          ]}
        />
        
        <GroundingTypeCard
          number="2"
          type="Mental Grounding"
          description="Uses cognitive focus and attention to interrupt distressing thoughts"
          whenToUse="Best for rumination, intrusive thoughts, anxiety spirals"
          examples={[
            'Naming categories (animals, cities, foods) as fast as you can',
            'Counting backwards from 100 by 7s',
            'Describing your surroundings in extreme detail'
          ]}
        />
        
        <GroundingTypeCard
          number="3"
          type="Soothing/Emotional Grounding"
          description="Uses comforting thoughts, statements, or images to calm emotional distress"
          whenToUse="Best for emotional overwhelm, shame spirals, self-criticism"
          examples={[
            'Repeating calming statements: "I am safe right now"',
            'Visualizing a peaceful place where you feel completely safe',
            'Thinking of people who love and care about you'
          ]}
        />
      </Section>

      <Section>
        <h2 className="section-title">The 5-4-3-2-1 Technique</h2>
        <p className="paragraph">
          One of the most effective and widely-used grounding techniques engages all five senses to anchor you in the present moment:
        </p>
      </Section>

      <SenseStepCard
        number="5"
        sense="Things You Can See"
        instruction="Look around and name 5 things you can see. Say them out loud or in your mind."
        example="The blue pen on the desk, the tree outside the window, the clock on the wall, my shoe, the light fixture"
      />
      
      <SenseStepCard
        number="4"
        sense="Things You Can Touch/Feel"
        instruction="Notice 4 things you can physically feel. Touch them if possible."
        example="The chair supporting my back, my feet on the floor, the texture of my jeans, the temperature of the air on my skin"
      />
      
      <SenseStepCard
        number="3"
        sense="Things You Can Hear"
        instruction="Identify 3 sounds you can hear right now. Focus on each one."
        example="The hum of the air conditioner, birds chirping outside, the sound of my own breathing"
      />
      
      <SenseStepCard
        number="2"
        sense="Things You Can Smell"
        instruction="Notice 2 things you can smell. If nothing is obvious, imagine comforting scents."
        example="The coffee in my mug, the faint smell of soap on my hands"
      />
      
      <SenseStepCard
        number="1"
        sense="Thing You Can Taste"
        instruction="Notice 1 thing you can taste, or imagine a taste you enjoy."
        example="The lingering taste of toothpaste, or visualizing the taste of your favorite food"
      />

      <HighlightBox title="⭐ Pro Tip">
        <p>
          Take your time with each sense. The slower and more detailed you are, the more effective this technique becomes. This isn&apos;t a race—it&apos;s an intentional shift of attention.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Physical Grounding Techniques</h2>
        <p className="paragraph">
          These techniques help you reconnect with your body when you feel disconnected, numb, or panicked:
        </p>
        
        <TechniqueCard
          title="Temperature Shock"
          description="Use extreme temperatures to instantly shift your nervous system"
          howTo="Hold ice cubes in your hands, splash cold water on your face, or take a cold shower. For some people, warm/hot works better—experiment to find what grounds you most"
          why="Intense temperature changes immediately capture your attention and activate the body's physical response, pulling you out of mental distress"
        />
        
        <TechniqueCard
          title="Feet on the Floor"
          description="Use the stability of the ground to anchor yourself"
          howTo="Sit or stand with feet flat on the ground. Press your feet down firmly. Notice the pressure, the stability, the connection to the earth. Wiggle your toes. Stomp if you need to."
          why="This reconnects you with physical reality and creates a sense of being supported and stable"
        />
        
        <TechniqueCard
          title="Butterfly Hug"
          description="A bilateral stimulation technique that calms the nervous system"
          howTo="Cross your arms over your chest, hands resting on opposite shoulders. Alternately tap your shoulders slowly—left, right, left, right—like butterfly wings flapping"
          why="Bilateral stimulation (alternating left-right movement) has a soothing effect on the nervous system and is used in trauma therapy"
        />
        
        <TechniqueCard
          title="Texture Exploration"
          description="Focus entirely on physical sensations"
          howTo="Find an object with interesting texture—a soft blanket, smooth stone, piece of velvet, or rough bark. Touch it slowly and describe the sensation in detail"
          why="Detailed sensory focus pulls attention away from distressing thoughts and into present-moment physical experience"
        />
        
        <TechniqueCard
          title="Progressive Muscle Relaxation"
          description="Tense and release muscle groups to release physical tension"
          howTo="Starting with your feet, tense each muscle group for 5 seconds, then release. Move up through your body: feet, calves, thighs, stomach, hands, arms, shoulders, face"
          why="Physical tension and emotional distress are connected. Releasing muscle tension signals to your brain that it's safe to relax"
        />
      </Section>

      <Section>
        <h2 className="section-title">Mental Grounding Techniques</h2>
        <p className="paragraph">
          These techniques interrupt rumination and anxious thoughts by giving your mind something specific to focus on:
        </p>
        
        <TechniqueCard
          title="Category Naming"
          description="Rapid-fire listing to occupy your mind"
          howTo="Pick a category (animals, countries, movies, foods, colors, names starting with 'M') and list as many as you can as fast as you can. Push yourself to keep going even when it gets hard"
          why="Forces active thinking and concentration, leaving no room for anxiety or intrusive thoughts"
        />
        
        <TechniqueCard
          title="Detailed Description"
          description="Describe your surroundings in extreme detail"
          howTo="Pick one object in your environment and describe every detail: color, shape, size, texture, material, purpose, history. Be as thorough as possible."
          why="Detailed observation requires focused attention on the external world, pulling you out of internal distress"
        />
        
        <TechniqueCard
          title="Mental Math"
          description="Engage the logical part of your brain"
          howTo="Count backwards from 100 by 7s. Or multiply numbers. Or list all the multiples of 3 up to 100. Make it challenging enough to require real focus"
          why="Math requires the logical, reasoning part of your brain, which is incompatible with the emotional, panicked state"
        />
        
        <TechniqueCard
          title="Alphabetical Listing"
          description="Organize your thoughts in alphabetical order"
          howTo="Pick a theme (girls' names, cities, foods) and think of one for each letter: A - Apple, B - Banana, C - Carrot, and so on"
          why="The structure and challenge of alphabetical thinking occupies your mind fully"
        />
        
        <TechniqueCard
          title="Recitation"
          description="Recall and recite something memorized"
          howTo="Recite a poem, song lyrics, prayer, or speech you know by heart. Focus on remembering every word correctly"
          why="Retrieval of memorized content requires concentration and creates a sense of familiar safety"
        />
      </Section>

      <Section>
        <h2 className="section-title">Soothing/Emotional Grounding</h2>
        <p className="paragraph">
          These techniques offer emotional comfort and reassurance when you&apos;re overwhelmed:
        </p>
        
        <TechniqueCard
          title="Safe Place Visualization"
          description="Create a mental sanctuary"
          howTo="Close your eyes and imagine a place where you feel completely safe and peaceful—real or imagined. Picture every detail: sights, sounds, smells, temperature, how it feels to be there. Stay in this place as long as you need"
          why="Visualization activates the same brain regions as real experience, creating genuine feelings of safety and calm"
        />
        
        <TechniqueCard
          title="Compassionate Self-Talk"
          description="Speak to yourself with kindness"
          howTo="Say calming, reassuring statements to yourself: 'I am safe right now.' 'This feeling will pass.' 'I can handle this.' 'I'm doing the best I can.' Say them like you're talking to a frightened child"
          why="Kind self-talk activates the soothing system in your brain, countering the threat response"
        />
        
        <TechniqueCard
          title="Supportive People Visualization"
          description="Connect with feelings of being cared for"
          howTo="Think of people who love you—friends, family, pets, even fictional characters or spiritual figures. Imagine them surrounding you, telling you you're safe and cared for. Feel their support"
          why="Activating feelings of connection and being loved calms the nervous system and provides emotional regulation"
        />
        
        <TechniqueCard
          title="Positive Memory Recall"
          description="Access feelings of joy and safety from your past"
          howTo="Recall a specific positive memory in detail—a moment you felt happy, safe, loved, or proud. Relive it as vividly as possible: what you saw, felt, heard, thought"
          why="Positive memories create positive emotions in the present, shifting your emotional state"
        />
        
        <TechniqueCard
          title="Gratitude Grounding"
          description="Shift attention to what's good right now"
          howTo="Name 5 things you're grateful for right now in this moment. They can be small: 'I'm grateful I have water to drink.' 'I'm grateful for this comfortable chair.'"
          why="Gratitude activates positive emotional centers in the brain and creates perspective"
        />
      </Section>

      <HighlightBox title="🔑 Key Principle">
        <p>
          Not every technique works for everyone. Try different approaches and notice what helps you most. Build your personal grounding toolkit with 3-5 techniques you know work for you.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Creating Your Grounding Plan</h2>
        <p className="paragraph">
          Grounding works best when you practice before you need it. Create a personalized plan:
        </p>
      </Section>

      <GroundingPlanExercise />

      <Section>
        <h2 className="section-title">Common Mistakes When Grounding</h2>
        
        <MistakeCard
          mistake="Trying to make the emotion go away"
          correction="Grounding isn't about eliminating feelings—it's about regaining enough control to cope with them. The emotion might still be there, but you'll feel less overwhelmed by it."
        />
        
        <MistakeCard
          mistake="Giving up too quickly"
          correction="Grounding isn't instant magic. It often takes 5-10 minutes of focused practice to shift your state. Stick with it even if you don't feel immediate relief."
        />
        
        <MistakeCard
          mistake="Using only one technique"
          correction="Different situations call for different techniques. Build a varied toolkit. If one technique isn't working, try another."
        />
        
        <MistakeCard
          mistake="Only practicing when in crisis"
          correction="Grounding is more effective if you practice it regularly, not just in emergencies. Try one technique daily when you're calm to build the skill."
        />
        
        <MistakeCard
          mistake="Being too gentle with intense states"
          correction="Sometimes you need intense grounding for intense states. Don't be afraid to use temperature shock or vigorous movement when you're really overwhelmed."
        />
      </Section>

      <Section>
        <h2 className="section-title">Grounding Throughout Your Day</h2>
        <p className="paragraph">
          Integrate mini-grounding moments into your routine:
        </p>
        
        <DailyGroundingCard
          time="Morning"
          practice="Before getting out of bed, take 3 slow breaths and notice 3 things you can hear"
          benefit="Starts your day with presence and calm rather than rushing into stress"
        />
        
        <DailyGroundingCard
          time="Transitions"
          practice="Before switching tasks, pause for 30 seconds. Feel your feet on the floor and take 3 breaths"
          benefit="Creates mental reset points, preventing overwhelm from building throughout the day"
        />
        
        <DailyGroundingCard
          time="Meals"
          practice="Before eating, notice the colors, smells, and textures of your food. Eat the first few bites slowly, really tasting"
          benefit="Practices mindful awareness and creates moments of sensory grounding"
        />
        
        <DailyGroundingCard
          time="Waiting"
          practice="When stuck in line, traffic, or waiting, use 5-4-3-2-1 or practice detailed observation"
          benefit="Transforms frustrating moments into grounding practice opportunities"
        />
        
        <DailyGroundingCard
          time="Evening"
          practice="Before bed, do progressive muscle relaxation or visualize your safe place"
          benefit="Signals to your body it's time to rest, improving sleep quality"
        />
      </Section>

      <Section>
        <h2 className="section-title">When Grounding Isn&apos;t Enough</h2>
        <p className="paragraph">
          Grounding is a powerful tool, but it has limits. Seek professional help if:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">•</span>
            <div>
              You need to use grounding techniques multiple times per day just to function
            </div>
          </li>
          <li>
            <span className="icon">•</span>
            <div>
              Panic attacks, dissociation, or flashbacks are interfering with your daily life
            </div>
          </li>
          <li>
            <span className="icon">•</span>
            <div>
              You have a history of trauma and find yourself frequently triggered
            </div>
          </li>
          <li>
            <span className="icon">•</span>
            <div>
              Grounding techniques aren&apos;t providing relief even with consistent practice
            </div>
          </li>
          <li>
            <span className="icon">•</span>
            <div>
              You&apos;re experiencing suicidal thoughts or urges to harm yourself
            </div>
          </li>
        </ul>
        
        <p className="paragraph" style={{ marginTop: '16px' }}>
          Therapies like EMDR, somatic experiencing, and trauma-focused CBT can address root causes of dysregulation. Grounding helps you cope; therapy helps you heal.
        </p>
      </Section>

      <HighlightBox title="🌟 Final Thought">
        <p>
          Grounding is a skill, not a talent. The more you practice, the more effective it becomes. You&apos;re training your nervous system to regulate itself, building a foundation of resilience that serves you for life.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Your Grounding Commitment</h2>
        <p className="paragraph">
          Make a commitment to yourself about practicing grounding:
        </p>
        <GroundingCommitment />
      </Section>
    </div>
  );
}

// Component Definitions

interface GroundingSituationCardProps {
  emoji: string;
  situation: string;
  description: string;
  example: string;
}

function GroundingSituationCard({ emoji, situation, description, example }: GroundingSituationCardProps) {
  return (
    <div className="situation-card">
      <div className="situation-header">
        <span className="situation-emoji">{emoji}</span>
        <h3 className="situation-title">{situation}</h3>
      </div>
      <p className="situation-description">{description}</p>
      <div className="situation-example-box">
        <span className="situation-example-label">Example:</span>
        <span className="situation-example-text">{example}</span>
      </div>
    </div>
  );
}

interface GroundingTypeCardProps {
  number: string;
  type: string;
  description: string;
  whenToUse: string;
  examples: string[];
}

function GroundingTypeCard({ number, type, description, whenToUse, examples }: GroundingTypeCardProps) {
  return (
    <div className="type-card">
      <div className="type-header">
        <div className="type-number">
          <span className="type-number-text">{number}</span>
        </div>
        <div className="type-content">
          <h3 className="type-title">{type}</h3>
          <p className="type-description">{description}</p>
        </div>
      </div>
      <div className="type-when-box">
        <span className="type-when-label">When to use:</span>
        <span className="type-when-text">{whenToUse}</span>
      </div>
      <div className="type-examples-box">
        <span className="type-examples-label">Examples:</span>
        {examples.map((example, index) => (
          <div key={index} className="type-example-item">
            <span className="type-example-bullet">•</span>
            <span className="type-example-text">{example}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface SenseStepCardProps {
  number: string;
  sense: string;
  instruction: string;
  example: string;
}

function SenseStepCard({ number, sense, instruction, example }: SenseStepCardProps) {
  return (
    <div className="sense-card">
      <div className="sense-header">
        <div className="sense-number">
          <span className="sense-number-text">{number}</span>
        </div>
        <h3 className="sense-title">{sense}</h3>
      </div>
      <p className="sense-instruction">{instruction}</p>
      <div className="sense-example-box">
        <span className="sense-example-label">Example:</span>
        <span className="sense-example-text">{example}</span>
      </div>
    </div>
  );
}

interface TechniqueCardProps {
  title: string;
  description: string;
  howTo: string;
  why: string;
}

function TechniqueCard({ title, description, howTo, why }: TechniqueCardProps) {
  return (
    <div className="technique-card">
      <h3 className="technique-title">{title}</h3>
      <p className="technique-description">{description}</p>
      <div className="technique-section">
        <span className="technique-section-label">How to:</span>
        <span className="technique-section-text">{howTo}</span>
      </div>
      <div className="technique-why-box">
        <span className="technique-why-label">Why it works:</span>
        <span className="technique-why-text">{why}</span>
      </div>
    </div>
  );
}

interface MistakeCardProps {
  mistake: string;
  correction: string;
}

function MistakeCard({ mistake, correction }: MistakeCardProps) {
  return (
    <div className="mistake-card">
      <div className="mistake-header">
        <span className="mistake-icon">❌</span>
        <h3 className="mistake-title">{mistake}</h3>
      </div>
      <div className="mistake-correction">
        <span className="mistake-correction-icon">✅</span>
        <span className="mistake-correction-text">{correction}</span>
      </div>
    </div>
  );
}

interface DailyGroundingCardProps {
  time: string;
  practice: string;
  benefit: string;
}

function DailyGroundingCard({ time, practice, benefit }: DailyGroundingCardProps) {
  return (
    <div className="daily-grounding-card">
      <h3 className="daily-time">{time}</h3>
      <div className="daily-practice-box">
        <span className="daily-practice-label">Practice:</span>
        <span className="daily-practice-text">{practice}</span>
      </div>
      <div className="daily-benefit-box">
        <span className="daily-benefit-label">Why:</span>
        <span className="daily-benefit-text">{benefit}</span>
      </div>
    </div>
  );
}

function GroundingPlanExercise() {
  const [triggers, setTriggers] = useState('');
  const [physical, setPhysical] = useState('');
  const [mental, setMental] = useState('');
  const [soothing, setSoothing] = useState('');

  return (
    <div className="grounding-exercise-card">
      <h3 className="exercise-title">✍️ My Grounding Plan</h3>
      
      <div className="exercise-section">
        <label className="exercise-label">What situations trigger overwhelm for me?</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., Social situations, work stress, conflict, being alone..."
          value={triggers}
          onChange={(e) => setTriggers(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">My go-to physical grounding technique:</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., Hold ice cubes, stomp my feet, butterfly hug..."
          value={physical}
          onChange={(e) => setPhysical(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">My go-to mental grounding technique:</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., 5-4-3-2-1, category naming, counting backwards..."
          value={mental}
          onChange={(e) => setMental(e.target.value)}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">My go-to soothing technique:</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., Safe place visualization, compassionate self-talk..."
          value={soothing}
          onChange={(e) => setSoothing(e.target.value)}
        />
      </div>
    </div>
  );
}

function GroundingCommitment() {
  const [commitment, setCommitment] = useState('');

  return (
    <div className="commitment-section">
      <label className="commitment-prompt">
        I commit to practicing grounding by:
      </label>
      <textarea
        className="commitment-input"
        value={commitment}
        onChange={(e) => setCommitment(e.target.value)}
        placeholder="e.g., Practicing 5-4-3-2-1 every morning, using feet-on-floor grounding during stressful moments, trying one new technique this week..."
      />
    </div>
  );
}
