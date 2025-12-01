// Mapping of chapter/section IDs to audio filenames
// Audio files should be placed in public/audio/

export const SECTION_AUDIO: Record<string, Record<string, string>> = {
  'introduction': {
    'understanding': 'understanding-self-productivity.m4a',
    'how-it-works': 'how-this-guide-works.m4a',
  },
  'part-1': {
    'positive-self-talk': 'power-of-positive-self-talk.m4a',
    'daily-affirmations': 'daily-affirmations.m4a',
    'gratitude': 'gratitude-and-self-appreciation.m4a',
  },
  'part-2': {
    'understanding': 'what-are-maladaptive-schemas.m4a',
    'identifying': 'identifying-your-own-schemas.m4a',
    'challenging': 'challenging-maladaptive-schemas.m4a',
  },
};

export const getAudioUrl = (chapterId: string, sectionId: string): string | undefined => {
  const chapterAudio = SECTION_AUDIO[chapterId];
  if (!chapterAudio) return undefined;
  
  const filename = chapterAudio[sectionId];
  if (!filename) return undefined;
  
  return `/audio/${filename}`;
};

