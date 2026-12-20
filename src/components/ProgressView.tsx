import { useState } from 'react';
import { CheckCircle2, Lock, RotateCcw } from 'lucide-react';
import { QuizAttempt } from '../types';
import { LESSONS, TRACKS, getLessonsByTrack } from '../data/curriculum';

interface ProgressViewProps {
  completedLessons: string[];
  quizHistory: QuizAttempt[];
  totalXp: number;
  streakDays: number;
  onResetAllProgress: () => void;
  onOpenLesson: (lessonId: string) => void;
}

export function ProgressView({
  completedLessons,
  quizHistory,
  totalXp,
  streakDays,
  onResetAllProgress,
  onOpenLesson,
}: ProgressViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const milestones = [
    {
      id: 'first-step',
      title: 'First Program',
      detail: 'Complete your first interactive lesson',
      unlocked: completedLessons.length >= 1,
    },
    {
      id: 'js-starter',
      title: 'JavaScript Builder',
      detail: 'Finish all 5 lessons in JavaScript Foundations',
      unlocked: getLessonsByTrack('javascript').every((l) =>
        completedLessons.includes(l.id)
      ),
    },
    {
      id: 'web-starter',
      title: 'Interface Crafter',
      detail: 'Finish all 4 lessons in Web Structure & Style',
      unlocked: getLessonsByTrack('web').every((l) =>
        completedLessons.includes(l.id)
      ),
    },
    {
      id: 'quiz-ace',
      title: 'Quiz Ace',
      detail: 'Score 80% or higher on any quiz',
      unlocked: quizHistory.some((attempt) => attempt.percentage >= 80),
    },
  ];

  const completionPct = Math.round((completedLessons.length / LESSONS.length) * 100);

  return (
    <div className="h-full overflow-y-auto bg-[#F8FAFC] dark:bg-[#17191E]">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-10 py-8 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#111827] dark:text-[#F9FAFB]">
              Progress
            </h1>
            <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] mt-1">
              Track your completed lessons, quiz attempts, and local milestones saved on this device.
            </p>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DCE2EC] dark:border-[#2E3440] text-xs font-medium text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#C42B1C] dark:hover:text-[#FF99A4] hover:border-[#C42B1C]/40 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Progress</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 p-2 px-3 rounded-lg border border-[#C42B1C]/40 bg-[#FEF2F2] dark:bg-[#2B171A] text-xs">
              <span className="text-[#7F1D1D] dark:text-[#FECACA]">
                Clear all local progress?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetAllProgress();
                  setConfirmReset(false);
                }}
                className="font-semibold text-[#C42B1C] dark:text-[#FF99A4] hover:underline"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-[#6B7280] dark:text-[#9CA3AF] hover:underline"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {/* Summary Strip */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 rounded-xl border border-[#DCE2EC] dark:border-[#2E3440] bg-white dark:bg-[#20242C]">
          <div>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-1">
              Course Completion
            </p>
            <p className="text-2xl font-bold font-mono tabular-nums text-[#111827] dark:text-[#F9FAFB]">
              {completionPct}%
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-1">
              Completed Lessons
            </p>
            <p className="text-2xl font-bold font-mono tabular-nums text-[#111827] dark:text-[#F9FAFB]">
              {completedLessons.length}/{LESSONS.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-1">
              Total XP
            </p>
            <p className="text-2xl font-bold font-mono tabular-nums text-[#111827] dark:text-[#F9FAFB]">
              {totalXp}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-1">
              Active Streak
            </p>
            <p className="text-2xl font-bold font-mono tabular-nums text-[#111827] dark:text-[#F9FAFB]">
              {streakDays}d
            </p>
          </div>
        </section>

        {/* Mastery by Track + Milestones */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 p-6 rounded-xl border border-[#DCE2EC] dark:border-[#2E3440] bg-white dark:bg-[#20242C] space-y-5">
            <h2 className="text-base font-semibold text-[#111827] dark:text-[#F9FAFB]">
              Progress by Track
            </h2>

            <div className="space-y-5">
              {TRACKS.map((track) => {
                const trackLessons = getLessonsByTrack(track.id);
                const done = trackLessons.filter((l) =>
                  completedLessons.includes(l.id)
                ).length;
                const pct = Math.round((done / trackLessons.length) * 100);
                const next = trackLessons.find((l) => !completedLessons.includes(l.id));

                return (
                  <div key={track.id} className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[13.5px]">
                      <span className="font-medium text-[#111827] dark:text-[#F3F4F6]">
                        {track.title}
                      </span>
                      <span className="font-mono tabular-nums text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                        {done}/{trackLessons.length} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#E5E9F0] dark:bg-[#2E3440] overflow-hidden">
                      <div
                        className="h-full bg-[#0067C0] dark:bg-[#4CC2FF] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    {next && (
                      <button
                        type="button"
                        onClick={() => onOpenLesson(next.id)}
                        className="text-xs font-medium text-[#0067C0] dark:text-[#6CB6FF] hover:underline underline-offset-4"
                      >
                        Next: {next.title}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <section className="lg:col-span-5 p-6 rounded-xl border border-[#DCE2EC] dark:border-[#2E3440] bg-white dark:bg-[#20242C] space-y-4">
            <h2 className="text-base font-semibold text-[#111827] dark:text-[#F9FAFB]">
              Milestones
            </h2>
            <div className="divide-y divide-[#EEF1F5] dark:divide-[#2E3440]">
              {milestones.map((m) => (
                <div
                  key={m.id}
                  className="py-3 first:pt-0 last:pb-0 flex items-start gap-3"
                >
                  {m.unlocked ? (
                    <CheckCircle2 className="h-4.5 w-4.5 mt-0.5 shrink-0 text-[#0F7B0F] dark:text-[#6CCB5F]" />
                  ) : (
                    <Lock className="h-4 w-4 mt-0.5 shrink-0 text-[#9CA3AF]" />
                  )}
                  <div>
                    <p
                      className={`text-[13.5px] font-medium ${
                        m.unlocked
                          ? 'text-[#111827] dark:text-[#F9FAFB]'
                          : 'text-[#6B7280] dark:text-[#9CA3AF]'
                      }`}
                    >
                      {m.title}
                    </p>
                    <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                      {m.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Quiz Attempt History */}
        <section className="rounded-xl border border-[#DCE2EC] dark:border-[#2E3440] bg-white dark:bg-[#20242C] overflow-hidden">
          <div className="px-6 py-4 border-b border-[#EEF1F5] dark:border-[#2E3440]">
            <h2 className="text-base font-semibold text-[#111827] dark:text-[#F9FAFB]">
              Recent Quiz History
            </h2>
          </div>

          {quizHistory.length === 0 ? (
            <p className="p-6 text-[13.5px] text-[#6B7280] dark:text-[#9CA3AF]">
              No quizzes completed yet. Visit the Quizzes section to test your knowledge.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr className="border-b border-[#EEF1F5] dark:border-[#2E3440] text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                    <th className="py-2.5 px-6 font-medium">Quiz</th>
                    <th className="py-2.5 px-4 font-medium text-right">Score</th>
                    <th className="py-2.5 px-4 font-medium text-right">Accuracy</th>
                    <th className="py-2.5 px-6 font-medium text-right">Completed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF1F5] dark:divide-[#2E3440]">
                  {quizHistory.slice(0, 10).map((entry, idx) => (
                    <tr key={`${entry.quizId}-${idx}`}>
                      <td className="py-3 px-6 font-medium text-[#111827] dark:text-[#F3F4F6]">
                        {entry.title}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-[#374151] dark:text-[#D1D5DB]">
                        {entry.score}/{entry.total}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-[#374151] dark:text-[#D1D5DB]">
                        {entry.percentage}%
                      </td>
                      <td className="py-3 px-6 text-right font-mono tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
                        {new Date(entry.completedAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
