import { WindowState } from '../types';

interface TaskbarDockProps {
  windowState: WindowState;
  onRestoreWindow: () => void;
}

export function TaskbarDock({ windowState, onRestoreWindow }: TaskbarDockProps) {
  const isActive = windowState !== 'minimized';

  return (
    <div className="fixed inset-x-0 bottom-0 h-12 z-40 flex items-center justify-between px-4 bg-[#EEF2F7]/80 dark:bg-[#1B1F27]/82 backdrop-blur-xl border-t border-white/50 dark:border-white/10">
      <div className="w-24 hidden sm:block" aria-hidden="true" />

      <div className="flex items-center justify-center gap-2 mx-auto">
        <button
          type="button"
          onClick={onRestoreWindow}
          aria-label="Open CodeDesk window"
          title="CodeDesk"
          className={`relative h-9 px-3 rounded-lg flex items-center gap-2 transition-colors ${
            isActive
              ? 'bg-white/75 dark:bg-white/12'
              : 'hover:bg-white/50 dark:hover:bg-white/10'
          }`}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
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
          <span className="text-xs font-medium text-[#111827] dark:text-[#F3F4F6] hidden sm:inline">
            CodeDesk
          </span>
          <span
            className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-[3px] rounded-full bg-[#0067C0] dark:bg-[#4CC2FF] transition-all ${
              isActive ? 'w-5' : 'w-1.5 opacity-60'
            }`}
          />
        </button>
      </div>

      <div className="w-24 text-right text-[11px] font-mono tabular-nums text-[#374151] dark:text-[#D1D5DB] hidden sm:block">
        {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </div>
    </div>
  );
}
