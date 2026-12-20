import { ProgressState } from '../types';

const STORAGE_KEY = 'codedesk_progress_v1';

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createInitialProgress(): ProgressState {
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;

  return {
    completedLessons: [],
    lessonDrafts: {},
    lessonQuickChecks: [],
    quizBestScores: {},
    quizHistory: [],
    lastLessonId: 'js-first-output',
    activeDates: [],
    totalXp: 0,
    theme: prefersDark ? 'dark' : 'light',
  };
}

export function loadProgress(): ProgressState {
  if (typeof window === 'undefined') {
    return createInitialProgress();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      ...createInitialProgress(),
      ...parsed,
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      lessonDrafts: parsed.lessonDrafts && typeof parsed.lessonDrafts === 'object' ? parsed.lessonDrafts : {},
      lessonQuickChecks: Array.isArray(parsed.lessonQuickChecks) ? parsed.lessonQuickChecks : [],
      quizBestScores:
        parsed.quizBestScores && typeof parsed.quizBestScores === 'object' ? parsed.quizBestScores : {},
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
      activeDates: Array.isArray(parsed.activeDates) ? parsed.activeDates : [],
      totalXp: typeof parsed.totalXp === 'number' ? parsed.totalXp : 0,
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(state: ProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function calculateStreak(activeDates: string[]): number {
  if (activeDates.length === 0) return 0;
  const set = new Set(activeDates);
  const cursor = new Date();
  let streak = 0;

  const format = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  // Allow streak to continue if user hasn't completed today yet but was active yesterday
  if (!set.has(format(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!set.has(format(cursor))) return 0;
  }

  while (set.has(format(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function withTodayActive(dates: string[]): string[] {
  const today = getTodayKey();
  return dates.includes(today) ? dates : [...dates, today];
}
