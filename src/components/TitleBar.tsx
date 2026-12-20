import {
  Keyboard,
  Minus,
  Moon,
  PanelLeft,
  Square,
  Copy,
  Sun,
  X,
} from 'lucide-react';
import { WindowState } from '../types';
import { InstallAppButton } from './InstallAppButton';

interface TitleBarProps {
  sectionLabel: string;
  theme: 'light' | 'dark';
  windowState: WindowState;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onToggleTheme: () => void;
  onOpenShortcuts: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onCloseToDesktop: () => void;
}

export function TitleBar({
  sectionLabel,
  theme,
  windowState,
  sidebarOpen,
  onToggleSidebar,
  onToggleTheme,
  onOpenShortcuts,
  onMinimize,
  onToggleMaximize,
  onCloseToDesktop,
}: TitleBarProps) {
  return (
    <header className="h-10 shrink-0 flex items-center justify-between border-b border-[#DCE2EC] dark:border-[#2E3440] bg-[#ECEFF4] dark:bg-[#1E222A] select-none">
      {/* Left: App Icon + Single-line Wordmark + Sidebar Toggle */}
      <div className="flex items-center gap-2 pl-2.5 min-w-0">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={sidebarOpen ? 'Collapse navigation' : 'Expand navigation'}
          title={sidebarOpen ? 'Collapse navigation' : 'Expand navigation'}
          className="h-7 w-7 flex items-center justify-center rounded-md text-[#374151] dark:text-[#D1D5DB] hover:bg-black/6 dark:hover:bg-white/8 transition-colors focus-visible:outline-2 focus-visible:outline-[#0067C0]"
        >
          <PanelLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 pr-2 shrink-0">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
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
          <span className="text-[13px] font-semibold tracking-tight text-[#111827] dark:text-[#F3F4F6] whitespace-nowrap">
            CodeDesk
          </span>
        </div>

        <span
          aria-hidden="true"
          className="hidden sm:inline text-[#9CA3AF] dark:text-[#6B7280] text-xs"
        >
          /
        </span>
        <span className="hidden sm:inline text-xs font-medium text-[#4B5563] dark:text-[#9CA3AF] truncate max-w-[300px]">
          {sectionLabel}
        </span>
      </div>

      {/* Right: Utility Controls + Authentic Windows Caption Buttons */}
      <div className="flex items-center h-full shrink-0">
        <div className="flex items-center gap-1.5 pr-2">
          <InstallAppButton />

          <button
            type="button"
            onClick={onOpenShortcuts}
            aria-label="Keyboard shortcuts"
            title="Keyboard shortcuts (?)"
            className="h-7 w-7 flex items-center justify-center rounded-md text-[#4B5563] dark:text-[#9CA3AF] hover:bg-black/6 dark:hover:bg-white/8 hover:text-[#111827] dark:hover:text-[#F3F4F6] transition-colors focus-visible:outline-2 focus-visible:outline-[#0067C0]"
          >
            <Keyboard className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="h-7 w-7 flex items-center justify-center rounded-md text-[#4B5563] dark:text-[#9CA3AF] hover:bg-black/6 dark:hover:bg-white/8 hover:text-[#111827] dark:hover:text-[#F3F4F6] transition-colors focus-visible:outline-2 focus-visible:outline-[#0067C0]"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>

        {/* Windows Caption Controls */}
        <div className="hidden sm:flex items-center h-full border-l border-[#DCE2EC] dark:border-[#2E3440]">
          <button
            type="button"
            onClick={onMinimize}
            aria-label="Minimize window"
            title="Minimize to desktop"
            className="h-full w-11 flex items-center justify-center text-[#374151] dark:text-[#D1D5DB] hover:bg-black/6 dark:hover:bg-white/8 transition-colors focus-visible:outline-2 focus-visible:outline-[#0067C0]"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onToggleMaximize}
            aria-label={windowState === 'maximized' ? 'Restore window size' : 'Maximize window'}
            title={windowState === 'maximized' ? 'Restore down' : 'Maximize'}
            className="h-full w-11 flex items-center justify-center text-[#374151] dark:text-[#D1D5DB] hover:bg-black/6 dark:hover:bg-white/8 transition-colors focus-visible:outline-2 focus-visible:outline-[#0067C0]"
          >
            {windowState === 'maximized' ? (
              <Copy className="h-3 w-3 rotate-90" />
            ) : (
              <Square className="h-3 w-3" />
            )}
          </button>
          <button
            type="button"
            onClick={onCloseToDesktop}
            aria-label="Minimize window to desktop"
            title="Close to desktop"
            className="h-full w-11 flex items-center justify-center text-[#374151] dark:text-[#D1D5DB] hover:bg-[#C42B1C] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#C42B1C]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
