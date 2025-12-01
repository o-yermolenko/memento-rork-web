import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './Part4Content.css';

export function MentalGroundingTechniques() {
  return (
    <div className="part4-content">
      <Section>
        <h2 className="section-title">Mental Grounding Techniques</h2>
        <p className="paragraph">
          These techniques interrupt rumination and anxious thoughts by giving your mind something specific to focus on. When you're caught in a loop of worry or intrusive thoughts, engaging your logical brain with structured mental tasks can break the cycle.
        </p>
      </Section>

      <HighlightBox title="🧠 How Mental Grounding Works">
        <p>
          Mental grounding techniques work by occupying your conscious attention so fully that there's no room left for anxiety or distressing thoughts. They engage the prefrontal cortex—the logical, reasoning part of your brain—which is incompatible with the emotional, panicked state.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Mental Grounding Techniques</h2>
        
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
        <h2 className="section-title">Advanced Mental Grounding Exercises</h2>
        <p className="paragraph">
          Once you've mastered the basics, try these more challenging techniques:
        </p>
        
        <TechniqueCard
          title="Story Building"
          description="Create a detailed fictional story"
          howTo="Start with a simple premise and build a story, adding details about characters, setting, and plot. Make it as elaborate as possible."
          why="Creative thinking requires full mental engagement and shifts focus from distress to imagination"
        />
        
        <TechniqueCard
          title="Reverse Spelling"
          description="Spell words backwards"
          howTo="Choose longer words and spell them backwards. Start with your name, then try other challenging words."
          why="This unusual mental task demands complete concentration, breaking thought patterns"
        />
        
        <TechniqueCard
          title="Timeline Construction"
          description="Create a mental timeline of your day"
          howTo="Walk through your day hour by hour, recalling every detail: what you wore, ate, did, saw, thought. Be thorough and sequential."
          why="Recalling factual information engages memory and sequential thinking, grounding you in concrete reality"
        />
      </Section>

      <HighlightBox title="💡 Pro Tip">
        <p>
          The more challenging the mental task, the more effective it is at interrupting distressing thoughts. If category naming feels too easy, switch to mental math. If that's still too easy, try counting backwards by 17s or building complex stories.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">When to Use Each Technique</h2>
        <p className="paragraph">
          Different mental grounding techniques work better in different situations:
        </p>
        
        <WhenToUseCard
          technique="Category Naming or Alphabetical Listing"
          bestFor="Quick panic attacks, sudden anxiety spikes"
          reason="Fast-paced and can be done anywhere without drawing attention"
        />
        
        <WhenToUseCard
          technique="Mental Math"
          bestFor="Intense rumination, obsessive thoughts"
          reason="Requires deep concentration that completely interrupts thought loops"
        />
        
        <WhenToUseCard
          technique="Detailed Description"
          bestFor="Dissociation, feeling disconnected"
          reason="Brings attention to your immediate environment and present moment"
        />
        
        <WhenToUseCard
          technique="Recitation"
          bestFor="Familiar situations that trigger anxiety"
          reason="Provides comfort through familiar words and creates predictable focus"
        />
        
        <WhenToUseCard
          technique="Story Building or Timeline"
          bestFor="Prolonged anxiety or when you have more time"
          reason="Can be sustained for longer periods and provides creative engagement"
        />
      </Section>

      <Section>
        <h2 className="section-title">Practice Exercise: Build Your Mental Toolkit</h2>
        <p className="paragraph">
          Identify which mental grounding techniques work best for you by trying each one when you're calm. Rate them and create your go-to list:
        </p>
      </Section>

      <MentalToolkitExercise />

      <HighlightBox title="🎯 Remember">
        <p>
          Mental grounding isn't about making anxious thoughts disappear—it's about giving your mind something else to focus on until the intensity passes. With practice, you'll be able to shift your attention more quickly and easily.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Combining Mental with Physical Grounding</h2>
        <p className="paragraph">
          For maximum effectiveness, combine mental grounding with physical grounding:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">🚶</span>
            <div>
              <strong>Walk and categorize:</strong> Take a walk while listing categories (every car color you see, every tree type, etc.)
            </div>
          </li>
          <li>
            <span className="icon">🖐️</span>
            <div>
              <strong>Touch and describe:</strong> Hold an object while describing it in extreme detail
            </div>
          </li>
          <li>
            <span className="icon">🧮</span>
            <div>
              <strong>Count with movement:</strong> Do mental math while tapping each finger with your thumb
            </div>
          </li>
          <li>
            <span className="icon">👀</span>
            <div>
              <strong>Observe and list:</strong> Look around and alphabetically list things you see (Apple, Book, Clock, Door...)
            </div>
          </li>
        </ul>
      </Section>

      <Section>
        <h2 className="section-title">Common Challenges and Solutions</h2>
        
        <ChallengeCard
          challenge="'My mind keeps wandering back to the anxious thoughts'"
          solution="This is normal! When you notice your mind wandering, gently redirect without judgment. The practice is in the redirection, not in perfect focus. Each time you bring your attention back, you're strengthening the skill."
        />
        
        <ChallengeCard
          challenge="'These techniques feel silly or pointless'"
          solution="It might feel artificial at first, but that's actually the point—you're deliberately shifting attention away from distress. The 'silliness' you feel means your mind is engaging differently, which is exactly what breaks the anxiety pattern."
        />
        
        <ChallengeCard
          challenge="'I can't concentrate enough to do math or complicated tasks'"
          solution="Start simpler when you're highly anxious. Begin with category naming or counting by 1s, then gradually increase difficulty as you calm down. There's no 'right' level—use what works in that moment."
        />
        
        <ChallengeCard
          challenge="'Nothing seems to help when I'm really panicking'"
          solution="In intense panic, your thinking brain is less accessible. Start with physical grounding (temperature shock, movement) first, then transition to mental grounding as you begin to calm."
        />
      </Section>

      <HighlightBox title="🌟 Key Takeaway">
        <p>
          Mental grounding is a skill that improves with practice. The more you use these techniques when you're calm, the more effective they'll be during moments of distress. Your brain is learning a new way to respond to anxiety.
        </p>
      </HighlightBox>
    </div>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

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
        <div className="technique-section-label">How to:</div>
        <div className="technique-section-text">{howTo}</div>
      </div>
      <div className="technique-why-box">
        <div className="technique-why-label">Why it works:</div>
        <div className="technique-why-text">{why}</div>
      </div>
    </div>
  );
}

interface WhenToUseCardProps {
  technique: string;
  bestFor: string;
  reason: string;
}

function WhenToUseCard({ technique, bestFor, reason }: WhenToUseCardProps) {
  return (
    <div className="grounding-type-card">
      <h3 className="grounding-type-title">{technique}</h3>
      <div className="grounding-type-when-box">
        <div className="grounding-type-when-label">Best for:</div>
        <div className="grounding-type-when-text">{bestFor}</div>
      </div>
      <div className="technique-why-box">
        <div className="technique-why-label">Why:</div>
        <div className="technique-why-text">{reason}</div>
      </div>
    </div>
  );
}

function MentalToolkitExercise() {
  return (
    <div className="exercise-card">
      <div className="exercise-section">
        <label className="exercise-label">Try each technique below when calm and note which ones feel most natural to you:</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., Category naming feels easiest and works well for quick anxiety. Mental math is harder but really effective for intense rumination. Detailed description helps when I feel disconnected..."
          style={{ minHeight: '120px' }}
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">My top 3 mental grounding techniques (in order of preference):</label>
        <textarea
          className="exercise-input"
          placeholder="1. ...&#10;2. ...&#10;3. ..."
        />
      </div>

      <div className="exercise-section">
        <label className="exercise-label">Situations where I'll use mental grounding:</label>
        <textarea
          className="exercise-input"
          placeholder="e.g., When I'm ruminating at night, during work stress, in social situations that make me anxious..."
        />
      </div>
    </div>
  );
}

interface ChallengeCardProps {
  challenge: string;
  solution: string;
}

function ChallengeCard({ challenge, solution }: ChallengeCardProps) {
  return (
    <div className="mistake-card">
      <div className="mistake-header">
        <div className="mistake-icon">❓</div>
        <h3 className="mistake-title">{challenge}</h3>
      </div>
      <div className="mistake-correction">
        <div className="mistake-correction-icon">💡</div>
        <div className="mistake-correction-text">{solution}</div>
      </div>
    </div>
  );
}
