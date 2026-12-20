export type TrackId = 'javascript' | 'web' | 'algorithms';

export type LessonMode = 'js' | 'html';

export type AppView = 'home' | 'curriculum' | 'lesson' | 'quizzes' | 'playground' | 'progress';

export type WindowState = 'maximized' | 'windowed' | 'minimized';

export interface TestCase {
  id: string;
  label: string;
  /** JavaScript expression returning boolean or throwing when evaluated inside runner context (for JS) or DOM doc (for HTML) */
  check: string;
}

export interface LessonQuizItem {
  question: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  trackId: TrackId;
  order: number;
  title: string;
  durationMinutes: number;
  difficulty: 'Beginner' | 'Core' | 'Challenge';
  xp: number;
  mode: LessonMode;
  summary: string;
  concepts: {
    heading: string;
    body: string;
    example?: string;
  }[];
  instructions: string[];
  starterCode: string;
  solutionCode: string;
  hints: string[];
  tests: TestCase[];
  quickCheck: LessonQuizItem;
}

export interface Track {
  id: TrackId;
  title: string;
  shortTitle: string;
  description: string;
  level: string;
  image: string;
  accentColor: string;
}

export interface QuizQuestion {
  id: string;
  trackId: TrackId;
  question: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TestResult {
  id: string;
  label: string;
  passed: boolean;
  message?: string;
}

export interface RunResult {
  logs: { type: 'log' | 'warn' | 'error' | 'info'; text: string }[];
  error?: string;
  tests: TestResult[];
  allPassed: boolean;
  durationMs: number;
}

export interface QuizAttempt {
  quizId: string;
  title: string;
  score: number;
  total: number;
  percentage: number;
  completedAt: string;
}

export interface ProgressState {
  completedLessons: string[];
  lessonDrafts: Record<string, string>;
  lessonQuickChecks: string[];
  quizBestScores: Record<string, { score: number; total: number }>;
  quizHistory: QuizAttempt[];
  lastLessonId: string | null;
  activeDates: string[];
  totalXp: number;
  theme: 'light' | 'dark';
}
