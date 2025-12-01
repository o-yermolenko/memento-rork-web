export interface DailyAffirmation {
  id: string;
  text: string;
  category: 'productivity' | 'mindfulness' | 'resilience' | 'compassion' | 'growth';
}

export interface DailyQuote {
  id: string;
  text: string;
  author: string;
  category: 'motivation' | 'wisdom' | 'mindfulness' | 'courage' | 'peace';
}

export interface PracticeItem {
  id: string;
  title: string;
  description: string;
  category: 'grounding' | 'breathing' | 'meditation' | 'journaling' | 'exercise';
  icon: string;
  duration?: string;
  chapterRef?: { chapterId: string; sectionId: string };
}

export const DAILY_AFFIRMATIONS: DailyAffirmation[] = [
  // Productivity
  {
    id: 'aff-1',
    text: 'I am capable of achieving my goals, one step at a time.',
    category: 'productivity',
  },
  {
    id: 'aff-2',
    text: 'I choose progress over perfection.',
    category: 'productivity',
  },
  {
    id: 'aff-3',
    text: 'My efforts today create my success tomorrow.',
    category: 'productivity',
  },
  {
    id: 'aff-4',
    text: 'I honor my commitments to myself.',
    category: 'productivity',
  },
  {
    id: 'aff-5',
    text: 'I have everything I need to accomplish what matters most.',
    category: 'productivity',
  },
  
  // Mindfulness
  {
    id: 'aff-6',
    text: 'I am present in this moment, exactly where I need to be.',
    category: 'mindfulness',
  },
  {
    id: 'aff-7',
    text: 'I choose awareness over reaction.',
    category: 'mindfulness',
  },
  {
    id: 'aff-8',
    text: 'My breath anchors me to the present.',
    category: 'mindfulness',
  },
  {
    id: 'aff-9',
    text: 'I observe my thoughts without judgment.',
    category: 'mindfulness',
  },
  {
    id: 'aff-10',
    text: 'Peace is available to me in this moment.',
    category: 'mindfulness',
  },
  
  // Resilience
  {
    id: 'aff-11',
    text: 'I am resilient and can handle whatever comes my way.',
    category: 'resilience',
  },
  {
    id: 'aff-12',
    text: 'Challenges are opportunities for growth.',
    category: 'resilience',
  },
  {
    id: 'aff-13',
    text: 'I bounce back from setbacks with wisdom and strength.',
    category: 'resilience',
  },
  {
    id: 'aff-14',
    text: 'My past does not define my future.',
    category: 'resilience',
  },
  {
    id: 'aff-15',
    text: 'I trust in my ability to adapt and thrive.',
    category: 'resilience',
  },
  
  // Compassion
  {
    id: 'aff-16',
    text: 'I treat myself with the same kindness I offer to others.',
    category: 'compassion',
  },
  {
    id: 'aff-17',
    text: 'I forgive myself for past mistakes and embrace growth.',
    category: 'compassion',
  },
  {
    id: 'aff-18',
    text: 'I am worthy of love, rest, and care.',
    category: 'compassion',
  },
  {
    id: 'aff-19',
    text: 'My imperfections make me human, not less worthy.',
    category: 'compassion',
  },
  {
    id: 'aff-20',
    text: 'I honor my needs and boundaries.',
    category: 'compassion',
  },
  
  // Growth
  {
    id: 'aff-21',
    text: 'I am constantly evolving into my best self.',
    category: 'growth',
  },
  {
    id: 'aff-22',
    text: 'Every day is an opportunity to learn something new.',
    category: 'growth',
  },
  {
    id: 'aff-23',
    text: 'I embrace discomfort as part of my growth.',
    category: 'growth',
  },
  {
    id: 'aff-24',
    text: 'I celebrate small wins on my journey.',
    category: 'growth',
  },
  {
    id: 'aff-25',
    text: 'My potential is limitless.',
    category: 'growth',
  },
];

export const DAILY_QUOTES: DailyQuote[] = [
  // Motivation
  {
    id: 'quote-1',
    text: 'The only way to do great work is to love what you do.',
    author: 'Steve Jobs',
    category: 'motivation',
  },
  {
    id: 'quote-2',
    text: 'Success is not final, failure is not fatal: it is the courage to continue that counts.',
    author: 'Winston Churchill',
    category: 'motivation',
  },
  {
    id: 'quote-3',
    text: 'The future belongs to those who believe in the beauty of their dreams.',
    author: 'Eleanor Roosevelt',
    category: 'motivation',
  },
  {
    id: 'quote-4',
    text: 'You are never too old to set another goal or to dream a new dream.',
    author: 'C.S. Lewis',
    category: 'motivation',
  },
  {
    id: 'quote-5',
    text: 'Don\'t watch the clock; do what it does. Keep going.',
    author: 'Sam Levenson',
    category: 'motivation',
  },
  
  // Wisdom
  {
    id: 'quote-6',
    text: 'The only true wisdom is in knowing you know nothing.',
    author: 'Socrates',
    category: 'wisdom',
  },
  {
    id: 'quote-7',
    text: 'We cannot solve our problems with the same thinking we used when we created them.',
    author: 'Albert Einstein',
    category: 'wisdom',
  },
  {
    id: 'quote-8',
    text: 'The greatest glory in living lies not in never falling, but in rising every time we fall.',
    author: 'Nelson Mandela',
    category: 'wisdom',
  },
  {
    id: 'quote-9',
    text: 'Life is 10% what happens to you and 90% how you react to it.',
    author: 'Charles R. Swindoll',
    category: 'wisdom',
  },
  {
    id: 'quote-10',
    text: 'In the middle of difficulty lies opportunity.',
    author: 'Albert Einstein',
    category: 'wisdom',
  },
  
  // Mindfulness
  {
    id: 'quote-11',
    text: 'The present moment is the only time over which we have dominion.',
    author: 'Thích Nhất Hạnh',
    category: 'mindfulness',
  },
  {
    id: 'quote-12',
    text: 'Mindfulness is a way of befriending ourselves and our experience.',
    author: 'Jon Kabat-Zinn',
    category: 'mindfulness',
  },
  {
    id: 'quote-13',
    text: 'Be where you are; otherwise you will miss your life.',
    author: 'Buddha',
    category: 'mindfulness',
  },
  {
    id: 'quote-14',
    text: 'The best way to capture moments is to pay attention.',
    author: 'Jon Kabat-Zinn',
    category: 'mindfulness',
  },
  {
    id: 'quote-15',
    text: 'Wherever you are, be all there.',
    author: 'Jim Elliot',
    category: 'mindfulness',
  },
  
  // Courage
  {
    id: 'quote-16',
    text: 'Courage is not the absence of fear, but rather the assessment that something else is more important than fear.',
    author: 'Franklin D. Roosevelt',
    category: 'courage',
  },
  {
    id: 'quote-17',
    text: 'You gain strength, courage, and confidence by every experience in which you really stop to look fear in the face.',
    author: 'Eleanor Roosevelt',
    category: 'courage',
  },
  {
    id: 'quote-18',
    text: 'It takes courage to grow up and become who you really are.',
    author: 'E.E. Cummings',
    category: 'courage',
  },
  {
    id: 'quote-19',
    text: 'Vulnerability is the birthplace of innovation, creativity and change.',
    author: 'Brené Brown',
    category: 'courage',
  },
  {
    id: 'quote-20',
    text: 'Do one thing every day that scares you.',
    author: 'Eleanor Roosevelt',
    category: 'courage',
  },
  
  // Peace
  {
    id: 'quote-21',
    text: 'Peace comes from within. Do not seek it without.',
    author: 'Buddha',
    category: 'peace',
  },
  {
    id: 'quote-22',
    text: 'The more tranquil a man becomes, the greater is his success, his influence, his power for good.',
    author: 'James Allen',
    category: 'peace',
  },
  {
    id: 'quote-23',
    text: 'Inner peace begins the moment you choose not to allow another person or event to control your emotions.',
    author: 'Pema Chödrön',
    category: 'peace',
  },
  {
    id: 'quote-24',
    text: 'Do not let the behavior of others destroy your inner peace.',
    author: 'Dalai Lama',
    category: 'peace',
  },
  {
    id: 'quote-25',
    text: 'Peace is the result of retraining your mind to process life as it is, rather than as you think it should be.',
    author: 'Wayne Dyer',
    category: 'peace',
  },
];

export const PRACTICE_LIBRARY: PracticeItem[] = [
  {
    id: 'practice-1',
    title: '5-4-3-2-1 Grounding',
    description: 'Engage all five senses to anchor yourself in the present moment',
    category: 'grounding',
    icon: '⚓',
    duration: '5 min',
    chapterRef: { chapterId: 'part-4', sectionId: 'introduction' },
  },
  {
    id: 'practice-2',
    title: 'Feet on the Floor',
    description: 'Use the stability of the ground to reconnect with your body',
    category: 'grounding',
    icon: '👣',
    duration: '2 min',
    chapterRef: { chapterId: 'part-4', sectionId: 'introduction' },
  },
  {
    id: 'practice-3',
    title: 'Temperature Shock',
    description: 'Use cold water or ice to immediately shift your nervous system',
    category: 'grounding',
    icon: '❄️',
    duration: '1 min',
    chapterRef: { chapterId: 'part-4', sectionId: 'introduction' },
  },
  {
    id: 'practice-4',
    title: 'Butterfly Hug',
    description: 'Bilateral stimulation technique to calm the nervous system',
    category: 'grounding',
    icon: '🦋',
    duration: '3 min',
    chapterRef: { chapterId: 'part-4', sectionId: 'introduction' },
  },
  {
    id: 'practice-5',
    title: 'Box Breathing',
    description: 'Breathe in a 4-4-4-4 pattern to calm your mind and body',
    category: 'breathing',
    icon: '📦',
    duration: '5 min',
    chapterRef: { chapterId: 'part-5', sectionId: 'breathwork' },
  },
  {
    id: 'practice-6',
    title: '4-7-8 Breathing',
    description: 'Relaxation breathing technique for stress and sleep',
    category: 'breathing',
    icon: '🌙',
    duration: '3 min',
    chapterRef: { chapterId: 'part-5', sectionId: 'breathwork' },
  },
  {
    id: 'practice-7',
    title: 'Energizing Breath',
    description: 'Quick breathwork practice to boost energy and alertness',
    category: 'breathing',
    icon: '⚡',
    duration: '2 min',
    chapterRef: { chapterId: 'part-5', sectionId: 'breathwork' },
  },
  {
    id: 'practice-8',
    title: 'Body Scan Meditation',
    description: 'Progressive awareness meditation through your entire body',
    category: 'meditation',
    icon: '🧘',
    duration: '10 min',
    chapterRef: { chapterId: 'part-5', sectionId: 'meditation' },
  },
  {
    id: 'practice-9',
    title: 'Loving-Kindness Meditation',
    description: 'Cultivate compassion for yourself and others',
    category: 'meditation',
    icon: '💝',
    duration: '8 min',
    chapterRef: { chapterId: 'part-5', sectionId: 'meditation' },
  },
  {
    id: 'practice-10',
    title: 'Mindful Breathing',
    description: 'Simple awareness of breath meditation',
    category: 'meditation',
    icon: '🌬️',
    duration: '5 min',
    chapterRef: { chapterId: 'part-5', sectionId: 'meditation' },
  },
  {
    id: 'practice-11',
    title: 'Gratitude Journaling',
    description: 'Reflect on what you\'re grateful for today',
    category: 'journaling',
    icon: '🙏',
    duration: '5 min',
    chapterRef: { chapterId: 'part-1', sectionId: 'gratitude' },
  },
  {
    id: 'practice-12',
    title: 'Schema Identification',
    description: 'Identify and reflect on your core belief patterns',
    category: 'journaling',
    icon: '🔍',
    duration: '10 min',
    chapterRef: { chapterId: 'part-2', sectionId: 'identifying' },
  },
  {
    id: 'practice-13',
    title: 'Self-Compassion Break',
    description: 'Practice kindness toward yourself in difficult moments',
    category: 'exercise',
    icon: '💚',
    duration: '3 min',
    chapterRef: { chapterId: 'part-3', sectionId: 'self-forgiveness' },
  },
  {
    id: 'practice-14',
    title: 'Boundary Setting Exercise',
    description: 'Reflect on and strengthen your personal boundaries',
    category: 'exercise',
    icon: '🛡️',
    duration: '8 min',
    chapterRef: { chapterId: 'part-3', sectionId: 'boundaries' },
  },
  {
    id: 'practice-15',
    title: 'Progressive Muscle Relaxation',
    description: 'Tense and release muscle groups to release physical tension',
    category: 'grounding',
    icon: '💪',
    duration: '10 min',
    chapterRef: { chapterId: 'part-4', sectionId: 'introduction' },
  },
];

export const MOOD_OPTIONS = [
  { id: 'amazing', emoji: '🤩', label: 'Amazing', color: '#10B981' },
  { id: 'good', emoji: '😊', label: 'Good', color: '#3B82F6' },
  { id: 'okay', emoji: '😐', label: 'Okay', color: '#F59E0B' },
  { id: 'struggling', emoji: '😔', label: 'Struggling', color: '#EF4444' },
  { id: 'overwhelmed', emoji: '😰', label: 'Overwhelmed', color: '#DC2626' },
];

// Helper function to get daily content based on day of year
export const getDailyAffirmation = (): DailyAffirmation => {
  const dayOfYear = Math.floor(
    (new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
  );
  const index = dayOfYear % DAILY_AFFIRMATIONS.length;
  return DAILY_AFFIRMATIONS[index];
};

export const getDailyQuote = (): DailyQuote => {
  const dayOfYear = Math.floor(
    (new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
  );
  const index = dayOfYear % DAILY_QUOTES.length;
  return DAILY_QUOTES[index];
};

