import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { AppView, Lesson, TrackId } from '../types';
import {
  HERO_WORKSPACE_URL,
  LESSONS,
  TRACKS,
  getLessonById,
  getLessonsByTrack,
} from '../data/curriculum';

interface HomeViewProps {
  completedLessons: string[];
  lastLessonId: string | null;
  totalXp: number;
  streakDays: number;
  quizBestScores: Record<string, { score: number; total: number }>;
  onOpenLesson: (lessonId: string) => void;
  onOpenTrack: (trackId: TrackId) => void;
  onNavigate: (view: AppView) => void;
}

export function HomeView({
  completedLessons,
  lastLessonId,
  totalXp,
  streakDays,
  quizBestScores,
  onOpenLesson,
  onOpenTrack,
  onNavigate,
}: HomeViewProps) {
  const nextIncomplete: Lesson | undefined =
    LESSONS.find((l) => !completedLessons.includes(l.id)) || LESSONS[0];
  const resumeLesson =
    (lastLessonId && getLessonById(lastLessonId)) || nextIncomplete || LESSONS[0];
  const hasStarted = completedLessons.length > 0;

  // Compute overall average quiz accuracy from completed attempts
  const scoreEntries = Object.values(quizBestScores);
  const quizAccuracy =
    scoreEntries.length > 0
      ? Math.round(
          (scoreEntries.reduce((sum, e) => sum + e.score, 0) /
            Math.max(1, scoreEntries.reduce((sum, e) => sum + e.total, 0))) *
            100
        )
      : null;

  return (
    <div className="h-full overflow-y-auto bg-[#F8FAFC] dark:bg-[#17191E]">
      <div className="max-w-[1160px] mx-auto px-6 lg:px-10 py-8 lg:py-10 space-y-10">
        {/* Hero Two-Column Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between p-7 lg:p-9 rounded-xl border border-[#DCE2EC] dark:border-[#2E3440] bg-white dark:bg-[#20242C]">
            <div>
              <p className="text-xs font-medium text-[#0067C0] dark:text-[#6CB6FF] mb-3">
                Windows Coding Studio
              </p>
              <h1 className="text-[clamp(1.9rem,3.2vw,2.75rem)] font-bold leading-[1.15] tracking-tight text-[#111827] dark:text-[#F9FAFB] text-balance mb-4">
                Learn coding from scratch by building real exercises.
              </h1>
              <p className="text-[15px] leading-relaxed text-[#4B5563] dark:text-[#9CA3AF] max-w-[54ch]">
                Step through guided lessons in JavaScript, HTML, CSS, and core algorithms.
                Write code inside the live sandbox, pass real checks, and test your understanding with interactive quizzes.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenLesson(resumeLesson.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0067C0] hover:bg-[#005A9E] dark:bg-[#4CC2FF] dark:hover:bg-[#6CD0FF] text-white dark:text-[#0B1220] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0067C0]"
              >
                <span>{hasStarted ? 'Resume Lesson' : 'Start First Lesson'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('quizzes')}
                className="text-sm font-medium text-[#374151] dark:text-[#D1D5DB] hover:text-[#0067C0] dark:hover:text-[#6CB6FF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 px-2 py-2"
              >
                Take a Quiz
              </button>
            </div>

            <p className="mt-5 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
              Up next: {resumeLesson.title} · {resumeLesson.durationMinutes} min · {resumeLesson.xp} XP
            </p>
          </div>

          <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-0 rounded-xl overflow-hidden border border-[#DCE2EC] dark:border-[#2E3440] bg-[#E5E9F0] dark:bg-[#252A34]">
            <img
              src={HERO_WORKSPACE_URL}
              alt="Clean modern software developer desk workspace"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Unboxed 4-Column Metrics Row */}
        <section
          aria-label="Learning summary"
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-5 px-6 rounded-xl border border-[#DCE2EC] dark:border-[#2E3440] bg-white dark:bg-[#20242C]"
        >
          <div>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-1">
              Lessons Completed
            </p>
            <p className="text-2xl font-bold font-mono tabular-nums text-[#111827] dark:text-[#F9FAFB]">
              {completedLessons.length}
              <span className="text-sm font-normal text-[#6B7280] dark:text-[#9CA3AF]">
                {' '}
                / {LESSONS.length}
              </span>
            </p>
          </div>

          <div>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-1">
              Best Quiz Accuracy
            </p>
            <p className="text-2xl font-bold font-mono tabular-nums text-[#111827] dark:text-[#F9FAFB]">
              {quizAccuracy !== null ? `${quizAccuracy}%` : '—'}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-1">
              Total Experience
            </p>
            <p className="text-2xl font-bold font-mono tabular-nums text-[#111827] dark:text-[#F9FAFB]">
              {totalXp}
              <span className="text-sm font-normal text-[#6B7280] dark:text-[#9CA3AF]">
                {' '}
                XP
              </span>
            </p>
          </div>

          <div>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-1">
              Daily Streak
            </p>
            <p className="text-2xl font-bold font-mono tabular-nums text-[#111827] dark:text-[#F9FAFB]">
              {streakDays}
              <span className="text-sm font-normal text-[#6B7280] dark:text-[#9CA3AF]">
                {' '}
                day{streakDays === 1 ? '' : 's'}
              </span>
            </p>
          </div>
        </section>

        {/* Three Visual Learning Tracks */}
        <section>
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <h2 className="text-xl font-semibold text-[#111827] dark:text-[#F9FAFB]">
                Learning Tracks
              </h2>
              <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] mt-1">
                Follow the tracks in order or jump directly into any topic.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('curriculum')}
              className="text-sm font-medium text-[#0067C0] dark:text-[#6CB6FF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Browse all lessons
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRACKS.map((track) => {
              const trackLessons = getLessonsByTrack(track.id);
              const done = trackLessons.filter((l) =>
                completedLessons.includes(l.id)
              ).length;
              const pct = Math.round((done / trackLessons.length) * 100);
              const totalMinutes = trackLessons.reduce(
                (sum, l) => sum + l.durationMinutes,
                0
              );
              const isComplete = done === trackLessons.length;

              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onOpenTrack(track.id)}
                  className="group flex flex-col text-left rounded-xl border border-[#DCE2EC] dark:border-[#2E3440] bg-white dark:bg-[#20242C] hover:border-[#0067C0]/60 dark:hover:border-[#4CC2FF]/60 transition-colors overflow-hidden focus-visible:outline-2 focus-visible:outline-[#0067C0]"
                >
                  <div className="aspect-[4/3] w-full bg-[#ECEFF4] dark:bg-[#252A34] overflow-hidden border-b border-[#E5E9F0] dark:border-[#2E3440]">
                    <img
                      src={track.image}
                      alt={track.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-1.5">
                        {track.level} · {trackLessons.length} lessons · {totalMinutes} min
                      </p>
                      <h3 className="text-base font-semibold text-[#111827] dark:text-[#F9FAFB] mb-2">
                        {track.title}
                      </h3>
                      <p className="text-[13px] leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                        {track.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#EEF1F5] dark:border-[#2E3440]">
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="inline-flex items-center gap-1 text-[#4B5563] dark:text-[#9CA3AF] font-mono tabular-nums">
                          {isComplete && (
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#0F7B0F] dark:text-[#6CCB5F]" />
                          )}
                          {done} of {trackLessons.length} done
                        </span>
                        <span className="font-mono tabular-nums font-medium text-[#111827] dark:text-[#F3F4F6]">
                          {pct}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[#E5E9F0] dark:bg-[#2E3440] overflow-hidden">
                        <div
                          className="h-full bg-[#0067C0] dark:bg-[#4CC2FF] transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
