import { useState } from 'react';
import { Download, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function InstallAppButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label="Install CodeDesk app"
        title="Install CodeDesk on your computer"
        className="h-7 px-2.5 inline-flex items-center gap-1.5 rounded-md bg-[#0067C0] hover:bg-[#005A9E] dark:bg-[#4CC2FF] dark:hover:bg-[#6CD0FF] text-white dark:text-[#0B1220] text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0067C0]"
      >
        <Download className="h-3.5 w-3.5 shrink-0" />
        <span className="hidden md:inline">Install App</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/35 backdrop-blur-[2px]"
          onClick={() => setShowGuide(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-guide-title"
        >
          <div
            className="w-full max-w-md rounded-xl border border-[#DCE2EC] dark:border-[#374151] bg-white dark:bg-[#20242C] shadow-xl animate-window-enter overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5E9F0] dark:border-[#2E3440]">
              <h2
                id="install-guide-title"
                className="text-base font-semibold text-[#111827] dark:text-[#F3F4F6]"
              >
                Install CodeDesk on Your Device
              </h2>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close install instructions"
                className="h-8 w-8 flex items-center justify-center rounded-md text-[#4B5563] dark:text-[#9CA3AF] hover:bg-black/5 dark:hover:bg-white/8 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-[13.5px] leading-relaxed text-[#374151] dark:text-[#D1D5DB]">
              {isIOS ? (
                <ol className="list-decimal list-inside space-y-2">
                  <li>
                    Tap the <strong>Share</strong> button in Safari&apos;s toolbar.
                  </li>
                  <li>
                    Scroll down and choose <strong>Add to Home Screen</strong>.
                  </li>
                  <li>
                    Tap <strong>Add</strong> to launch CodeDesk like a native app.
                  </li>
                </ol>
              ) : (
                <>
                  <p>
                    Open your published CodeDesk link in a standalone tab using{' '}
                    <strong>Microsoft Edge</strong> or <strong>Google Chrome</strong>:
                  </p>
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-lg border border-[#E5E9F0] dark:border-[#2E3440] bg-[#F8FAFC] dark:bg-[#171A21]">
                      <p className="font-semibold text-[#111827] dark:text-[#F9FAFB] mb-1">
                        Microsoft Edge (Windows)
                      </p>
                      <p className="text-[13px] text-[#4B5563] dark:text-[#9CA3AF]">
                        Click the <strong>⋯</strong> menu → <strong>Apps</strong> →{' '}
                        <strong>Install CodeDesk</strong>.
                      </p>
                    </div>
                    <div className="p-3.5 rounded-lg border border-[#E5E9F0] dark:border-[#2E3440] bg-[#F8FAFC] dark:bg-[#171A21]">
                      <p className="font-semibold text-[#111827] dark:text-[#F9FAFB] mb-1">
                        Google Chrome (Windows / macOS)
                      </p>
                      <p className="text-[13px] text-[#4B5563] dark:text-[#9CA3AF]">
                        Click the install icon in the address bar, or open{' '}
                        <strong>⋮</strong> → <strong>Cast, save, and share</strong> →{' '}
                        <strong>Install page as app</strong>.
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                    Once installed, CodeDesk runs offline in its own window with your progress saved locally.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
