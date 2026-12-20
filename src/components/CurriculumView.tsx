import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Circle, Search } from 'lucide-react';
import { TrackId } from '../types';
import { LESSONS, TRACKS, getTrackById } from '../data/curriculum';

interface CurriculumViewProps {
  activeTrackFilter: TrackId | 'all';
  completedLessons: string[];
  onChangeTrackFilter: (trackId: TrackId | 'all') => void;
  onOpenLesson: (lessonId: string) => void;
}

export function CurriculumView({
  activeTrackFilter,
  completedLessons,
  onChangeTrackFilter,
  onOpenLesson,
}: CurriculumViewProps) {
  const [query, setQuery] = useState('');

  const filteredLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LESSONS.filter((lesson) => {
      if (activeTrackFilter !== 'all' && lesson.trackId !== activeTrackFilter) {
        return false;
      }
      if (!q) return true;
      return (
        lesson.title.toLowerCase().includes(q) ||
        lesson.summary.toLowerCase().includes(q) ||
        lesson.difficulty.toLowerCase().includes(q)
      );
    });
  }, [activeTrackFilter, query]);

  const filterOptions: { id: TrackId | 'all'; label: string }[] = [
    { id: 'all', label: 'All Tracks' },
    ...TRACKS.map((t) => ({ id: t.id, label: t.shortTitle })),
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F8FAFC] dark:bg-[#17191E]">
      <div className="max-w-[1160px] mx-auto px-6 lg:px-10 py-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#111827] dark:text-[#F9FAFB]">
              Curriculum
            </h1>
            <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] mt-1">
              {completedLessons.length} of {LESSONS.length} interactive lessons completed.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search lessons..."
              aria-label="Search lessons"
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[#DCE2EC] dark:border-[#2E3440] bg-white dark:bg-[#20242C] text-[#111827] dark:text-[#F3F4F6] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#0067C0] dark:focus:border-[#4CC2FF]"
            />
          </div>
        </div>

        {/* Segmented Track Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter lessons by track"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#ECEFF4] dark:bg-[#20242C] border border-[#DCE2EC] dark:border-[#2E3440]"
        >
          {filterOptions.map((opt) => {
            const active = activeTrackFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeTrackFilter(opt.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0067C0] ${
                  active
                    ? 'bg-white dark:bg-[#2E3440] text-[#111827] dark:text-[#F9FAFB] shadow-xs'
                    : 'text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-[#F3F4F6]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Lesson Rows */}
        {filteredLessons.length === 0 ? (
          <div className="p-10 rounded-xl border border-[#DCE2EC] dark:border-[#2E3440] bg-white dark:bg-[#20242C] text-center">
            <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] mb-4">
              No lessons matched “{query}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                onChangeTrackFilter('all');
              }}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#0067C0] text-white hover:bg-[#005A9E] transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="rounded-xl border border-[#DCE2EC] dark:border-[#2E3440] bg-white dark:bg-[#20242C] divide-y divide-[#EEF1F5] dark:divide-[#2E3440] overflow-hidden">
            {filteredLessons.map((lesson) => {
              const track = getTrackById(lesson.trackId);
              const isCompleted = completedLessons.includes(lesson.id);

              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => onOpenLesson(lesson.id)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F8FAFC] dark:hover:bg-[#252A34] transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0067C0]"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="mt-0.5 shrink-0">
                      {isCompleted ? (
                        <CheckCircle2
                          className="h-5 w-5 text-[#0F7B0F] dark:text-[#6CCB5F]"
                          aria-label="Completed"
                        />
                      ) : (
                        <Circle
                          className="h-5 w-5 text-[#CBD5E1] dark:text-[#4B5563]"
                          aria-label="Not completed"
                        />
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-0.5">
                        {track.shortTitle} · Lesson {lesson.order} · {lesson.difficulty} ·{' '}
                        <span className="font-mono tabular-nums">{lesson.durationMinutes} min</span> ·{' '}
                        <span className="font-mono tabular-nums">{lesson.xp} XP</span>
                      </p>
                      <h2 className="text-[15px] font-semibold text-[#111827] dark:text-[#F9FAFB] truncate">
                        {lesson.title}
                      </h2>
                      <p className="text-[13px] text-[#4B5563] dark:text-[#9CA3AF] mt-0.5 line-clamp-1">
                        {lesson.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 text-xs font-medium text-[#0067C0] dark:text-[#6CB6FF]">
                    <span className="hidden sm:inline">
                      {isCompleted ? 'Review' : 'Start'}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
