import { useCallback, useEffect, useState } from 'react';
import { CURRICULUM } from '../constants/curriculum';

interface CompletedSections {
  [chapterId: string]: string[];
}

// Generic localStorage hook
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error loading ${key} from localStorage:`, error);
      return initialValue;
    }
  });

  const setValue = (value: T) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error saving ${key} to localStorage:`, error);
    }
  };

  return [storedValue, setValue];
}

export function useLocalProgress() {
  const [completedSections, setCompletedSections] = useState<CompletedSections>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    try {
      const stored = localStorage.getItem('mementa-completed-sections');
      if (stored) {
        setCompletedSections(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading progress:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const markSectionComplete = async (chapterId: string, sectionId: string) => {
    try {
      const chapterCompleted = completedSections[chapterId] || [];
      if (!chapterCompleted.includes(sectionId)) {
        const newCompleted = {
          ...completedSections,
          [chapterId]: [...chapterCompleted, sectionId],
        };
        setCompletedSections(newCompleted);
        localStorage.setItem('mementa-completed-sections', JSON.stringify(newCompleted));
      }
    } catch (error) {
      console.error('Error marking section complete:', error);
    }
  };

  const unmarkSectionComplete = async (chapterId: string, sectionId: string) => {
    try {
      const chapterCompleted = completedSections[chapterId] || [];
      if (chapterCompleted.includes(sectionId)) {
        const newCompleted = {
          ...completedSections,
          [chapterId]: chapterCompleted.filter(id => id !== sectionId),
        };
        setCompletedSections(newCompleted);
        localStorage.setItem('mementa-completed-sections', JSON.stringify(newCompleted));
      }
    } catch (error) {
      console.error('Error unmarking section complete:', error);
    }
  };

  const getChapterProgress = (chapterId: string): number => {
    const chapter = CURRICULUM.find(c => c.id === chapterId);
    if (!chapter || chapter.sections.length === 0) return 0;
    
    const completed = completedSections[chapterId] || [];
    // Only count sections that still exist in the curriculum
    const validCompleted = completed.filter(sectionId => 
      chapter.sections.some(s => s.id === sectionId)
    );
    const progress = Math.round((validCompleted.length / chapter.sections.length) * 100);
    return Math.min(progress, 100); // Cap at 100%
  };

  const getOverallProgress = (): number => {
    let totalSections = 0;
    let completedCount = 0;
    
    CURRICULUM.forEach(chapter => {
      if (chapter.sections.length > 0) {
        totalSections += chapter.sections.length;
        const completed = completedSections[chapter.id] || [];
        // Only count sections that still exist in the curriculum
        const validCompleted = completed.filter(sectionId => 
          chapter.sections.some(s => s.id === sectionId)
        );
        completedCount += validCompleted.length;
      }
    });
    
    if (totalSections === 0) return 0;
    const progress = Math.round((completedCount / totalSections) * 100);
    return Math.min(progress, 100); // Cap at 100%
  };

  const isSectionCompleted = (chapterId: string, sectionId: string): boolean => {
    const completed = completedSections[chapterId] || [];
    return completed.includes(sectionId);
  };

  const getNextIncompleteSection = (): { chapterId: string; sectionId: string } | null => {
    for (const chapter of CURRICULUM) {
      if (chapter.sections.length === 0) continue;
      
      const completed = completedSections[chapter.id] || [];
      
      for (const section of chapter.sections) {
        if (!completed.includes(section.id)) {
          return { chapterId: chapter.id, sectionId: section.id };
        }
      }
    }
    
    return null;
  };

  return {
    progress: completedSections,
    isLoading,
    markSectionComplete,
    unmarkSectionComplete,
    getChapterProgress,
    getOverallProgress,
    isSectionCompleted,
    getNextIncompleteSection,
  };
}

export function useLocalNotes(chapterId: string, sectionId?: string) {
  const [notes, setNotes] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  const key = `mementa-notes-${chapterId}${sectionId ? `-${sectionId}` : ''}`;

  const loadNotes = useCallback(async () => {
    try {
      const stored = localStorage.getItem(key);
      if (stored) {
        setNotes(stored);
      }
    } catch (error) {
      console.error('Error loading notes:', error);
    } finally {
      setIsLoading(false);
    }
  }, [key]);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const saveNotes = async (value: string) => {
    try {
      setNotes(value);
      localStorage.setItem(key, value);
      setLastSaved(new Date());
      return true;
    } catch (error) {
      console.error('Error saving notes:', error);
      return false;
    }
  };

  const clearNotes = async () => {
    try {
      setNotes('');
      localStorage.removeItem(key);
      setLastSaved(null);
      return true;
    } catch (error) {
      console.error('Error clearing notes:', error);
      return false;
    }
  };

  return { notes, isLoading, lastSaved, saveNotes, clearNotes, setNotes };
}

export interface ThoughtEntry {
  id: string;
  originalThought: string;
  challengeEvidence: string;
  reframedThought: string;
  createdAt: string;
}

export function useThoughtEntries() {
  const [entries, setEntries] = useState<ThoughtEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    try {
      const stored = localStorage.getItem('mementa-thought-entries');
      if (stored) {
        setEntries(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading thought entries:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addEntry = async (
    originalThought: string,
    challengeEvidence: string,
    reframedThought: string
  ) => {
    try {
      const newEntry: ThoughtEntry = {
        id: Date.now().toString(),
        originalThought,
        challengeEvidence,
        reframedThought,
        createdAt: new Date().toISOString(),
      };
      const newEntries = [newEntry, ...entries];
      setEntries(newEntries);
      localStorage.setItem(
        'mementa-thought-entries',
        JSON.stringify(newEntries)
      );
      return true;
    } catch (error) {
      console.error('Error adding thought entry:', error);
      return false;
    }
  };

  const deleteEntry = async (id: string) => {
    try {
      const newEntries = entries.filter((entry) => entry.id !== id);
      setEntries(newEntries);
      localStorage.setItem(
        'mementa-thought-entries',
        JSON.stringify(newEntries)
      );
      return true;
    } catch (error) {
      console.error('Error deleting thought entry:', error);
      return false;
    }
  };

  return { entries, isLoading, addEntry, deleteEntry };
}

export interface AffirmationEntry {
  id: string;
  affirmation: string;
  date: string;
  createdAt: string;
}

export function useAffirmations() {
  const [entries, setEntries] = useState<AffirmationEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    try {
      const stored = localStorage.getItem('mementa-affirmation-entries');
      if (stored) {
        setEntries(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading affirmations:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addEntry = async (affirmation: string) => {
    try {
      const newEntry: AffirmationEntry = {
        id: Date.now().toString(),
        affirmation,
        date: new Date().toLocaleDateString(),
        createdAt: new Date().toISOString(),
      };
      const newEntries = [newEntry, ...entries];
      setEntries(newEntries);
      localStorage.setItem(
        'mementa-affirmation-entries',
        JSON.stringify(newEntries)
      );
      return true;
    } catch (error) {
      console.error('Error adding affirmation:', error);
      return false;
    }
  };

  const deleteEntry = async (id: string) => {
    try {
      const newEntries = entries.filter((entry) => entry.id !== id);
      setEntries(newEntries);
      localStorage.setItem(
        'mementa-affirmation-entries',
        JSON.stringify(newEntries)
      );
      return true;
    } catch (error) {
      console.error('Error deleting affirmation:', error);
      return false;
    }
  };

  return { entries, isLoading, addEntry, deleteEntry };
}

