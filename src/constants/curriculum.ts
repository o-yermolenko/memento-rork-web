export interface Section {
  id: string;
  title: string;
  description?: string;
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  sections: Section[];
}

export const CURRICULUM: Chapter[] = [
  {
    id: 'introduction',
    title: 'Introduction',
    description: 'Welcome to Your Mental Wellness Journey',
    icon: 'Sparkles',
    color: '#D97757',
    sections: [
      {
        id: 'understanding',
        title: 'Understanding Self-Productivity and Its Importance',
        description: 'Discover what self-productivity really means',
      },
      {
        id: 'how-it-works',
        title: 'How This Guide Works',
        description: 'Learn how to get the most from this program',
      },
    ],
  },
  {
    id: 'part-1',
    title: 'Building a Productive Mindset',
    description: 'Learn to reshape your thoughts and build positive mental patterns',
    icon: 'Brain',
    color: '#B85A3A',
    sections: [
      {
        id: 'positive-self-talk',
        title: 'The Power of Positive Self-Talk',
        description: 'Transform your inner dialogue',
      },
      {
        id: 'daily-affirmations',
        title: 'Daily Affirmations for Productivity',
        description: 'Build powerful daily habits',
      },
      {
        id: 'gratitude',
        title: 'Gratitude and Self-Appreciation',
        description: 'Cultivate appreciation and positivity',
      },
    ],
  },
  {
    id: 'part-2',
    title: 'Understanding Maladaptive Schemas',
    description: 'Identify and challenge limiting beliefs',
    icon: 'Lightbulb',
    color: '#9A8B7A',
    sections: [
      {
        id: 'understanding',
        title: 'What Are Maladaptive Schemas?',
        description: 'Learn about core belief patterns',
      },
      {
        id: 'identifying',
        title: 'Identifying Your Own Schemas',
        description: 'Discover your personal patterns',
      },
      {
        id: 'challenging',
        title: 'Challenging Maladaptive Schemas',
        description: 'Break free from limiting beliefs',
      },
    ],
  },
  {
    id: 'part-3',
    title: 'Building Resilience',
    description: 'Develop strength through self-compassion and boundaries',
    icon: 'Shield',
    color: '#C8A882',
    sections: [
      {
        id: 'boundaries',
        title: 'Setting Healthy Boundaries',
        description: 'Protect your energy and well-being',
      },
      {
        id: 'self-sabotage',
        title: 'Understanding Self-Sabotage',
        description: 'Recognize and overcome destructive patterns',
      },
      {
        id: 'self-forgiveness',
        title: 'Self-Forgiveness and Compassion',
        description: 'Practice kindness toward yourself',
      },
    ],
  },
  {
    id: 'part-4',
    title: 'Grounding Techniques',
    description: 'Master techniques to stay present and regulated',
    icon: 'Anchor',
    color: '#A89968',
    sections: [
      {
        id: 'introduction',
        title: 'What Are Grounding Techniques?',
        description: 'Learn the foundations of grounding',
      },
      {
        id: 'mental',
        title: 'Mental Grounding Techniques',
        description: 'Techniques for mental clarity',
      },
      {
        id: 'emotional',
        title: 'Emotional Grounding Techniques',
        description: 'Manage overwhelming emotions',
      },
      {
        id: 'emotional-regulation',
        title: 'Emotional Self-Regulation',
        description: 'Build lasting emotional balance',
      },
    ],
  },
  {
    id: 'part-5',
    title: 'Habit Formation & Mindfulness',
    description: 'Build lasting habits and mindful awareness',
    icon: 'RefreshCw',
    color: '#D4A574',
    sections: [
      {
        id: 'habit-formation',
        title: 'The Science of Habit Formation',
        description: 'Understand how habits work',
      },
      {
        id: 'meditation',
        title: 'Meditation & Mindfulness',
        description: 'Develop a meditation practice',
      },
      {
        id: 'breathwork',
        title: 'Breathwork for Energy',
        description: 'Harness the power of breath',
      },
      {
        id: 'rituals',
        title: 'Rituals & Time Management',
        description: 'Create meaningful daily rituals',
      },
    ],
  },
  {
    id: 'part-6',
    title: 'Productivity & Focus',
    description: 'Optimize your focus and minimize distractions',
    icon: 'Target',
    color: '#8C7A6B',
    sections: [
      {
        id: 'strategies',
        title: 'Productivity Strategies',
        description: 'Evidence-based productivity methods',
      },
      {
        id: 'practices',
        title: 'Productivity Practices',
        description: 'Build effective work habits',
      },
      {
        id: 'minimalism',
        title: 'Minimalism & Mental Clarity',
        description: 'Simplify for better focus',
      },
      {
        id: 'digital-detox',
        title: 'Digital Detox & Focus Enhancement',
        description: 'Reclaim your attention',
      },
    ],
  },
  {
    id: 'part-7',
    title: 'Goal Setting & Action Planning',
    description: 'Set meaningful goals and create your action plan',
    icon: 'Flag',
    color: '#B8926E',
    sections: [
      {
        id: 'meaningful-goals',
        title: 'Setting Meaningful Goals',
        description: 'Define what truly matters',
      },
      {
        id: 'action-plan',
        title: 'Your Productivity Action Plan',
        description: 'Create a personalized roadmap',
      },
      {
        id: 'reflections',
        title: 'Final Reflections',
        description: 'Reflect on your journey',
      },
    ],
  },
  {
    id: 'conclusion',
    title: 'Conclusion',
    description: 'Your journey continues',
    icon: 'Heart',
    color: '#D97757',
    sections: [
      {
        id: 'summary',
        title: 'Journey Summary',
        description: 'Celebrate your progress',
      },
      {
        id: 'next-steps',
        title: 'Your Next Steps',
        description: 'Continue your growth',
      },
    ],
  },
];

export const getChapterById = (id: string): Chapter | undefined => {
  return CURRICULUM.find((chapter) => chapter.id === id);
};

export const getSectionById = (
  chapterId: string,
  sectionId: string
): Section | undefined => {
  const chapter = getChapterById(chapterId);
  return chapter?.sections.find((section) => section.id === sectionId);
};

export const getNextSection = (
  chapterId: string,
  sectionId?: string
): { chapterId: string; sectionId?: string } | null => {
  const chapter = getChapterById(chapterId);
  if (!chapter) return null;

  if (chapter.sections.length === 0) {
    const currentIndex = CURRICULUM.findIndex((c) => c.id === chapterId);
    if (currentIndex < CURRICULUM.length - 1) {
      const nextChapter = CURRICULUM[currentIndex + 1];
      return {
        chapterId: nextChapter.id,
        sectionId: nextChapter.sections[0]?.id,
      };
    }
    return null;
  }

  if (!sectionId) {
    return { chapterId, sectionId: chapter.sections[0].id };
  }

  const currentSectionIndex = chapter.sections.findIndex(
    (s) => s.id === sectionId
  );

  if (currentSectionIndex < chapter.sections.length - 1) {
    return { chapterId, sectionId: chapter.sections[currentSectionIndex + 1].id };
  }

  const currentChapterIndex = CURRICULUM.findIndex((c) => c.id === chapterId);
  if (currentChapterIndex < CURRICULUM.length - 1) {
    const nextChapter = CURRICULUM[currentChapterIndex + 1];
    return {
      chapterId: nextChapter.id,
      sectionId: nextChapter.sections[0]?.id,
    };
  }

  return null;
};

export const getPreviousSection = (
  chapterId: string,
  sectionId?: string
): { chapterId: string; sectionId?: string } | null => {
  const chapter = getChapterById(chapterId);
  if (!chapter) return null;

  if (!sectionId || chapter.sections.length === 0) {
    return null;
  }

  const currentSectionIndex = chapter.sections.findIndex(
    (s) => s.id === sectionId
  );

  if (currentSectionIndex > 0) {
    return { chapterId, sectionId: chapter.sections[currentSectionIndex - 1].id };
  }

  const currentChapterIndex = CURRICULUM.findIndex((c) => c.id === chapterId);
  if (currentChapterIndex > 0) {
    const previousChapter = CURRICULUM[currentChapterIndex - 1];
    if (previousChapter.sections.length > 0) {
      return {
        chapterId: previousChapter.id,
        sectionId: previousChapter.sections[previousChapter.sections.length - 1].id,
      };
    }
    return { chapterId: previousChapter.id };
  }

  return null;
};

