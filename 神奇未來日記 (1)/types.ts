export interface DiaryEntry {
  id: string;
  date: string; // ISO string
  gratitudeText: string;
  manifestationText: string;
  aiReflection?: string;
  mood: number; // 1-5
}

export interface UserStats {
  currentStreak: number;
  totalEntries: number;
  lastEntryDate: string | null;
}

export enum AppView {
  WRITE = 'WRITE',
  HISTORY = 'HISTORY',
  STATS = 'STATS'
}

export const MOOD_EMOJIS: Record<number, string> = {
  1: '😔',
  2: '😕',
  3: '😐',
  4: '🙂',
  5: '✨',
};