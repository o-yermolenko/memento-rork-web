import { useCallback, useEffect, useState } from 'react';
import { CURRICULUM } from '../constants/curriculum';

interface CompletedSections {
  [chapterId: string]: string[];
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

  const getChapterProgress = (chapterId: string): number => {
    const chapter = CURRICULUM.find(c => c.id === chapterId);
    if (!chapter || chapter.sections.length === 0) return 0;
    
    const completed = completedSections[chapterId] || [];
    return Math.round((completed.length / chapter.sections.length) * 100);
  };

  const getOverallProgress = (): number => {
    let totalSections = 0;
    let completedCount = 0;
    
    CURRICULUM.forEach(chapter => {
      if (chapter.sections.length > 0) {
        totalSections += chapter.sections.length;
        const completed = completedSections[chapter.id] || [];
        completedCount += completed.length;
      }
    });
    
    if (totalSections === 0) return 0;
    return Math.round((completedCount / totalSections) * 100);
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

