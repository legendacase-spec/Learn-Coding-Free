import { X } from 'lucide-react';

interface ShortcutsModalProps {
  open: boolean;
  onClose: () => void;
}

const SHORTCUTS = [
  { keys: ['Ctrl', 'Enter'], action: 'Run code and check exercise tests' },
  { keys: ['Tab'], action: 'Insert 2-space indentation inside editor' },
  { keys: ['1', '–', '4'], action: 'Choose an answer during an active quiz' },
  { keys: ['Enter'], action: 'Advance to the next quiz question' },
  { keys: ['?'], action: 'Toggle this keyboard shortcuts dialog' },
  { keys: ['Esc'], action: 'Close open dialog' },
];

export function ShortcutsModal({ open, onClose }: ShortcutsModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/35 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortcuts-title"
    >
      <div
        className="w-full max-w-md rounded-xl border border-[#DCE2EC] dark:border-[#374151] bg-white dark:bg-[#20242C] shadow-xl animate-window-enter overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5E9F0] dark:border-[#2E3440]">
          <h2
            id="shortcuts-title"
            className="text-base font-semibold text-[#111827] dark:text-[#F3F4F6]"
          >
            Keyboard Shortcuts
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shortcuts dialog"
            className="h-8 w-8 flex items-center justify-center rounded-md text-[#4B5563] dark:text-[#9CA3AF] hover:bg-black/5 dark:hover:bg-white/8 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 divide-y divide-[#EEF1F5] dark:divide-[#2E3440]">
          {SHORTCUTS.map((item) => (
            <div
              key={item.action}
              className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
            >
              <span className="text-[13px] text-[#374151] dark:text-[#D1D5DB]">
                {item.action}
              </span>
              <div className="flex items-center gap-1 shrink-0">
                {item.keys.map((k, idx) =>
                  k === '–' ? (
                    <span
                      key={idx}
                      className="text-xs text-[#6B7280] dark:text-[#9CA3AF]"
                    >
                      –
                    </span>
                  ) : (
                    <kbd
                      key={idx}
                      className="px-2 py-0.5 text-[11px] font-mono font-medium rounded border border-[#D1D5DB] dark:border-[#4B5563] bg-[#F8FAFC] dark:bg-[#2A303C] text-[#111827] dark:text-[#E5E7EB]"
                    >
                      {k}
                    </kbd>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
