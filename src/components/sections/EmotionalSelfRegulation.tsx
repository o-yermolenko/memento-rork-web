import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './EmotionalRegulation.css';

export function EmotionalSelfRegulation() {
  return (
    <div className="emotional-regulation-content">
      <Section>
        <h2 className="section-title">Emotional Self-Regulation</h2>
        <p className="paragraph">
          Emotional self-regulation is your ability to manage and respond to emotional experiences in healthy, adaptive ways. It&apos;s not about suppressing emotions or pretending difficult feelings don&apos;t exist—it&apos;s about experiencing emotions fully while maintaining enough control to respond thoughtfully rather than react impulsively.
        </p>
        <p className="paragraph">
          Think of emotional regulation as the steering wheel of your emotional life. You can&apos;t control which emotions arise—they&apos;re automatic responses to your experiences. But you can control how you respond to them, how long they persist, and whether they drive your behavior or inform it.
        </p>
      </Section>

      <HighlightBox title="🧭 Key Insight">
        <p>
          Emotional regulation isn&apos;t about control—it&apos;s about capacity. It&apos;s the difference between being swept away by your emotions and riding them like waves. You acknowledge, experience, and process emotions without letting them hijack your decision-making.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Why Emotional Regulation Matters</h2>
        <p className="paragraph">
          Your ability to regulate emotions affects every area of your life:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">🧠</span>
            <div>
              <strong>Mental health:</strong> Poor regulation is linked to anxiety, depression, and burnout. Strong regulation builds resilience and psychological flexibility
            </div>
          </li>
          <li>
            <span className="icon">💼</span>
            <div>
              <strong>Professional success:</strong> Regulated individuals make better decisions under pressure, communicate effectively during conflict, and recover faster from setbacks
            </div>
          </li>
          <li>
            <span className="icon">❤️</span>
            <div>
              <strong>Relationships:</strong> Regulation allows you to respond to others with empathy rather than reactivity, reducing conflict and building trust
            </div>
          </li>
          <li>
            <span className="icon">⚖️</span>
            <div>
              <strong>Physical health:</strong> Chronic emotional dysregulation activates stress responses that harm your immune system, cardiovascular health, and sleep quality
            </div>
          </li>
        </ul>
      </Section>

      <Section>
        <h2 className="section-title">The Window of Tolerance</h2>
        <p className="paragraph">
          Imagine your nervous system has an optimal zone where you can process emotions effectively. This is called your &quot;window of tolerance.&quot; Within this window, you feel present, connected, and capable of handling challenges.
        </p>
        <p className="paragraph">
          When you move outside this window, emotional regulation becomes nearly impossible:
        </p>
      </Section>

      <WindowZoneCard
        zone="Hyperarousal"
        position="Above Your Window"
        description="Your nervous system is activated beyond your capacity to manage"
        symptoms={[
          'Racing thoughts and inability to focus',
          'Feeling panicked, overwhelmed, or out of control',
          'Anger, irritability, or emotional reactivity',
          'Physical tension, rapid heartbeat, shallow breathing'
        ]}
        whatHappens="You're in fight-or-flight. Logic and perspective disappear. You react impulsively to defend yourself."
      />

      <WindowZoneCard
        zone="Window of Tolerance"
        position="Inside Your Window"
        description="Your optimal zone where you can think clearly and feel deeply"
        symptoms={[
          'Present and aware of your surroundings',
          'Able to think rationally while feeling emotions',
          'Flexible and able to adapt to challenges',
          'Connected to yourself and others'
        ]}
        whatHappens="You can experience emotions without being consumed by them. You respond thoughtfully instead of reacting."
      />

      <WindowZoneCard
        zone="Hypoarousal"
        position="Below Your Window"
        description="Your nervous system shuts down to protect you from overwhelm"
        symptoms={[
          'Feeling numb, empty, or disconnected',
          'Difficulty thinking or making decisions',
          'Fatigue, heaviness, or lack of motivation',
          "Dissociation or feeling like you're watching life from outside"
        ]}
        whatHappens="You're in freeze/shutdown mode. Your body and mind protect you by going offline. Nothing feels real."
      />

      <HighlightBox title="🎯 Regulation Goal">
        <p>
          The goal isn&apos;t to never leave your window of tolerance—that&apos;s impossible. Life will push you outside it. The goal is to recognize when you&apos;ve left it and use strategies to bring yourself back to your window as quickly as possible.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The Neuroscience of Dysregulation</h2>
        <p className="paragraph">
          Understanding what happens in your brain during dysregulation helps you respond with self-compassion rather than self-criticism:
        </p>
        
        <NeuroscienceCard
          concept="Amygdala Hijack"
          explanation="When you perceive threat, your amygdala (emotional center) can override your prefrontal cortex (rational center). This &quot;hijack&quot; happens in milliseconds—before you're consciously aware of it."
          whatItMeans="When you're dysregulated, you literally can't access logic and perspective. Your brain is in survival mode. You're not weak—you're wired for survival."
        />
        
        <NeuroscienceCard
          concept="Nervous System States"
          explanation="Your autonomic nervous system has three states: ventral vagal (calm and connected), sympathetic (fight-or-flight), and dorsal vagal (freeze/shutdown). You move between these automatically based on perceived safety."
          whatItMeans="Dysregulation isn't a choice or a character flaw—it's your nervous system responding to cues of danger. Regulation happens when your nervous system feels safe again."
        />
        
        <NeuroscienceCard
          concept="The 90-Second Rule"
          explanation="Neurobiologist Jill Bolte Taylor discovered that emotions last about 90 seconds in the body—unless you feed them with continued thoughts. After 90 seconds, the chemical response dissipates."
          whatItMeans="If you can observe an emotion without judgment or narrative for 90 seconds, its intensity will naturally decrease. It's the stories you tell about the emotion that keep it alive."
        />
      </Section>

      <Section>
        <h2 className="section-title">Signs You&apos;re Dysregulated</h2>
        <p className="paragraph">
          Learning to recognize dysregulation early allows you to intervene before emotions spiral out of control:
        </p>
      </Section>

      <DysregulationSignCard
        category="Physical Signs"
        icon="🫀"
        signs={[
          'Rapid heartbeat or chest tightness',
          'Shallow, rapid breathing or holding your breath',
          'Muscle tension, clenched jaw, or tight fists',
          'Stomach upset, nausea, or digestive issues',
          'Feeling hot, flushed, or breaking into a sweat',
          'Trembling, shaking, or feeling restless'
        ]}
      />

      <DysregulationSignCard
        category="Cognitive Signs"
        icon="🧠"
        signs={[
          'Racing thoughts or complete mental fog',
          'Black-and-white thinking or catastrophizing',
          'Inability to focus or make decisions',
          'Ruminating on worst-case scenarios',
          'Memory problems or feeling confused',
          "Obsessive thoughts you can't let go of"
        ]}
      />

      <DysregulationSignCard
        category="Emotional Signs"
        icon="😰"
        signs={[
          'Feeling overwhelmed or on the edge of tears',
          'Sudden anger, irritability, or rage',
          'Intense shame, guilt, or self-criticism',
          'Feeling numb, empty, or emotionally flat',
          'Panic, dread, or impending doom',
          "Feeling like you're losing control"
        ]}
      />

      <DysregulationSignCard
        category="Behavioral Signs"
        icon="⚡"
        signs={[
          'Snapping at people or withdrawing completely',
          'Reaching for unhealthy coping mechanisms',
          'Unable to sit still or completely immobilized',
          'Making impulsive decisions you later regret',
          'Avoiding responsibilities or conversations',
          'Self-destructive urges or behaviors'
        ]}
      />

      <Section>
        <h2 className="section-title">The RAIN Method for Processing Emotions</h2>
        <p className="paragraph">
          RAIN is a powerful mindfulness-based technique for moving through difficult emotions without suppression or avoidance. It creates space between you and the emotion, allowing you to respond wisely.
        </p>
      </Section>

      <RAINStepCard
        letter="R"
        step="Recognize"
        description="Acknowledge what you're feeling without judgment"
        howTo="Pause and name the emotion: &quot;I'm feeling anxious&quot; or &quot;This is anger.&quot; Simply recognizing breaks the autopilot reaction."
        example="You feel your chest tightening during a meeting. Instead of pushing through, you mentally note: &quot;I'm feeling anxious right now.&quot;"
      />

      <RAINStepCard
        letter="A"
        step="Allow"
        description="Let the emotion be present without trying to fix or change it"
        howTo="Say to yourself: &quot;This feeling is allowed to be here. I don't have to like it, but I can let it exist.&quot; Breathe and make space for it."
        example="Rather than thinking &quot;I shouldn't feel this way,&quot; you think: &quot;This anxiety is here. I'm letting it be without fighting it.&quot;"
      />

      <RAINStepCard
        letter="I"
        step="Investigate"
        description="Get curious about the emotion with kindness"
        howTo="Ask: &quot;Where do I feel this in my body? What triggered this? What does this emotion need?&quot; Explore without judgment, like a caring observer."
        example="You notice the anxiety sits in your throat and chest. You realize it started when your boss gave vague feedback. Your anxiety is trying to protect you from perceived rejection."
      />

      <RAINStepCard
        letter="N"
        step="Nurture"
        description="Offer yourself compassion and care"
        howTo="Place a hand on your heart. Speak to yourself as you would a close friend: &quot;This is hard. I'm here for you. You're doing your best.&quot;"
        example="You tell yourself: &quot;It makes sense that I'm anxious about feedback—I care about doing well. I'm allowed to feel this. I'm safe right now.&quot;"
      />

      <HighlightBox title="💡 RAIN in Practice">
        <p>
          RAIN takes 2-5 minutes and can be done anywhere. The more you practice with small emotions, the easier it becomes to use with overwhelming ones. It&apos;s like training a muscle—start small, build capacity.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Immediate Regulation Strategies</h2>
        <p className="paragraph">
          When you notice dysregulation, these evidence-based techniques can bring you back into your window of tolerance quickly:
        </p>
      </Section>

      <RegulationStrategyCard
        strategy="Physiological Sigh"
        timeframe="30 seconds"
        howTo="Take two sharp inhales through your nose (double inhale), then one long, slow exhale through your mouth. Repeat 2-3 times."
        why="This breathing pattern is the fastest way to calm your nervous system. It eliminates CO2 buildup and signals safety to your brain."
        bestFor="Acute stress, panic, or when you need to calm down fast"
      />

      <RegulationStrategyCard
        strategy="Cold Water Face Immersion"
        timeframe="1-2 minutes"
        howTo="Fill a bowl with ice water. Submerge your face for 15-30 seconds (or hold an ice pack to your face). This triggers the mammalian dive reflex."
        why="Cold water on your face instantly activates your parasympathetic nervous system, slowing your heart rate and interrupting panic."
        bestFor="Panic attacks, rage, or when you feel completely out of control"
      />

      <RegulationStrategyCard
        strategy="Body Scan for Release"
        timeframe="3-5 minutes"
        howTo="Starting at your head, slowly scan down your body. Notice where you hold tension. Breathe into those areas and consciously release on the exhale."
        why="Emotions are stored in your body. Deliberately releasing physical tension helps discharge the emotional charge."
        bestFor="When you feel tense, heavy, or emotionally stuck"
      />

      <RegulationStrategyCard
        strategy="Bilateral Stimulation"
        timeframe="2-3 minutes"
        howTo="Alternate tapping your knees, shoulders, or hugging yourself and alternating squeezing your arms. Or walk while focusing on the left-right rhythm."
        why="This engages both brain hemispheres and is used in trauma therapy. It helps integrate emotional experiences and reduce intensity."
        bestFor="Flashbacks, trauma responses, or when emotions feel fragmented"
      />

      <RegulationStrategyCard
        strategy="The 5-4-3-2-1 Technique"
        timeframe="3-5 minutes"
        howTo="Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste. Go slowly and describe each in detail."
        why="This grounds you in the present moment by engaging your senses, pulling you out of rumination or panic."
        bestFor="Anxiety, dissociation, or when you feel disconnected from reality"
      />

      <RegulationStrategyCard
        strategy="Havening Touch"
        timeframe="2-3 minutes"
        howTo="Gently stroke your arms from shoulders to elbows, or stroke your face from forehead to chin. Use slow, soothing touch while breathing deeply."
        why="Self-touch releases oxytocin and activates your parasympathetic system. It mimics the soothing you received as a child."
        bestFor="Shame, loneliness, or when you need self-comfort"
      />

      <Section>
        <h2 className="section-title">The Co-Regulation Connection</h2>
        <p className="paragraph">
          Humans are social creatures—our nervous systems regulate through connection with others. This is called co-regulation. Sometimes the fastest way to regulate yourself is through safe connection with another person.
        </p>
      </Section>

      <CoRegulationCard
        method="Reach Out to a Safe Person"
        description="Call, text, or spend time with someone who makes you feel calm and understood"
        why="Their regulated nervous system helps regulate yours through presence, tone of voice, and empathetic listening"
        whatToSay="&quot;I'm feeling overwhelmed right now. Can I talk to you for a few minutes?&quot; or &quot;I don't need advice—I just need someone to be with me.&quot;"
      />

      <CoRegulationCard
        method="Pet Interaction"
        description="Spend time with a pet—petting, cuddling, or simply sitting with them"
        why="Animals provide non-judgmental presence. Their calm breathing and warmth activate your parasympathetic system"
        whatToSay="No words needed. Physical connection and eye contact with your pet naturally regulates your nervous system."
      />

      <CoRegulationCard
        method="Mirror the Calm"
        description="Spend time near someone who is calm, even if you don't talk about what you're feeling"
        why="Nervous systems communicate subconsciously. Being near calm energy helps your system match that state"
        whatToSay="&quot;Can I just sit with you for a bit? I don't need to talk—I just want to be near you.&quot;"
      />

      <HighlightBox title="⚠️ Important Note">
        <p>
          Co-regulation only works with people who feel genuinely safe. If someone triggers stress or judgment, they&apos;ll dysregulate you further. Choose your regulation partners carefully.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Long-Term Regulation Practices</h2>
        <p className="paragraph">
          While immediate strategies help in crisis, building long-term regulatory capacity prevents frequent dysregulation:
        </p>
      </Section>

      <LongTermPracticeCard
        practice="Daily Mindfulness Meditation"
        frequency="10-20 minutes daily"
        howItHelps="Strengthens your prefrontal cortex and increases awareness of your emotional states before they escalate"
        startSmall="Begin with 3 minutes of focusing on your breath. Notice when your mind wanders and gently return to the breath."
      />

      <LongTermPracticeCard
        practice="Emotional Awareness Journaling"
        frequency="5-10 minutes daily"
        howItHelps="Helps you identify patterns in your emotional triggers and develop vocabulary for your internal experiences"
        startSmall="Each evening, write: &quot;Today I felt [emotion] when [trigger]. My body responded with [physical sensation]. I needed [what would help].&quot;"
      />

      <LongTermPracticeCard
        practice="Regular Physical Movement"
        frequency="20-30 minutes, 3-5x/week"
        howItHelps="Releases stored stress, regulates mood through endorphins, and teaches your body that it can handle intensity"
        startSmall="Take a 10-minute walk when you notice stress building. Focus on the rhythm of your steps and breathing."
      />

      <LongTermPracticeCard
        practice="Sleep Hygiene"
        frequency="7-9 hours nightly"
        howItHelps="Sleep deprivation destroys emotional regulation. Adequate sleep restores your capacity to handle stress"
        startSmall="Set a consistent bedtime. Create a 30-minute wind-down routine without screens."
      />

      <LongTermPracticeCard
        practice="Nervous System Resets"
        frequency="Weekly or after stressful periods"
        howItHelps="Prevents chronic dysregulation by giving your nervous system regular opportunities to discharge stress"
        startSmall="Schedule one intentional rest day per week—no productivity, just activities that genuinely restore you."
      />

      <Section>
        <h2 className="section-title">What Doesn&apos;t Work: Regulation Myths</h2>
        <p className="paragraph">
          Understanding ineffective strategies prevents wasting energy on approaches that worsen dysregulation:
        </p>
      </Section>

      <RegulationMythCard
        myth="&quot;Just calm down&quot; or &quot;Get over it&quot;"
        whyItFails="These phrases activate shame and judgment, which dysregulate you further. You can't think your way out of a nervous system state."
        truthInstead="Regulation happens through body-based interventions, not willpower or logic. Your body needs to feel safe before your mind can calm."
      />

      <RegulationMythCard
        myth="Suppressing or avoiding emotions"
        whyItFails="Suppressed emotions don't disappear—they build pressure underground and explode later, often bigger and harder to manage."
        truthInstead="Emotions need to move through you. Acknowledgment and expression (in healthy ways) allows them to complete their cycle."
      />

      <RegulationMythCard
        myth="Using substances to numb feelings"
        whyItFails="Alcohol, drugs, or excessive food may provide temporary relief but prevent actual processing. You're borrowing calm from tomorrow's distress."
        truthInstead="True regulation comes from facing emotions with support and tools. Numbing creates dependency and worsens dysregulation over time."
      />

      <RegulationMythCard
        myth="&quot;I should be able to handle this alone&quot;"
        whyItFails="Humans evolved to co-regulate. Believing you must regulate alone contradicts your nervous system's design and increases shame."
        truthInstead="Seeking support is a regulation strategy, not a weakness. Connection is how mammals stay regulated. Use your social resources."
      />

      <RegulationMythCard
        myth="Venting endlessly without resolution"
        whyItFails="Repeatedly retelling your story without processing keeps you in the emotional loop. You rehearse distress without moving through it."
        truthInstead="Brief acknowledgment helps; endless rumination harms. Process emotions with a goal of insight and release, not just repetition."
      />

      <Section>
        <h2 className="section-title">Building Your Regulation Toolkit</h2>
        <p className="paragraph">
          Everyone&apos;s nervous system is unique. What regulates one person might dysregulate another. Build your personalized toolkit by testing strategies and noticing what genuinely helps.
        </p>
      </Section>

      <ToolkitExercise />

      <Section>
        <h2 className="section-title">Regulation in Relationships</h2>
        <p className="paragraph">
          How you regulate affects everyone around you. When you&apos;re dysregulated, you can dysregulate others—especially those you&apos;re closest to. Learning to regulate yourself is one of the greatest gifts you can give your relationships.
        </p>
      </Section>

      <RelationshipRegulationCard
        situation="During Conflict"
        dysregulatedResponse="Yelling, saying hurtful things, storming out, shutting down completely"
        regulatedResponse="&quot;I'm feeling overwhelmed right now. I need 10 minutes to calm down so I can hear you properly. Can we pause and come back to this?&quot;"
        impact="Taking a regulation break prevents damage and allows productive conversation. Partners feel respected rather than attacked."
      />

      <RelationshipRegulationCard
        situation="When Triggered"
        dysregulatedResponse="Blaming your partner for &quot;making&quot; you feel a certain way, lashing out, or giving the silent treatment"
        regulatedResponse="&quot;When you said that, I felt hurt. I'm noticing I'm getting triggered. Can we talk about this when I'm calmer?&quot;"
        impact="You take ownership of your emotions while communicating your needs. This builds trust and safety."
      />

      <RelationshipRegulationCard
        situation="Parenting While Dysregulated"
        dysregulatedResponse="Yelling at kids, harsh punishments driven by frustration, withdrawing emotionally"
        regulatedResponse="&quot;Mommy/Daddy is feeling really frustrated right now. I'm going to take some deep breaths so I can help you better.&quot;"
        impact="You model emotional regulation for your children and prevent reactive parenting that creates shame and insecurity."
      />

      <HighlightBox title="🔄 Regulation Ripple Effect">
        <p>
          When you regulate yourself, you create safety for others to regulate too. Your calm nervous system invites theirs to match. This is especially powerful with children, who learn regulation by experiencing it with you.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">When Regulation Feels Impossible</h2>
        <p className="paragraph">
          Sometimes, despite your best efforts, regulation feels out of reach. This doesn&apos;t mean you&apos;re failing—it means you need additional support:
        </p>
      </Section>

      <WhenToSeekHelpCard
        sign="Chronic Dysregulation"
        description="You're dysregulated more often than regulated. Small triggers lead to intense reactions that last hours or days."
        action="Consider therapy, especially trauma-focused approaches like EMDR, somatic experiencing, or DBT (Dialectical Behavior Therapy)."
      />

      <WhenToSeekHelpCard
        sign="Self-Harm or Dangerous Behaviors"
        description="When dysregulated, you engage in behaviors that could harm you—cutting, substance abuse, reckless driving, etc."
        action="Seek immediate professional help. These behaviors signal your nervous system needs clinical intervention to build safety."
      />

      <WhenToSeekHelpCard
        sign="Trauma Responses"
        description="Your dysregulation includes flashbacks, nightmares, severe dissociation, or you can't remember chunks of your life."
        action="Work with a trauma-informed therapist. Your nervous system may be stuck in survival mode and needs specialized support."
      />

      <WhenToSeekHelpCard
        sign="Impacting Functioning"
        description="Dysregulation prevents you from working, maintaining relationships, caring for yourself, or fulfilling responsibilities."
        action="This level of interference requires professional assessment. You may need therapy, medication, or both."
      />

      <Section>
        <h2 className="section-title">Your Regulation Practice</h2>
        <p className="paragraph">
          Emotional regulation is a skill that develops through consistent practice. Start with one strategy and build from there. Remember: progress isn&apos;t linear, and every moment you choose regulation over reaction is a victory.
        </p>
      </Section>

      <HighlightBox title="🌱 Final Truth">
        <p>
          You weren&apos;t born knowing how to regulate—no one was. If your childhood didn&apos;t teach you regulation, you&apos;re learning it now as an adult. That&apos;s not a failure. That&apos;s courage. Every time you use a regulation tool, you&apos;re reparenting yourself with the nervous system support you deserved all along.
        </p>
      </HighlightBox>

      <Section>
        <div className="commitment-section">
          <label className="commitment-prompt">My commitment to emotional regulation:</label>
          <textarea
            className="commitment-input"
            placeholder="Write your commitment to practicing emotional regulation. What strategy will you try first? When will you practice it?"
          />
        </div>
      </Section>
    </div>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

interface WindowZoneCardProps {
  zone: string;
  position: string;
  description: string;
  symptoms: string[];
  whatHappens: string;
}

function WindowZoneCard({ zone, position, description, symptoms, whatHappens }: WindowZoneCardProps) {
  return (
    <div className="window-card">
      <div className="window-header">
        <h3 className="window-zone">{zone}</h3>
        <div className="window-position-badge">
          <span className="window-position-text">{position}</span>
        </div>
      </div>
      
      <p className="window-description">{description}</p>
      <div className="window-symptoms-box">
        <div className="window-symptoms-label">Signs you&apos;re in this zone:</div>
        {symptoms.map((symptom, index) => (
          <div key={index} className="window-symptom-item">
            <span className="window-symptom-bullet">•</span>
            <span className="window-symptom-text">{symptom}</span>
          </div>
        ))}
      </div>
      <div className="window-what-happens">
        <div className="window-what-happens-label">What&apos;s happening:</div>
        <p className="window-what-happens-text">{whatHappens}</p>
      </div>
    </div>
  );
}

interface NeuroscienceCardProps {
  concept: string;
  explanation: string;
  whatItMeans: string;
}

function NeuroscienceCard({ concept, explanation, whatItMeans }: NeuroscienceCardProps) {
  return (
    <div className="neuroscience-card">
      <h3 className="neuroscience-concept">{concept}</h3>
      <p className="neuroscience-explanation">{explanation}</p>
      <div className="neuroscience-meaning">
        <div className="neuroscience-meaning-label">What this means for you:</div>
        <p className="neuroscience-meaning-text">{whatItMeans}</p>
      </div>
    </div>
  );
}

interface DysregulationSignCardProps {
  category: string;
  icon: string;
  signs: string[];
}

function DysregulationSignCard({ category, icon, signs }: DysregulationSignCardProps) {
  return (
    <div className="sign-card">
      <div className="sign-header">
        <span className="sign-icon">{icon}</span>
        <h3 className="sign-category">{category}</h3>
      </div>
      {signs.map((sign, index) => (
        <div key={index} className="sign-item">
          <span className="sign-bullet">•</span>
          <span className="sign-text">{sign}</span>
        </div>
      ))}
    </div>
  );
}

interface RAINStepCardProps {
  letter: string;
  step: string;
  description: string;
  howTo: string;
  example: string;
}

function RAINStepCard({ letter, step, description, howTo, example }: RAINStepCardProps) {
  return (
    <div className="rain-card">
      <div className="rain-header">
        <div className="rain-letter">
          <span className="rain-letter-text">{letter}</span>
        </div>
        <div className="rain-title-box">
          <h3 className="rain-step">{step}</h3>
          <p className="rain-description">{description}</p>
        </div>
      </div>
      <div className="rain-how-to">
        <div className="rain-how-to-label">How to do it:</div>
        <p className="rain-how-to-text">{howTo}</p>
      </div>
      <div className="rain-example">
        <div className="rain-example-label">Example:</div>
        <p className="rain-example-text">{example}</p>
      </div>
    </div>
  );
}

interface RegulationStrategyCardProps {
  strategy: string;
  timeframe: string;
  howTo: string;
  why: string;
  bestFor: string;
}

function RegulationStrategyCard({ strategy, timeframe, howTo, why, bestFor }: RegulationStrategyCardProps) {
  return (
    <div className="strategy-card">
      <div className="strategy-header">
        <h3 className="strategy-name">{strategy}</h3>
        <div className="strategy-time-badge">
          <span className="strategy-time-text">{timeframe}</span>
        </div>
      </div>
      <div className="strategy-section">
        <div className="strategy-section-label">How:</div>
        <p className="strategy-section-text">{howTo}</p>
      </div>
      <div className="strategy-section">
        <div className="strategy-section-label">Why it works:</div>
        <p className="strategy-section-text">{why}</p>
      </div>
      <div className="strategy-best-for">
        <div className="strategy-best-for-label">Best for:</div>
        <p className="strategy-best-for-text">{bestFor}</p>
      </div>
    </div>
  );
}

interface CoRegulationCardProps {
  method: string;
  description: string;
  why: string;
  whatToSay: string;
}

function CoRegulationCard({ method, description, why, whatToSay }: CoRegulationCardProps) {
  return (
    <div className="co-reg-card">
      <h3 className="co-reg-method">{method}</h3>
      <p className="co-reg-description">{description}</p>
      
      <div className="co-reg-why">
        <div className="co-reg-why-label">Why:</div>
        <p className="co-reg-why-text">{why}</p>
      </div>
      <div className="co-reg-say">
        <div className="co-reg-say-label">What to say:</div>
        <p className="co-reg-say-text">{whatToSay}</p>
      </div>
    </div>
  );
}

interface LongTermPracticeCardProps {
  practice: string;
  frequency: string;
  howItHelps: string;
  startSmall: string;
}

function LongTermPracticeCard({ practice, frequency, howItHelps, startSmall }: LongTermPracticeCardProps) {
  return (
    <div className="long-term-card">
      <div className="long-term-header">
        <h3 className="long-term-practice">{practice}</h3>
        <div className="long-term-frequency-badge">
          <span className="long-term-frequency-text">{frequency}</span>
        </div>
      </div>
      <div className="long-term-section">
        <div className="long-term-section-label">How it helps:</div>
        <p className="long-term-section-text">{howItHelps}</p>
      </div>
      <div className="long-term-start">
        <div className="long-term-start-label">Start small:</div>
        <p className="long-term-start-text">{startSmall}</p>
      </div>
    </div>
  );
}

interface RegulationMythCardProps {
  myth: string;
  whyItFails: string;
  truthInstead: string;
}

function RegulationMythCard({ myth, whyItFails, truthInstead }: RegulationMythCardProps) {
  return (
    <div className="myth-card">
      <div className="myth-header">
        <span className="myth-icon">❌</span>
        <h3 className="myth-title">{myth}</h3>
      </div>
      <p className="myth-fails">{whyItFails}</p>
      <div className="myth-truth">
        <span className="myth-truth-icon">✓</span>
        <div className="myth-truth-content">
          <div className="myth-truth-label">The truth:</div>
          <p className="myth-truth-text">{truthInstead}</p>
        </div>
      </div>
    </div>
  );
}

function ToolkitExercise() {
  return (
    <div className="toolkit-card">
      <h3 className="toolkit-title">Create Your Personal Regulation Toolkit</h3>
      
      <div className="toolkit-section">
        <label className="toolkit-label">When I notice I&apos;m dysregulated (my early warning signs):</label>
        <textarea
          className="toolkit-input"
          placeholder="Example: My jaw gets tight, I start catastrophizing, I feel irritable..."
        />
      </div>
      <div className="toolkit-section">
        <label className="toolkit-label">Physical strategies that help me:</label>
        <textarea
          className="toolkit-input"
          placeholder="Example: Cold water on face, going for a walk, deep breathing..."
        />
      </div>
      <div className="toolkit-section">
        <label className="toolkit-label">Mental strategies that help me:</label>
        <textarea
          className="toolkit-input"
          placeholder="Example: RAIN method, naming emotions, counting backwards..."
        />
      </div>
      <div className="toolkit-section">
        <label className="toolkit-label">People I can reach out to for co-regulation:</label>
        <textarea
          className="toolkit-input"
          placeholder="Example: Best friend Sarah, my partner, my therapist..."
        />
      </div>
      <div className="toolkit-section">
        <label className="toolkit-label">What I need to stop doing when dysregulated:</label>
        <textarea
          className="toolkit-input"
          placeholder="Example: Sending emotional texts, making big decisions, drinking alcohol..."
        />
      </div>
    </div>
  );
}

interface RelationshipRegulationCardProps {
  situation: string;
  dysregulatedResponse: string;
  regulatedResponse: string;
  impact: string;
}

function RelationshipRegulationCard({ situation, dysregulatedResponse, regulatedResponse, impact }: RelationshipRegulationCardProps) {
  return (
    <div className="relationship-card">
      <h3 className="relationship-situation">{situation}</h3>
      <div className="relationship-dysregulated">
        <div className="relationship-label-row">
          <span className="relationship-icon">❌</span>
          <span className="relationship-label">Dysregulated:</span>
        </div>
        <p className="relationship-text">{dysregulatedResponse}</p>
      </div>
      <div className="relationship-regulated">
        <div className="relationship-label-row">
          <span className="relationship-icon">✓</span>
          <span className="relationship-label">Regulated:</span>
        </div>
        <p className="relationship-text-regulated">{regulatedResponse}</p>
      </div>
      <div className="relationship-impact">
        <div className="relationship-impact-label">Impact:</div>
        <p className="relationship-impact-text">{impact}</p>
      </div>
    </div>
  );
}

interface WhenToSeekHelpCardProps {
  sign: string;
  description: string;
  action: string;
}

function WhenToSeekHelpCard({ sign, description, action }: WhenToSeekHelpCardProps) {
  return (
    <div className="help-card">
      <h3 className="help-sign">{sign}</h3>
      <p className="help-description">{description}</p>
      <div className="help-action">
        <div className="help-action-label">Action:</div>
        <p className="help-action-text">{action}</p>
      </div>
    </div>
  );
}
