/**
 * Daily Sessions Content
 *
 * Week 1: Structured onboarding (Days 1-7)
 * Week 2+: Rotating practices (handled by getOngoingSession)
 */

import type { SchemaType } from "./schemaResults";

export interface SessionExercise {
  type: "breathing" | "grounding" | "reflection" | "affirmation" | "body_scan";
  title: string;
  instruction: string;
  duration: string;
}

export interface DailySession {
  day: number;
  title: string;
  theme: string;
  affirmation: string | Record<SchemaType, string>;
  exercises: SessionExercise[];
}

/** Session with affirmation resolved to string (returned by getSessionContent) */
export interface ResolvedDailySession extends Omit<DailySession, 'affirmation'> {
  affirmation: string;
}

/**
 * Week 1: Structured Onboarding
 * Day 1 is handled by Onboarding page (SchemaReveal)
 */
export const WEEK_1_SESSIONS: DailySession[] = [
  {
    day: 2,
    title: "Building Awareness",
    theme: "Notice without judgment",
    affirmation: {
      hypervigilant: "I can observe my thoughts without getting lost in them.",
      perfectionist: "Noticing is enough. I don't need to fix anything right now.",
      people_pleaser: "My feelings are valid, even when they're uncomfortable.",
      avoider: "I can sit with discomfort for just this moment.",
      self_critic: "I notice my thoughts without believing every one.",
    },
    exercises: [
      {
        type: "breathing",
        title: "Box Breathing",
        instruction:
          "Breathe in for 4 counts, hold for 4, exhale for 4, hold for 4. Repeat 4 times.",
        duration: "2 min",
      },
      {
        type: "reflection",
        title: "Thought Observer",
        instruction:
          "For the next minute, watch your thoughts like clouds passing. Don't engage, just notice.",
        duration: "1 min",
      },
    ],
  },
  {
    day: 3,
    title: "Body Connection",
    theme: "Your body holds wisdom",
    affirmation: {
      hypervigilant: "My body can relax. I am safe right now.",
      perfectionist: "My body doesn't need to be perfect to deserve care.",
      people_pleaser: "I can listen to my body's needs without guilt.",
      avoider: "I can feel my body without being overwhelmed.",
      self_critic: "My body is doing its best. I can be gentle with it.",
    },
    exercises: [
      {
        type: "body_scan",
        title: "Quick Body Scan",
        instruction:
          "Starting from your head, slowly move attention down through your body. Notice any tension without trying to change it.",
        duration: "2 min",
      },
      {
        type: "grounding",
        title: "Feet on Floor",
        instruction:
          "Press your feet firmly into the floor. Feel the ground supporting you. You are here, now, safe.",
        duration: "1 min",
      },
    ],
  },
  {
    day: 4,
    title: "Emotional Weather",
    theme: "Emotions are information, not instructions",
    affirmation: {
      hypervigilant: "Feeling anxious doesn't mean danger is real.",
      perfectionist: "I can feel frustrated and still be okay.",
      people_pleaser: "I can feel angry without acting on it or pushing it away.",
      avoider: "This emotion will pass. I can ride the wave.",
      self_critic: "Feeling bad doesn't make me bad.",
    },
    exercises: [
      {
        type: "reflection",
        title: "Emotion Naming",
        instruction:
          "What emotion is present right now? Name it simply: 'I notice I feel...' No story, just the feeling.",
        duration: "1 min",
      },
      {
        type: "breathing",
        title: "Soothing Breath",
        instruction:
          "Inhale for 4 counts, exhale for 6 counts. The longer exhale activates your calm response.",
        duration: "2 min",
      },
    ],
  },
  {
    day: 5,
    title: "Self-Compassion",
    theme: "Treat yourself like someone you care about",
    affirmation: {
      hypervigilant: "I deserve rest, not just when I've earned it.",
      perfectionist: "I can be kind to myself even when I fall short.",
      people_pleaser: "Taking care of myself is not selfish.",
      avoider: "I can be gentle with myself for avoiding—it was protection.",
      self_critic: "I can speak to myself the way I'd speak to a friend.",
    },
    exercises: [
      {
        type: "affirmation",
        title: "Kind Words",
        instruction:
          "Place your hand on your heart. Say: 'This is hard. I'm doing my best. May I be kind to myself.'",
        duration: "1 min",
      },
      {
        type: "reflection",
        title: "Friend Perspective",
        instruction:
          "Think of something you've been hard on yourself about. What would a caring friend say to you?",
        duration: "2 min",
      },
    ],
  },
  {
    day: 6,
    title: "Breaking Patterns",
    theme: "Small shifts create big changes",
    affirmation: {
      hypervigilant: "I can choose a different response. I am not my anxiety.",
      perfectionist: "Done is better than perfect. Progress over perfection.",
      people_pleaser: "I can say no and still be a good person.",
      avoider: "I can take one small step. That's enough.",
      self_critic: "I can interrupt the critic. I don't have to listen.",
    },
    exercises: [
      {
        type: "grounding",
        title: "Pattern Interrupt",
        instruction:
          "When you notice an old pattern today, pause. Take 3 breaths. Then choose your response consciously.",
        duration: "1 min",
      },
      {
        type: "reflection",
        title: "One Small Shift",
        instruction:
          "What's one tiny thing you could do differently today? Not a big change—just a small experiment.",
        duration: "2 min",
      },
    ],
  },
  {
    day: 7,
    title: "Week One Complete",
    theme: "Celebrate showing up",
    affirmation: "I showed up for myself this week. That matters.",
    exercises: [
      {
        type: "reflection",
        title: "Week in Review",
        instruction:
          "What's one thing you noticed about yourself this week? What surprised you?",
        duration: "2 min",
      },
      {
        type: "affirmation",
        title: "Commitment Renewal",
        instruction:
          "Say aloud or silently: 'I commit to showing up for myself, one day at a time.'",
        duration: "1 min",
      },
    ],
  },
];

/**
 * Week 2+ Rotating Practices
 * These cycle through to prevent staleness
 */
export const ONGOING_SESSIONS: DailySession[] = [
  {
    day: 0, // Day number is dynamic
    title: "Morning Reset",
    theme: "Start fresh",
    affirmation: "Today is a new beginning. I can start again.",
    exercises: [
      {
        type: "breathing",
        title: "Energizing Breath",
        instruction:
          "Take 5 quick breaths through your nose, then one long exhale. Repeat 3 times.",
        duration: "1 min",
      },
      {
        type: "affirmation",
        title: "Intention Setting",
        instruction:
          "Set one simple intention for today. Not a to-do, but a way of being.",
        duration: "1 min",
      },
    ],
  },
  {
    day: 0,
    title: "Stress Release",
    theme: "Let go of tension",
    affirmation: "I can release what I'm carrying. I don't have to hold it all.",
    exercises: [
      {
        type: "body_scan",
        title: "Tension Release",
        instruction:
          "Tense your shoulders for 5 seconds, then release completely. Feel the difference.",
        duration: "1 min",
      },
      {
        type: "breathing",
        title: "Sighing Breath",
        instruction:
          "Inhale deeply, then exhale with an audible sigh. Let your whole body soften.",
        duration: "2 min",
      },
    ],
  },
  {
    day: 0,
    title: "Gratitude Moment",
    theme: "Notice what's good",
    affirmation: "There is good in this day, even if it's small.",
    exercises: [
      {
        type: "reflection",
        title: "Three Good Things",
        instruction:
          "Name three things you're grateful for today. They can be tiny. Really feel them.",
        duration: "2 min",
      },
      {
        type: "grounding",
        title: "Savor the Moment",
        instruction:
          "Look around. Find one beautiful or pleasant thing. Rest your attention there.",
        duration: "1 min",
      },
    ],
  },
  {
    day: 0,
    title: "Inner Calm",
    theme: "Return to center",
    affirmation: "Peace is available to me in this moment.",
    exercises: [
      {
        type: "breathing",
        title: "4-7-8 Breath",
        instruction:
          "Inhale for 4, hold for 7, exhale for 8. This activates deep relaxation.",
        duration: "2 min",
      },
      {
        type: "grounding",
        title: "Safe Place Visualization",
        instruction:
          "Close your eyes. Picture a place where you feel completely safe. Be there.",
        duration: "2 min",
      },
    ],
  },
  {
    day: 0,
    title: "Boundary Practice",
    theme: "Protect your energy",
    affirmation: "My boundaries keep me safe. I'm allowed to have them.",
    exercises: [
      {
        type: "reflection",
        title: "Energy Check",
        instruction:
          "What drained your energy recently? What filled it? Notice without judgment.",
        duration: "2 min",
      },
      {
        type: "affirmation",
        title: "Boundary Affirmation",
        instruction:
          "Say: 'I protect my peace. I can say no. My needs matter.'",
        duration: "1 min",
      },
    ],
  },
];

/**
 * Get session content for a given session number.
 * Returns session with affirmation resolved to a string.
 */
export function getSessionContent(
  sessionNumber: number,
  schemaType?: SchemaType
): ResolvedDailySession | null {
  // Day 1 is handled by Onboarding
  if (sessionNumber === 1) return null;

  // Days 2-7: Week 1 structured content
  if (sessionNumber >= 2 && sessionNumber <= 7) {
    const session = WEEK_1_SESSIONS.find((s) => s.day === sessionNumber);
    if (session) {
      // Personalize affirmation if schema-specific
      let affirmation: string;
      if (typeof session.affirmation === "object" && schemaType) {
        affirmation = session.affirmation[schemaType];
      } else {
        affirmation = session.affirmation as string;
      }
      return { ...session, affirmation };
    }
  }

  // Day 8+: Rotating ongoing sessions
  const ongoingIndex = (sessionNumber - 8) % ONGOING_SESSIONS.length;
  const session = ONGOING_SESSIONS[ongoingIndex];
  return { ...session, day: sessionNumber, affirmation: session.affirmation as string };
}

/**
 * Get total duration of a session's exercises
 */
export function getSessionDuration(session: DailySession): string {
  let totalMinutes = 0;
  for (const exercise of session.exercises) {
    const match = exercise.duration.match(/(\d+)/);
    if (match) {
      totalMinutes += parseInt(match[1], 10);
    }
  }
  return `${totalMinutes} min`;
}
