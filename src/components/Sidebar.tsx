import {
  Award,
  BookOpen,
  CheckCircle2,
  CircleHelp,
  Home,
  TerminalSquare,
} from 'lucide-react';
import { AppView, TrackId } from '../types';
import { LESSONS, TRACKS, getLessonsByTrack } from '../data/curriculum';

interface SidebarProps {
  open: boolean;
  activeView: AppView;
  activeTrackFilter: TrackId | 'all';
  completedLessons: string[];
  totalXp: number;
  streakDays: number;
  onNavigate: (view: AppView) => void;
  onSelectTrack: (trackId: TrackId) => void;
}

const NAV_ITEMS: { id: AppView; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'curriculum', label: 'Curriculum', icon: BookOpen },
  { id: 'quizzes', label: 'Quizzes', icon: CircleHelp },
  { id: 'playground', label: 'Playground', icon: TerminalSquare },
  { id: 'progress', label: 'Progress', icon: Award },
];

export function Sidebar({
  open,
  activeView,
  completedLessons,
  totalXp,
  streakDays,
  onNavigate,
  onSelectTrack,
}: SidebarProps) {
  const completedCount = completedLessons.length;
  const totalCount = LESSONS.length;
  const completionPct = Math.round((completedCount / totalCount) * 100);

  if (!open) {
    return null;
  }

  return (
    <aside className="w-[236px] shrink-0 h-full flex flex-col justify-between border-r border-[#DCE2EC] dark:border-[#2E3440] bg-[#ECEFF4] dark:bg-[#1E222A] overflow-y-auto">
      <div className="p-3 space-y-6">
        <nav aria-label="Main navigation" className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              activeView === item.id ||
              (activeView === 'lesson' && item.id === 'curriculum');

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#0067C0] ${
                  isActive
                    ? 'bg-white dark:bg-[#2A303C] text-[#0067C0] dark:text-[#6CB6FF] shadow-[0_1px_2px_rgba(15,23,42,0.06)] dark:shadow-none'
                    : 'text-[#374151] dark:text-[#D1D5DB] hover:bg-black/5 dark:hover:bg-white/6 hover:text-[#111827] dark:hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-[#DCE2EC] dark:border-[#2E3440]">
          <p className="px-3 mb-2 text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF]">
            Learning Tracks
          </p>
          <div className="space-y-1">
            {TRACKS.map((track) => {
              const trackLessons = getLessonsByTrack(track.id);
              const done = trackLessons.filter((l) =>
                completedLessons.includes(l.id)
              ).length;
              const isDone = done === trackLessons.length;

              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onSelectTrack(track.id)}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left text-[13px] text-[#374151] dark:text-[#D1D5DB] hover:bg-black/5 dark:hover:bg-white/6 transition-colors focus-visible:outline-2 focus-visible:outline-[#0067C0]"
                >
                  <span className="truncate font-medium">{track.shortTitle}</span>
                  <span className="flex items-center gap-1 text-xs font-mono tabular-nums text-[#6B7280] dark:text-[#9CA3AF] shrink-0">
                    {isDone && (
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#0F7B0F] dark:text-[#6CCB5F]" />
                    )}
                    {done}/{trackLessons.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Learner Summary */}
      <div className="p-4 border-t border-[#DCE2EC] dark:border-[#2E3440]">
        <div className="flex items-center justify-between text-xs text-[#4B5563] dark:text-[#9CA3AF] mb-2">
          <span>Overall progress</span>
          <span className="font-mono tabular-nums font-semibold text-[#111827] dark:text-[#F3F4F6]">
            {completionPct}%
          </span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-[#DCE2EC] dark:bg-[#2E3440] overflow-hidden mb-3">
          <div
            className="h-full bg-[#0067C0] dark:bg-[#4CC2FF] transition-all duration-300"
            style={{ width: `${completionPct}%` }}
          />
        </div>
        <div className="flex items-center gap-2 text-xs text-[#4B5563] dark:text-[#9CA3AF] font-mono tabular-nums">
          <span>{totalXp} XP</span>
          <span aria-hidden="true">·</span>
          <span>
            {streakDays} day{streakDays === 1 ? '' : 's'} streak
          </span>
        </div>
      </div>
    </aside>
  );
}
