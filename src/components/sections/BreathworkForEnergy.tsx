import { Section } from '../Section';
import { HighlightBox } from '../HighlightBox';
import './BreathworkEnergy.css';

export function BreathworkForEnergy() {
  return (
    <div className="breathwork-energy-content">
      <Section>
        <h2 className="section-title">Breathwork for Energy</h2>
        <p className="paragraph">
          Your breath is the most powerful tool you have for instant energy regulation. While most people think of caffeine or sugar when they need energy, your breath can shift your physiology in seconds—without crashes, side effects, or external substances.
        </p>
        <p className="paragraph">
          Breathwork isn&apos;t just about taking deep breaths. It&apos;s the intentional manipulation of breathing patterns to activate specific physiological states. Different breathing techniques can energize you, calm you, focus you, or help you release stress—all by changing the ratio, rhythm, and depth of your breath.
        </p>
      </Section>

      <HighlightBox title="⚡ Key Insight">
        <p>
          Your breath is the bridge between your conscious and unconscious nervous system. It&apos;s the only automatic process you can consciously control—and when you do, you can shift your energy, focus, and emotional state in real time.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">The Science of Breath and Energy</h2>
        <p className="paragraph">
          Understanding how breath affects your physiology helps you use it strategically:
        </p>
        
        <ul className="feature-list">
          <li>
            <span className="icon">🫁</span>
            <div>
              <strong>Oxygen and cellular energy:</strong> Your cells need oxygen to produce ATP (energy currency). More efficient oxygen delivery means more available energy
            </div>
          </li>
          <li>
            <span className="icon">⚡</span>
            <div>
              <strong>CO2 tolerance:</strong> Carbon dioxide isn&apos;t just waste—it helps oxygen release from hemoglobin into your cells. Better CO2 tolerance means better oxygen utilization
            </div>
          </li>
          <li>
            <span className="icon">🔋</span>
            <div>
              <strong>Autonomic nervous system control:</strong> Fast, active breathing activates your sympathetic (alert) system. Slow breathing activates parasympathetic (rest) system
            </div>
          </li>
          <li>
            <span className="icon">🧠</span>
            <div>
              <strong>Brain oxygenation:</strong> Your brain uses 20% of your body&apos;s oxygen. Strategic breathing directly impacts mental clarity, focus, and cognitive performance
            </div>
          </li>
        </ul>
      </Section>

      <Section>
        <h2 className="section-title">When to Use Energy Breathwork</h2>
        <p className="paragraph">
          Strategic breathwork can replace or enhance your current energy strategies:
        </p>
      </Section>

      <EnergyScenarioCard
        icon="🌅"
        scenario="Morning Wake-Up"
        whenToUse="First thing after waking when you feel groggy or need to jump-start your day"
        insteadOf="Multiple cups of coffee or hitting snooze repeatedly"
        benefits="Natural cortisol boost, increased alertness, mental clarity without caffeine jitters or afternoon crash"
      />

      <EnergyScenarioCard
        icon="☕"
        scenario="Afternoon Slump"
        whenToUse="2-4 PM when energy naturally drops and you feel sluggish or unfocused"
        insteadOf="Energy drinks, sugar, or pushing through with exhaustion"
        benefits="Sustained energy lift, improved focus, no crash, better than napping when you don't have time"
      />

      <EnergyScenarioCard
        icon="💼"
        scenario="Pre-Performance"
        whenToUse="Before meetings, presentations, workouts, or any situation requiring peak performance"
        insteadOf="Anxiety spirals, nervous pacing, or last-minute cramming"
        benefits="Increased oxygen to brain and muscles, heightened alertness, reduced performance anxiety, improved confidence"
      />

      <EnergyScenarioCard
        icon="🧠"
        scenario="Mental Fog"
        whenToUse="When you feel brain fog, difficulty concentrating, or mental fatigue"
        insteadOf="Scrolling social media for a break or forcing focus when depleted"
        benefits="Enhanced mental clarity, improved cognitive function, better decision-making, creative problem-solving"
      />

      <EnergyScenarioCard
        icon="🏃"
        scenario="Pre-Exercise"
        whenToUse="Before workouts or physical activities to prepare your body and mind"
        insteadOf="Pre-workout supplements with questionable ingredients"
        benefits="Increased oxygen delivery to muscles, enhanced endurance, better mind-muscle connection, natural performance boost"
      />

      <HighlightBox title="⏱️ Time Investment">
        <p>
          Most energy breathwork techniques take 2-5 minutes. Compare this to waiting for coffee to kick in (15-30 minutes) or recovering from an energy drink crash (2-3 hours). The return on investment is immediate.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Energizing Breathwork Techniques</h2>
        <p className="paragraph">
          These evidence-based techniques activate your sympathetic nervous system, increasing energy, alertness, and focus:
        </p>
      </Section>

      <BreathworkTechniqueCard
        name="Breath of Fire (Kapalabhati)"
        energyLevel="High"
        duration="1-3 minutes"
        difficulty="Intermediate"
        howTo={[
          'Sit upright with a straight spine',
          'Take a deep breath in through your nose',
          'Exhale forcefully through your nose by contracting your abdomen',
          'Let the inhale happen passively as your belly relaxes',
          'Continue rapid forceful exhales (2-3 per second)',
          'Your belly pumps like a bellows—all power on the exhale'
        ]}
        physiologicalEffect="Rapidly oxygenates blood, increases heart rate, activates sympathetic nervous system, generates internal heat"
        mentalEffect="Instant alertness, mental clarity, energized focus, disperses brain fog"
        bestFor="Morning wake-up, pre-workout, breaking through afternoon slump, before tasks requiring focus"
        cautions="Stop if dizzy. Avoid if pregnant, high blood pressure, or heart conditions. Start with 30 seconds."
      />

      <BreathworkTechniqueCard
        name="Box Breathing (Square Breathing)"
        energyLevel="Medium"
        duration="2-5 minutes"
        difficulty="Beginner"
        howTo={[
          'Sit comfortably with straight posture',
          'Inhale through nose for 4 counts',
          'Hold breath (retain) for 4 counts',
          'Exhale through nose for 4 counts',
          'Hold empty (retain) for 4 counts',
          'Repeat for 5-10 rounds'
        ]}
        physiologicalEffect="Balances oxygen and CO2 levels, regulates heart rate variability, improves respiratory efficiency"
        mentalEffect="Calm focus, sustained concentration, reduced anxiety while maintaining alertness"
        bestFor="Pre-meeting nerves, maintaining steady energy, improving focus without overstimulation"
        cautions="Generally safe for everyone. If uncomfortable holding, reduce to 3 counts."
      />

      <BreathworkTechniqueCard
        name="Wim Hof Method (Power Breathing)"
        energyLevel="Very High"
        duration="3-5 minutes"
        difficulty="Advanced"
        howTo={[
          'Sit or lie in comfortable position',
          'Take 30-40 deep breaths: full inhale through nose or mouth, passive exhale',
          'Breathe fully into belly, chest, then head—like a wave',
          'After final exhale, hold breath as long as comfortable',
          'When you need air, take deep breath and hold for 15 seconds',
          'Repeat for 3-4 rounds'
        ]}
        physiologicalEffect="Temporary hyperventilation increases pH, floods system with oxygen, triggers adrenaline release, improves mitochondrial efficiency"
        mentalEffect="Euphoric energy surge, heightened awareness, increased stress tolerance, mental resilience"
        bestFor="Morning routine, cold exposure preparation, breaking through deep fatigue, building mental toughness"
        cautions="Never in water. Can cause lightheadedness. Stop if uncomfortable. Not for pregnant women or those with serious health conditions."
      />

      <BreathworkTechniqueCard
        name="Bellows Breath (Bhastrika)"
        energyLevel="High"
        duration="1-3 minutes"
        difficulty="Intermediate"
        howTo={[
          'Sit with straight spine, shoulders relaxed',
          'Inhale deeply and forcefully through nose, expanding belly',
          'Exhale forcefully through nose, contracting belly',
          'Both inhale and exhale are active and powerful',
          'Maintain 1-2 breaths per second rhythm',
          'After 10-20 breaths, take deep inhale and hold briefly, then exhale'
        ]}
        physiologicalEffect="Increases oxygen intake, stimulates metabolism, generates heat, activates entire respiratory system"
        mentalEffect="Mental invigoration, improved concentration, emotional release, energized mood"
        bestFor="Cold morning wake-up, pre-physical activity, when feeling emotionally flat or stuck"
        cautions="Powerful technique—start with short rounds. Avoid if pregnant or with respiratory conditions."
      />

      <BreathworkTechniqueCard
        name="4-7-8 Energizing Variation"
        energyLevel="Medium"
        duration="2-4 minutes"
        difficulty="Beginner"
        howTo={[
          'Sit upright, place tongue tip behind upper front teeth',
          'Exhale completely through mouth making whoosh sound',
          'Close mouth, inhale through nose for 4 counts',
          'Hold breath for 7 counts',
          'Exhale forcefully through mouth for 8 counts',
          'Repeat for 4-6 cycles'
        ]}
        physiologicalEffect="Extended hold increases CO2 tolerance, full exhale expels stale air, improves oxygen delivery"
        mentalEffect="Balanced energy—alert but not jittery, calm focus, mental reset"
        bestFor="Afternoon energy maintenance, pre-creative work, when you need focus without anxiety"
        cautions="The hold can feel intense at first. Reduce hold time if uncomfortable."
      />

      <BreathworkTechniqueCard
        name="Alternate Nostril Breathing (Nadi Shodhana)"
        energyLevel="Medium"
        duration="3-5 minutes"
        difficulty="Beginner"
        howTo={[
          'Sit comfortably, left hand resting on knee',
          'Use right thumb to close right nostril',
          'Inhale slowly through left nostril',
          'Close left nostril with ring finger, release right',
          'Exhale through right nostril',
          'Inhale through right nostril',
          'Switch: close right, exhale through left',
          'This is one round—continue for 5-10 rounds'
        ]}
        physiologicalEffect="Balances left/right brain hemispheres, improves respiratory function, enhances oxygen efficiency"
        mentalEffect="Balanced mental energy, improved focus, clarity without agitation, creative thinking"
        bestFor="Pre-creative work, balancing energy when feeling either sluggish or overstimulated, improved focus"
        cautions="Very safe. Keep breathing smooth and comfortable, never forced."
      />

      <Section>
        <h2 className="section-title">Building Your Energy Breathwork Practice</h2>
        <p className="paragraph">
          Strategic implementation maximizes benefits and builds the habit:
        </p>
      </Section>

      <PracticeGuideCard
        step="1"
        title="Start With One Technique"
        guidance="Choose the technique that matches your primary need: Breath of Fire for morning energy, Box Breathing for steady focus, or Wim Hof for maximum energy boost."
        implementation="Practice the same technique daily for 2 weeks before adding variety. Mastery comes from repetition."
      />

      <PracticeGuideCard
        step="2"
        title="Link to Existing Routines"
        guidance="Attach breathwork to established habits: after morning coffee, before lunch, when you sit at your desk, before workouts."
        implementation="Use environmental cues: keep a note on your coffee maker, set phone reminders, or practice in the same location daily."
      />

      <PracticeGuideCard
        step="3"
        title="Track Your Energy Response"
        guidance="Notice how different techniques affect you. Your response may differ from others—some people find Breath of Fire too stimulating, others need it."
        implementation="Keep brief notes: technique used, time of day, energy before (1-10), energy after (1-10), mental clarity, mood."
      />

      <PracticeGuideCard
        step="4"
        title="Progress Gradually"
        guidance="Don't start with 5-minute Wim Hof sessions. Begin with 30 seconds to 1 minute of any technique, then extend duration as your capacity builds."
        implementation="Add 15-30 seconds each week. Your respiratory muscles need training like any other muscles."
      />

      <PracticeGuideCard
        step="5"
        title="Create a Breathwork Toolkit"
        guidance="Have multiple techniques for different situations: morning wake-up, pre-meeting, afternoon slump, pre-exercise, mental fog."
        implementation="Write your toolkit: morning=Breath of Fire, pre-meeting=Box Breathing, afternoon=Bellows Breath, etc."
      />

      <HighlightBox title="🎯 Consistency Principle">
        <p>
          2 minutes daily beats 20 minutes once a week. Your nervous system learns through repetition. Daily practice trains your body to respond more quickly and effectively to breathwork cues.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Common Breathwork Mistakes</h2>
        <p className="paragraph">
          Avoid these errors that reduce effectiveness or create discomfort:
        </p>
      </Section>

      <MistakeCard
        mistake="Breathing Too Fast or Forcefully"
        problem="Hyperventilating can cause dizziness, tingling, or panic. Forcing breath creates tension instead of energy."
        solution="Start slower than you think you need to. Build intensity gradually over weeks. If dizzy, slow down immediately and breathe normally. Power comes from control, not force."
      />

      <MistakeCard
        mistake="Practicing on a Full Stomach"
        problem="Digestive processes compete with breathwork. You'll feel nauseous, sluggish, or unable to breathe deeply."
        solution="Practice on an empty or light stomach—at least 2 hours after meals. Morning before breakfast is ideal for energy techniques."
      />

      <MistakeCard
        mistake="Poor Posture"
        problem="Slouching compresses your diaphragm and lungs, preventing full breaths and reducing oxygen intake."
        solution="Sit or stand with straight spine, shoulders relaxed, chest open. Imagine a string pulling the crown of your head toward the ceiling."
      />

      <MistakeCard
        mistake="Shallow Chest Breathing"
        problem="Breathing only into your upper chest uses just 30% of lung capacity. You get minimal oxygen and maximum effort."
        solution="Practice belly breathing first: place hand on belly, ensure it expands on inhale. Breath should move: belly → chest → collarbones."
      />

      <MistakeCard
        mistake="Holding Tension"
        problem="Clenching jaw, shoulders, or fists during breathwork wastes energy and prevents full breath capacity."
        solution="Before starting, consciously relax face, jaw, shoulders, and hands. Check for tension every 10 breaths and release it."
      />

      <MistakeCard
        mistake="Inconsistent Practice"
        problem="Practicing randomly prevents your nervous system from building breathwork capacity and responsiveness."
        solution="Same time, same place daily if possible. Your body will anticipate and respond better with consistency."
      />

      <Section>
        <h2 className="section-title">Breathwork for Specific Energy Needs</h2>
        <p className="paragraph">
          Match your technique to your specific situation for maximum effectiveness:
        </p>
      </Section>

      <SpecificNeedCard
        need="Need to Wake Up Fast"
        situation="Groggy morning, didn't sleep well, need to be alert quickly"
        primaryTechnique="Breath of Fire"
        duration="2-3 minutes"
        why="Rapid breathing instantly activates sympathetic nervous system, increases oxygen, and releases adrenaline naturally."
        alternative="If Breath of Fire is too intense, try Bellows Breath with slightly slower pace."
      />

      <SpecificNeedCard
        need="Mental Clarity for Complex Work"
        situation="Need to focus on detailed work, problem-solving, or creative thinking"
        primaryTechnique="Alternate Nostril Breathing"
        duration="3-5 minutes"
        why="Balances brain hemispheres, oxygenates prefrontal cortex, creates calm but alert mental state."
        alternative="Box Breathing also works well for sustained focus without overstimulation."
      />

      <SpecificNeedCard
        need="Pre-Performance Energy"
        situation="Before presentation, competition, important meeting, or physical performance"
        primaryTechnique="Wim Hof Method"
        duration="3-4 minutes (2-3 rounds)"
        why="Triggers adrenaline release, floods system with oxygen, increases stress tolerance, creates confident energy."
        alternative="Bellows Breath for 2 minutes if you don't have time for full Wim Hof rounds."
      />

      <SpecificNeedCard
        need="Sustained Energy Without Crash"
        situation="Long work day, need consistent energy for hours, avoiding caffeine crash"
        primaryTechnique="Box Breathing"
        duration="5 minutes every 2 hours"
        why="Regulates nervous system for sustained energy, prevents stress-induced fatigue, maintains focus."
        alternative="4-7-8 Energizing Variation provides similar sustained balanced energy."
      />

      <SpecificNeedCard
        need="Physical Energy for Exercise"
        situation="About to work out, need physical power and endurance"
        primaryTechnique="Bellows Breath"
        duration="2-3 minutes"
        why="Increases oxygen to muscles, generates internal heat, prepares cardiovascular system, enhances strength."
        alternative="Breath of Fire also excellent for pre-exercise preparation."
      />

      <SpecificNeedCard
        need="Break Through Emotional Flatness"
        situation="Feeling emotionally numb, unmotivated, or stuck in low mood"
        primaryTechnique="Wim Hof Method"
        duration="4-5 minutes (3 rounds)"
        why="Releases endorphins, creates emotional release, shifts stagnant energy, improves mood through physiological change."
        alternative="Bellows Breath can also help move stagnant emotional energy."
      />

      <Section>
        <h2 className="section-title">Combining Breathwork With Other Practices</h2>
        <p className="paragraph">
          Breathwork amplifies the effects of other energy and wellness practices:
        </p>
      </Section>

      <CombinationCard
        practice="Breathwork + Cold Exposure"
        combination="Wim Hof breathing before cold shower or ice bath"
        synergy="Breathing raises your core temperature and increases stress tolerance, making cold exposure easier and more effective. The cold then extends the energy and focus benefits."
        howTo="Do 2-3 rounds of Wim Hof breathing, then immediately take cold shower for 30 seconds to 2 minutes."
      />

      <CombinationCard
        practice="Breathwork + Caffeine"
        combination="Morning breathwork before or instead of coffee"
        synergy="Breathwork provides immediate energy while caffeine works more gradually. Together, you get instant and sustained energy. Or replace coffee entirely to avoid dependence."
        howTo="Do Breath of Fire for 2 minutes before your coffee, or replace coffee 2-3 days per week with breathwork."
      />

      <CombinationCard
        practice="Breathwork + Movement"
        combination="Energizing breath before exercise or yoga"
        synergy="Pre-oxygenates muscles, increases blood flow, prepares nervous system for physical exertion, enhances performance and endurance."
        howTo="Bellows Breath or Breath of Fire for 2 minutes before workout. Box Breathing during rest periods maintains energy."
      />

      <CombinationCard
        practice="Breathwork + Meditation"
        combination="Energizing breath before meditation when sleepy"
        synergy="Breathwork increases alertness and focus, preventing drowsiness during meditation. Creates energized yet calm state ideal for practice."
        howTo="2 minutes of Box Breathing or Alternate Nostril before sitting meditation. Transition smoothly into your practice."
      />

      <CombinationCard
        practice="Breathwork + Work Breaks"
        combination="Breathwork during Pomodoro breaks"
        synergy="Resets nervous system between work blocks, prevents burnout, maintains consistent energy throughout day, improves focus for next session."
        howTo="Every 25-50 minutes of work, take 2-3 minute breathwork break. Rotate techniques to prevent adaptation."
      />

      <HighlightBox title="⚗️ Synergy Principle">
        <p>
          Breathwork doesn&apos;t replace good sleep, nutrition, or exercise—it enhances them. Think of breath as a multiplier that amplifies your existing health practices and compensates for occasional deficits.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Building Long-Term Respiratory Capacity</h2>
        <p className="paragraph">
          Beyond immediate energy, consistent breathwork training improves your baseline respiratory function and stress resilience:
        </p>
      </Section>

      <CapacityBuildingCard
        timeframe="Week 1-2: Foundation"
        focus="Practice 1-2 minutes of Breath of Fire or Box Breathing daily. Focus on technique correctness over intensity."
        adaptations="Nervous system begins recognizing breathwork cues. You notice you can breathe more deeply than before."
        nextStep="Increase duration to 3-4 minutes. Maintain daily consistency."
      />

      <CapacityBuildingCard
        timeframe="Week 3-4: Expansion"
        focus="Add variety—rotate between 2-3 techniques. Extend practice to 5 minutes. Notice different effects of each."
        adaptations="Increased lung capacity, better CO2 tolerance, faster energy response to breath cues, improved focus."
        nextStep="Begin using breathwork strategically throughout day based on energy needs."
      />

      <CapacityBuildingCard
        timeframe="Month 2-3: Integration"
        focus="Breathwork becomes automatic response to energy dips. You have toolkit of techniques for different situations."
        adaptations="Significantly improved respiratory efficiency, enhanced stress resilience, better oxygen utilization, sustained energy levels throughout day."
        nextStep="Explore advanced techniques like extended Wim Hof practice or breath retention training."
      />

      <CapacityBuildingCard
        timeframe="Month 4+: Mastery"
        focus="Breathwork is unconsciously integrated into your life. You instinctively use appropriate techniques for different situations."
        adaptations="Maximum respiratory capacity, excellent CO2 tolerance, quick energy shifts on demand, improved athletic performance, enhanced stress resilience."
        nextStep="Maintain consistent practice. Consider breathwork courses or workshops to deepen understanding."
      />

      <Section>
        <h2 className="section-title">Safety and Precautions</h2>
        <p className="paragraph">
          While breathwork is generally safe, certain precautions ensure your practice remains beneficial:
        </p>
      </Section>

      <SafetyCard
        category="Never Practice Here"
        warnings={[
          'In or near water (pool, bath, ocean) - risk of drowning if you pass out',
          'While driving or operating machinery - dizziness can impair function',
          'Standing up (for intense techniques) - risk of fainting and falling',
          'In extreme heat - can lead to overheating and dehydration'
        ]}
      />

      <SafetyCard
        category="Stop Immediately If You Experience"
        warnings={[
          'Severe dizziness or feeling like you might faint',
          'Chest pain or difficulty breathing normally afterward',
          "Extreme tingling that doesn't subside within a minute",
          'Panic, anxiety, or feeling of losing control',
          'Nausea or headache that persists after practice'
        ]}
      />

      <SafetyCard
        category="Consult Doctor Before Practicing If You Have"
        warnings={[
          'Cardiovascular conditions (high blood pressure, heart disease)',
          'Respiratory conditions (severe asthma, COPD)',
          'Epilepsy or seizure disorders',
          'Pregnancy (especially intense techniques)',
          'Recent surgery or serious injury',
          'Severe anxiety or panic disorder (start very gently)'
        ]}
      />

      <HighlightBox title="⚠️ Safety First">
        <p>
          Breathwork is powerful—that&apos;s why it works. Respect the practice by starting gently, listening to your body, and never pushing through concerning symptoms. When practiced safely, breathwork is one of the safest and most effective tools for energy regulation.
        </p>
      </HighlightBox>

      <Section>
        <h2 className="section-title">Your Personal Breathwork Plan</h2>
        <p className="paragraph">
          Create your customized breathwork protocol based on your specific energy patterns and needs:
        </p>
      </Section>

      <BreathworkPlanExercise />

      <Section>
        <h2 className="section-title">Measuring Your Progress</h2>
        <p className="paragraph">
          Track these markers to see how breathwork improves your energy and resilience over time:
        </p>
      </Section>

      <ProgressMarkerCard
        marker="Energy Response Time"
        measure="How quickly you feel energized after practice"
        week1="May take 3-5 minutes to feel noticeable energy shift"
        week4="Energy shift occurs within 1-2 minutes"
        whatItMeans="Your nervous system is adapting and responding faster to breathwork cues."
      />

      <ProgressMarkerCard
        marker="Breath Hold Capacity"
        measure="How long you can comfortably hold your breath after exhale"
        week1="15-30 seconds feels uncomfortable"
        week4="45-60+ seconds feels manageable"
        whatItMeans="Improved CO2 tolerance means better oxygen delivery and utilization throughout your body."
      />

      <ProgressMarkerCard
        marker="Baseline Energy Stability"
        measure="Consistency of energy throughout the day"
        week1="Significant energy crashes, need multiple coffees or rest breaks"
        week4="More stable energy, fewer crashes, less reliance on external stimulants"
        whatItMeans="Your respiratory efficiency and nervous system regulation are improving."
      />

      <ProgressMarkerCard
        marker="Technique Comfort"
        measure="How challenging techniques feel during practice"
        week1="Intense techniques feel overwhelming, can only do 30-60 seconds"
        week4="Can complete full 2-3 minute sessions comfortably"
        whatItMeans="Respiratory muscles are stronger and your nervous system tolerates intensity better."
      />

      <Section>
        <h2 className="section-title">Beyond Energy: Additional Benefits</h2>
        <p className="paragraph">
          While you practice breathwork for energy, you&apos;ll notice these unexpected improvements:
        </p>
      </Section>

      <AdditionalBenefitCard
        benefit="Emotional Regulation"
        description="Breathwork teaches your nervous system to shift states on command, making you less reactive to stress and better at managing difficult emotions."
      />

      <AdditionalBenefitCard
        benefit="Improved Sleep"
        description="Better respiratory function and CO2 tolerance improve sleep quality. Paradoxically, energizing breathwork during the day helps you sleep better at night."
      />

      <AdditionalBenefitCard
        benefit="Enhanced Athletic Performance"
        description="Increased oxygen delivery, better endurance, faster recovery between efforts, improved VO2 max over time."
      />

      <AdditionalBenefitCard
        benefit="Reduced Anxiety"
        description="Controlling your breath gives you a sense of control over your physiology, reducing general anxiety and panic responses."
      />

      <AdditionalBenefitCard
        benefit="Immune System Boost"
        description="Research on Wim Hof method shows breathwork can influence immune response, reduce inflammation, and increase stress resilience."
      />

      <AdditionalBenefitCard
        benefit="Mental Resilience"
        description="Regularly practicing challenging breathwork builds tolerance for discomfort, enhancing mental toughness and stress resilience."
      />

      <HighlightBox title="🌟 Final Truth">
        <p>
          You&apos;ve been breathing your entire life, but you&apos;ve likely never breathed intentionally. The power to shift your energy, focus, and emotional state has been with you all along—you just need to learn how to use it. Your breath is your superpower.
        </p>
      </HighlightBox>

      <Section>
        <div className="commitment-section">
          <label className="commitment-prompt">My breathwork commitment:</label>
          <textarea
            className="commitment-input"
            placeholder="Write your commitment to practicing breathwork for energy. Which technique will you start with? When will you practice daily?"
          />
        </div>
      </Section>
    </div>
  );
}

// ============================================================================
// Helper Components
// ============================================================================

interface EnergyScenarioCardProps {
  icon: string;
  scenario: string;
  whenToUse: string;
  insteadOf: string;
  benefits: string;
}

function EnergyScenarioCard({ icon, scenario, whenToUse, insteadOf, benefits }: EnergyScenarioCardProps) {
  return (
    <div className="scenario-card">
      <div className="scenario-header">
        <span className="scenario-icon">{icon}</span>
        <h3 className="scenario-title">{scenario}</h3>
      </div>
      <div className="scenario-section">
        <div className="scenario-label">When to use:</div>
        <p className="scenario-text">{whenToUse}</p>
      </div>
      <div className="scenario-section">
        <div className="scenario-label">Instead of:</div>
        <p className="scenario-text">{insteadOf}</p>
      </div>
      <div className="scenario-benefits">
        <div className="scenario-benefits-label">Benefits:</div>
        <p className="scenario-benefits-text">{benefits}</p>
      </div>
    </div>
  );
}

interface BreathworkTechniqueCardProps {
  name: string;
  energyLevel: string;
  duration: string;
  difficulty: string;
  howTo: string[];
  physiologicalEffect: string;
  mentalEffect: string;
  bestFor: string;
  cautions: string;
}

function BreathworkTechniqueCard({
  name,
  energyLevel,
  duration,
  difficulty,
  howTo,
  physiologicalEffect,
  mentalEffect,
  bestFor,
  cautions
}: BreathworkTechniqueCardProps) {
  return (
    <div className="technique-card">
      <div className="technique-header">
        <h3 className="technique-name">{name}</h3>
        <div className="technique-badges">
          <div className="technique-energy-badge">
            <span className="technique-badge-text">{energyLevel}</span>
          </div>
          <div className="technique-difficulty-badge">
            <span className="technique-badge-text">{difficulty}</span>
          </div>
        </div>
      </div>
      <div className="technique-duration">
        <span className="technique-duration-text">Duration: {duration}</span>
      </div>
      <div className="technique-how-to">
        <div className="technique-how-to-label">How to practice:</div>
        {howTo.map((step, index) => (
          <div key={index} className="technique-step">
            <span className="technique-step-number">{index + 1}.</span>
            <span className="technique-step-text">{step}</span>
          </div>
        ))}
      </div>
      <div className="technique-effects">
        <div className="technique-effect">
          <div className="technique-effect-label">Physiological:</div>
          <p className="technique-effect-text">{physiologicalEffect}</p>
        </div>
        <div className="technique-effect">
          <div className="technique-effect-label">Mental:</div>
          <p className="technique-effect-text">{mentalEffect}</p>
        </div>
      </div>
      <div className="technique-best-for">
        <div className="technique-best-for-label">Best for:</div>
        <p className="technique-best-for-text">{bestFor}</p>
      </div>
      <div className="technique-cautions">
        <div className="technique-cautions-label">⚠️ Cautions:</div>
        <p className="technique-cautions-text">{cautions}</p>
      </div>
    </div>
  );
}

interface PracticeGuideCardProps {
  step: string;
  title: string;
  guidance: string;
  implementation: string;
}

function PracticeGuideCard({ step, title, guidance, implementation }: PracticeGuideCardProps) {
  return (
    <div className="guide-card">
      <div className="guide-header">
        <div className="guide-number">
          <span className="guide-number-text">{step}</span>
        </div>
        <h3 className="guide-title">{title}</h3>
      </div>
      <p className="guide-guidance">{guidance}</p>
      <div className="guide-implementation">
        <div className="guide-implementation-label">Implementation:</div>
        <p className="guide-implementation-text">{implementation}</p>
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

interface SpecificNeedCardProps {
  need: string;
  situation: string;
  primaryTechnique: string;
  duration: string;
  why: string;
  alternative: string;
}

function SpecificNeedCard({ need, situation, primaryTechnique, duration, why, alternative }: SpecificNeedCardProps) {
  return (
    <div className="need-card">
      <h3 className="need-title">{need}</h3>
      <p className="need-situation">{situation}</p>
      <div className="need-technique">
        <div className="need-technique-label">Recommended:</div>
        <div className="need-technique-name">{primaryTechnique}</div>
        <div className="need-technique-duration">{duration}</div>
      </div>
      <div className="need-why">
        <div className="need-why-label">Why:</div>
        <p className="need-why-text">{why}</p>
      </div>
      <div className="need-alternative">
        <div className="need-alternative-label">Alternative:</div>
        <p className="need-alternative-text">{alternative}</p>
      </div>
    </div>
  );
}

interface CombinationCardProps {
  practice: string;
  combination: string;
  synergy: string;
  howTo: string;
}

function CombinationCard({ practice, combination, synergy, howTo }: CombinationCardProps) {
  return (
    <div className="combination-card">
      <h3 className="combination-title">{practice}</h3>
      <p className="combination-subtitle">{combination}</p>
      <div className="combination-synergy">
        <div className="combination-synergy-label">Synergy:</div>
        <p className="combination-synergy-text">{synergy}</p>
      </div>
      <div className="combination-how-to">
        <div className="combination-how-to-label">How to combine:</div>
        <p className="combination-how-to-text">{howTo}</p>
      </div>
    </div>
  );
}

interface CapacityBuildingCardProps {
  timeframe: string;
  focus: string;
  adaptations: string;
  nextStep: string;
}

function CapacityBuildingCard({ timeframe, focus, adaptations, nextStep }: CapacityBuildingCardProps) {
  return (
    <div className="capacity-card">
      <h3 className="capacity-timeframe">{timeframe}</h3>
      <div className="capacity-section">
        <div className="capacity-section-label">Focus:</div>
        <p className="capacity-section-text">{focus}</p>
      </div>
      <div className="capacity-section">
        <div className="capacity-section-label">What&apos;s changing:</div>
        <p className="capacity-section-text">{adaptations}</p>
      </div>
      <div className="capacity-next">
        <div className="capacity-next-label">Next step:</div>
        <p className="capacity-next-text">{nextStep}</p>
      </div>
    </div>
  );
}

interface SafetyCardProps {
  category: string;
  warnings: string[];
}

function SafetyCard({ category, warnings }: SafetyCardProps) {
  return (
    <div className="safety-card">
      <h3 className="safety-category">{category}</h3>
      {warnings.map((warning, index) => (
        <div key={index} className="safety-item">
          <span className="safety-bullet">⚠️</span>
          <span className="safety-text">{warning}</span>
        </div>
      ))}
    </div>
  );
}

function BreathworkPlanExercise() {
  return (
    <div className="plan-card">
      <h3 className="plan-title">Design Your Energy Breathwork Protocol</h3>
      
      <div className="plan-section">
        <label className="plan-label">My primary energy challenge:</label>
        <textarea
          className="plan-input"
          placeholder="Example: Morning grogginess, afternoon slump, pre-meeting anxiety..."
        />
      </div>

      <div className="plan-section">
        <label className="plan-label">Morning technique (for wake-up energy):</label>
        <textarea
          className="plan-input"
          placeholder="Example: Breath of Fire for 2 minutes right after waking"
        />
      </div>

      <div className="plan-section">
        <label className="plan-label">Afternoon technique (for sustained energy):</label>
        <textarea
          className="plan-input"
          placeholder="Example: Box Breathing for 3 minutes at 2 PM"
        />
      </div>

      <div className="plan-section">
        <label className="plan-label">Pre-performance technique:</label>
        <textarea
          className="plan-input"
          placeholder="Example: Bellows Breath for 2 minutes before meetings"
        />
      </div>

      <div className="plan-section">
        <label className="plan-label">When and where will I practice daily?</label>
        <textarea
          className="plan-input"
          placeholder="Example: 7 AM in my bedroom, before coffee"
        />
      </div>
    </div>
  );
}

interface ProgressMarkerCardProps {
  marker: string;
  measure: string;
  week1: string;
  week4: string;
  whatItMeans: string;
}

function ProgressMarkerCard({ marker, measure, week1, week4, whatItMeans }: ProgressMarkerCardProps) {
  return (
    <div className="progress-card">
      <h3 className="progress-marker">{marker}</h3>
      <p className="progress-measure">{measure}</p>
      <div className="progress-comparison">
        <div className="progress-week">
          <div className="progress-week-label">Week 1:</div>
          <p className="progress-week-text">{week1}</p>
        </div>
        <span className="progress-arrow">→</span>
        <div className="progress-week">
          <div className="progress-week-label">Week 4+:</div>
          <p className="progress-week-text">{week4}</p>
        </div>
      </div>
      <div className="progress-meaning">
        <div className="progress-meaning-label">What it means:</div>
        <p className="progress-meaning-text">{whatItMeans}</p>
      </div>
    </div>
  );
}

interface AdditionalBenefitCardProps {
  benefit: string;
  description: string;
}

function AdditionalBenefitCard({ benefit, description }: AdditionalBenefitCardProps) {
  return (
    <div className="benefit-card">
      <h3 className="benefit-title">{benefit}</h3>
      <p className="benefit-description">{description}</p>
    </div>
  );
}
