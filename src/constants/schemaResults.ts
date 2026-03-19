/**
 * Schema Types & Detection
 *
 * Maps funnel quiz data (bucket + answers) to personalized schema types.
 * These represent core emotional patterns rooted in early experiences.
 */

export type SchemaType =
  | "hypervigilant"
  | "perfectionist"
  | "people_pleaser"
  | "avoider"
  | "self_critic";

export interface SchemaResult {
  type: SchemaType;
  title: string;
  tagline: string;
  description: string;
  coreWound: string;
  triggers: string[];
  copingPattern: string;
  healingFocus: string;
}

export const SCHEMA_RESULTS: Record<SchemaType, SchemaResult> = {
  hypervigilant: {
    type: "hypervigilant",
    title: "The Hypervigilant Mind",
    tagline: "Your brain learned to stay on high alert",
    description:
      "Your nervous system is stuck in survival mode. You learned early that safety meant watching for danger—so now your mind is always scanning, always preparing for the worst.",
    coreWound: "Unpredictable environment led to constant alertness",
    triggers: ["Uncertainty", "Loss of control", "Unexpected changes"],
    copingPattern: "Overthinking to feel prepared for any outcome",
    healingFocus: "Grounding exercises to signal safety to your nervous system",
  },

  perfectionist: {
    type: "perfectionist",
    title: "The Perfectionist Pattern",
    tagline: "Your worth got tied to your output",
    description:
      "Somewhere along the way, you learned that love and acceptance came with conditions. If you did it perfectly, you were safe. Now that voice never lets you rest.",
    coreWound: "Conditional approval based on achievement",
    triggers: ["Making mistakes", "Criticism", "Falling short of standards"],
    copingPattern: "Working harder to earn worthiness",
    healingFocus: "Self-compassion and separating worth from performance",
  },

  people_pleaser: {
    type: "people_pleaser",
    title: "The People Pleaser Mode",
    tagline: "You learned to read the room before entering it",
    description:
      "Your emotional radar is finely tuned to others' needs—often at the expense of your own. You learned early that keeping others happy kept you safe.",
    coreWound: "Needs were ignored unless others were satisfied first",
    triggers: ["Conflict", "Disappointing others", "Setting boundaries"],
    copingPattern: "Prioritizing others to avoid rejection",
    healingFocus: "Reconnecting with your own needs and boundaries",
  },

  avoider: {
    type: "avoider",
    title: "The Avoidance Loop",
    tagline: "Your brain built walls to protect you",
    description:
      "When emotions felt too big or overwhelming, you learned to shut down. Avoidance became a survival strategy—but now it's keeping you stuck.",
    coreWound: "Emotions were dismissed or punished",
    triggers: ["Intense emotions", "Difficult conversations", "Vulnerability"],
    copingPattern: "Numbing, procrastinating, or disconnecting",
    healingFocus: "Gradually reconnecting with emotions in safe doses",
  },

  self_critic: {
    type: "self_critic",
    title: "The Inner Critic Voice",
    tagline: "You internalized criticism as self-protection",
    description:
      "That harsh voice in your head isn't random—it's trying to protect you by pointing out flaws before anyone else can. But it's become the loudest voice in the room.",
    coreWound: "Harsh criticism was normalized as 'motivation'",
    triggers: ["Mistakes", "Comparison to others", "Perceived failures"],
    copingPattern: "Self-attack to preempt external criticism",
    healingFocus: "Developing a compassionate inner voice",
  },
};

/**
 * Detect schema type from quiz data
 *
 * Priority:
 * 1. Brain state answer (most predictive)
 * 2. Bucket (ad targeting reflects user's primary struggle)
 * 3. Supporting quiz answers (mental fog, body tension, etc.)
 */
export function detectSchemaType(
  bucket: string | undefined,
  quizAnswers: Record<string, unknown>
): SchemaType {
  const brainState = quizAnswers.brain_state as string | undefined;
  const mentalFog = quizAnswers.mental_fog as string | undefined;
  const bodyTension = quizAnswers.body_tension as string | undefined;
  const sleepQuality = quizAnswers.sleep_quality as string | undefined;

  // Primary detection from brain state
  if (brainState === "racing" || brainState === "overwhelmed") {
    // Overwhelmed + anger bucket = self-critic pattern
    if (bucket === "anger") return "self_critic";
    // Racing mind = hypervigilant
    return "hypervigilant";
  }

  if (brainState === "foggy") {
    // Foggy + procrastination = avoider
    if (bucket === "procrastination") return "avoider";
    // General foggy state with perfectionist tendencies
    if (mentalFog === "always") return "perfectionist";
    return "avoider";
  }

  // Bucket-based fallback
  switch (bucket) {
    case "stress":
      return "hypervigilant";
    case "procrastination":
      return "avoider";
    case "anger":
      return "self_critic";
    case "parenting":
      // Parents often fall into people-pleasing with kids
      return "people_pleaser";
  }

  // Body/sleep signals as tiebreakers
  if (bodyTension === "always" || bodyTension === "often") {
    return "hypervigilant";
  }
  if (sleepQuality === "poor" || sleepQuality === "very_poor") {
    return "self_critic";
  }

  // Default fallback
  return "hypervigilant";
}

/**
 * Get personalized Day 1 affirmation based on schema
 */
export function getDay1Affirmation(schemaType: SchemaType): string {
  const affirmations: Record<SchemaType, string> = {
    hypervigilant: "I am safe in this moment. I can let my guard down.",
    perfectionist: "I am enough, exactly as I am right now.",
    people_pleaser: "My needs matter. I am allowed to take up space.",
    avoider: "I can handle my feelings. They won't overwhelm me.",
    self_critic: "I deserve the same kindness I give to others.",
  };
  return affirmations[schemaType];
}

/**
 * Get grounding exercise matched to schema
 */
export function getGroundingExercise(schemaType: SchemaType): {
  title: string;
  instruction: string;
  duration: string;
} {
  const exercises: Record<
    SchemaType,
    { title: string; instruction: string; duration: string }
  > = {
    hypervigilant: {
      title: "5-4-3-2-1 Grounding",
      instruction:
        "Name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, 1 you can taste.",
      duration: "2 min",
    },
    perfectionist: {
      title: "Good Enough Breath",
      instruction:
        "Take 3 deep breaths. With each exhale, silently say 'This is enough. I am enough.'",
      duration: "1 min",
    },
    people_pleaser: {
      title: "Body Check-In",
      instruction:
        "Close your eyes. Ask yourself: What do I need right now? Listen without judgment.",
      duration: "2 min",
    },
    avoider: {
      title: "Emotion Naming",
      instruction:
        "Notice any feeling present. Name it without trying to change it. 'I notice I feel...'",
      duration: "1 min",
    },
    self_critic: {
      title: "Hand on Heart",
      instruction:
        "Place your hand on your heart. Say: 'May I be kind to myself in this moment.'",
      duration: "1 min",
    },
  };
  return exercises[schemaType];
}
