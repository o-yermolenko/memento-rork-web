/**
 * Interactive Chapters - Core learning content
 * Each chapter teaches one CBT concept with hands-on exercises
 */

export interface ChapterMeta {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  route: string;
  duration: string;
  /** localStorage key for completion status */
  storageKey: string;
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: "chapter-1-thought-reframe",
    number: 1,
    title: "Your First Insight",
    subtitle: "Thoughts aren't facts",
    description: "Learn to catch negative thoughts and transform them into something more realistic and helpful.",
    route: "/learn/1",
    duration: "5 min",
    storageKey: "chapter_progress_chapter-1-thought-reframe_completed",
  },
  {
    id: "chapter-2-cognitive-distortions",
    number: 2,
    title: "Mind Traps",
    subtitle: "Common thinking errors",
    description: "Identify the cognitive distortions that keep you stuck in unhelpful patterns.",
    route: "/learn/2",
    duration: "5 min",
    storageKey: "chapter_progress_chapter-2-cognitive-distortions_completed",
  },
  {
    id: "chapter-3-evidence-examination",
    number: 3,
    title: "Reality Check",
    subtitle: "Testing your thoughts",
    description: "Use evidence to challenge automatic negative thoughts and find balanced perspectives.",
    route: "/learn/3",
    duration: "5 min",
    storageKey: "chapter_progress_chapter-3-evidence-examination_completed",
  },
];

/** Check if a chapter is completed */
export function isChapterCompleted(chapter: ChapterMeta): boolean {
  try {
    return localStorage.getItem(chapter.storageKey) !== null;
  } catch {
    return false;
  }
}

/** Get completion date if available */
export function getChapterCompletionDate(chapter: ChapterMeta): Date | null {
  try {
    const saved = localStorage.getItem(chapter.storageKey);
    return saved ? new Date(saved) : null;
  } catch {
    return null;
  }
}

/** Count completed chapters */
export function getCompletedChapterCount(): number {
  return CHAPTERS.filter(isChapterCompleted).length;
}

/** Get the next incomplete chapter, or null if all completed */
export function getNextIncompleteChapter(): ChapterMeta | null {
  return CHAPTERS.find((ch) => !isChapterCompleted(ch)) ?? null;
}
