import { useEffect, useMemo, useState } from 'react';
import { AppView, Lesson, ProgressState, TrackId, WindowState } from './types';
import {
  DESKTOP_WALLPAPER_URL,
  LESSONS,
  getLessonById,
} from './data/curriculum';
import {
  calculateStreak,
  createInitialProgress,
  loadProgress,
  saveProgress,
  withTodayActive,
} from './utils/storage';
import { TitleBar } from './components/TitleBar';
import { Sidebar } from './components/Sidebar';
import { HomeView } from './components/HomeView';
import { CurriculumView } from './components/CurriculumView';
import { LessonWorkspace } from './components/LessonWorkspace';
import { QuizzesView } from './components/QuizzesView';
import { PlaygroundView } from './components/PlaygroundView';
import { ProgressView } from './components/ProgressView';
import { ShortcutsModal } from './components/ShortcutsModal';
import { TaskbarDock } from './components/TaskbarDock';
import { OfflineBanner } from './components/OfflineBanner';

export default function App() {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [activeView, setActiveView] = useState<AppView>('home');
  const [activeTrackFilter, setActiveTrackFilter] = useState<TrackId | 'all'>('all');
  const [activeLessonId, setActiveLessonId] = useState<string>(
    () => progress.lastLessonId || LESSONS[0].id
  );
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 900 : true
  );
  const [windowState, setWindowState] = useState<WindowState>('maximized');
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  // Sync Tailwind v4 class-based dark mode with root <html> element
  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.theme]);

  // Persist learner progress locally on every change
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && shortcutsOpen) {
        setShortcutsOpen(false);
        return;
      }
      const inInput =
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement;
      if (!inInput && e.key === '?') {
        e.preventDefault();
        setShortcutsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shortcutsOpen]);

  const streakDays = useMemo(
    () => calculateStreak(progress.activeDates),
    [progress.activeDates]
  );

  const activeLesson: Lesson =
    getLessonById(activeLessonId) || LESSONS[0];

  const sectionLabel = useMemo(() => {
    switch (activeView) {
      case 'home':
        return 'Home';
      case 'curriculum':
        return 'Curriculum';
      case 'lesson':
        return activeLesson.title;
      case 'quizzes':
        return 'Quizzes';
      case 'playground':
        return 'Playground';
      case 'progress':
        return 'Progress';
    }
  }, [activeView, activeLesson.title]);

  const handleOpenLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setActiveView('lesson');
    setProgress((prev) => ({
      ...prev,
      lastLessonId: lessonId,
    }));
    if (window.innerWidth < 900) {
      setSidebarOpen(false);
    }
  };

  const handleOpenTrack = (trackId: TrackId) => {
    setActiveTrackFilter(trackId);
    setActiveView('curriculum');
    if (window.innerWidth < 900) {
      setSidebarOpen(false);
    }
  };

  const handleNavigate = (view: AppView) => {
    setActiveView(view);
    if (window.innerWidth < 900) {
      setSidebarOpen(false);
    }
  };

  const handleChangeDraft = (lessonId: string, code: string) => {
    setProgress((prev) => ({
      ...prev,
      lessonDrafts: {
        ...prev.lessonDrafts,
        [lessonId]: code,
      },
    }));
  };

  const handleCompleteLesson = (lesson: Lesson) => {
    setProgress((prev) => {
      const alreadyDone = prev.completedLessons.includes(lesson.id);
      return {
        ...prev,
        completedLessons: alreadyDone
          ? prev.completedLessons
          : [...prev.completedLessons, lesson.id],
        totalXp: alreadyDone ? prev.totalXp : prev.totalXp + lesson.xp,
        activeDates: withTodayActive(prev.activeDates),
        lastLessonId: lesson.id,
      };
    });
  };

  const handleCompleteQuickCheck = (lessonId: string) => {
    setProgress((prev) => {
      const alreadyDone = prev.lessonQuickChecks.includes(lessonId);
      if (alreadyDone) return prev;
      return {
        ...prev,
        lessonQuickChecks: [...prev.lessonQuickChecks, lessonId],
        totalXp: prev.totalXp + 15,
        activeDates: withTodayActive(prev.activeDates),
      };
    });
  };

  const handleRecordQuizResult = (
    quizId: string,
    title: string,
    score: number,
    total: number
  ) => {
    const percentage = Math.round((score / Math.max(1, total)) * 100);
    setProgress((prev) => {
      const existingBest = prev.quizBestScores[quizId];
      const shouldUpdateBest = !existingBest || score > existingBest.score;
      const earnedXp = score * 10;

      return {
        ...prev,
        quizBestScores: shouldUpdateBest
          ? {
              ...prev.quizBestScores,
              [quizId]: { score, total },
            }
          : prev.quizBestScores,
        quizHistory: [
          {
            quizId,
            title,
            score,
            total,
            percentage,
            completedAt: new Date().toISOString(),
          },
          ...prev.quizHistory,
        ].slice(0, 20),
        totalXp: prev.totalXp + earnedXp,
        activeDates: withTodayActive(prev.activeDates),
      };
    });
  };

  const handleToggleTheme = () => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const handleResetAllProgress = () => {
    setProgress((prev) => ({
      ...createInitialProgress(),
      theme: prev.theme,
    }));
    setActiveLessonId(LESSONS[0].id);
  };

  const isWindowed = windowState === 'windowed';
  const isMinimized = windowState === 'minimized';

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#DCE4EE] dark:bg-[#0F131A]">
      {/* Desktop Wallpaper Backdrop (visible when windowed or minimized) */}
      {(isWindowed || isMinimized) && (
        <img
          src={DESKTOP_WALLPAPER_URL}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="fixed inset-0 w-full h-full object-cover select-none pointer-events-none"
        />
      )}

      {/* Subtle scrim on wallpaper in dark mode */}
      {(isWindowed || isMinimized) && (
        <div
          aria-hidden="true"
          className="fixed inset-0 bg-white/10 dark:bg-black/45 pointer-events-none"
        />
      )}

      {/* Desktop Shortcut when Minimized */}
      {isMinimized && (
        <div className="relative z-10 h-full pb-12 p-8 flex flex-col items-start">
          <button
            type="button"
            onClick={() => setWindowState('maximized')}
            className="group w-24 p-2.5 rounded-lg flex flex-col items-center gap-1.5 hover:bg-white/35 dark:hover:bg-white/12 transition-colors focus-visible:outline-2 focus-visible:outline-[#0067C0]"
          >
            <svg
              width="44"
              height="44"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="drop-shadow-md"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" fill="#0067C0" />
              <path
                d="M9.5 8.5L6.5 12L9.5 15.5M14.5 8.5L17.5 12L14.5 15.5M12.8 7.5L11.2 16.5"
                stroke="white"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-xs font-medium text-[#111827] dark:text-white drop-shadow-sm">
              CodeDesk
            </span>
          </button>
        </div>
      )}

      {/* Main Application Window */}
      {!isMinimized && (
        <div
          className={`relative z-20 flex flex-col overflow-hidden bg-[#F8FAFC] dark:bg-[#17191E] animate-window-enter ${
            isWindowed
              ? 'mx-auto mt-5 w-[calc(100vw-48px)] max-w-[1380px] h-[calc(100vh-88px)] rounded-xl border border-[#C6D0DE] dark:border-[#374151] shadow-[0_24px_60px_rgba(15,23,42,0.22)]'
              : 'h-screen w-screen'
          }`}
        >
          <TitleBar
            sectionLabel={sectionLabel}
            theme={progress.theme}
            windowState={windowState}
            sidebarOpen={sidebarOpen}
            onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
            onToggleTheme={handleToggleTheme}
            onOpenShortcuts={() => setShortcutsOpen(true)}
            onMinimize={() => setWindowState('minimized')}
            onToggleMaximize={() =>
              setWindowState((prev) =>
                prev === 'maximized' ? 'windowed' : 'maximized'
              )
            }
            onCloseToDesktop={() => setWindowState('minimized')}
          />

          <div className="flex-1 min-h-0 flex overflow-hidden">
            <Sidebar
              open={sidebarOpen}
              activeView={activeView}
              activeTrackFilter={activeTrackFilter}
              completedLessons={progress.completedLessons}
              totalXp={progress.totalXp}
              streakDays={streakDays}
              onNavigate={handleNavigate}
              onSelectTrack={handleOpenTrack}
            />

            <main className="flex-1 min-w-0 h-full overflow-hidden">
              {activeView === 'home' && (
                <HomeView
                  completedLessons={progress.completedLessons}
                  lastLessonId={progress.lastLessonId}
                  totalXp={progress.totalXp}
                  streakDays={streakDays}
                  quizBestScores={progress.quizBestScores}
                  onOpenLesson={handleOpenLesson}
                  onOpenTrack={handleOpenTrack}
                  onNavigate={handleNavigate}
                />
              )}

              {activeView === 'curriculum' && (
                <CurriculumView
                  activeTrackFilter={activeTrackFilter}
                  completedLessons={progress.completedLessons}
                  onChangeTrackFilter={setActiveTrackFilter}
                  onOpenLesson={handleOpenLesson}
                />
              )}

              {activeView === 'lesson' && (
                <LessonWorkspace
                  lesson={activeLesson}
                  draftCode={
                    progress.lessonDrafts[activeLesson.id] ??
                    activeLesson.starterCode
                  }
                  isCompleted={progress.completedLessons.includes(activeLesson.id)}
                  quickCheckCompleted={progress.lessonQuickChecks.includes(
                    activeLesson.id
                  )}
                  onChangeDraft={handleChangeDraft}
                  onCompleteLesson={handleCompleteLesson}
                  onCompleteQuickCheck={handleCompleteQuickCheck}
                  onOpenLesson={handleOpenLesson}
                  onBackToCurriculum={() => setActiveView('curriculum')}
                />
              )}

              {activeView === 'quizzes' && (
                <QuizzesView
                  quizBestScores={progress.quizBestScores}
                  onRecordQuizResult={handleRecordQuizResult}
                />
              )}

              {activeView === 'playground' && <PlaygroundView />}

              {activeView === 'progress' && (
                <ProgressView
                  completedLessons={progress.completedLessons}
                  quizHistory={progress.quizHistory}
                  totalXp={progress.totalXp}
                  streakDays={streakDays}
                  onResetAllProgress={handleResetAllProgress}
                  onOpenLesson={handleOpenLesson}
                />
              )}
            </main>
          </div>
        </div>
      )}

      {/* Windows Taskbar shown when windowed or minimized */}
      {(isWindowed || isMinimized) && (
        <TaskbarDock
          windowState={windowState}
          onRestoreWindow={() =>
            setWindowState((prev) =>
              prev === 'minimized' ? 'maximized' : 'maximized'
            )
          }
        />
      )}

      <ShortcutsModal
        open={shortcutsOpen}
        onClose={() => setShortcutsOpen(false)}
      />

      <OfflineBanner />
    </div>
  );
}
