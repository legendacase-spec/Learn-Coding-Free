import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/usePWAInstall';

export function OfflineBanner() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#D97706]/40 bg-[#FFFBEB] dark:bg-[#2A2618] text-[#78350F] dark:text-[#FDE68A] text-xs font-medium shadow-md"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" />
      <span>Offline — using cached lessons</span>
    </div>
  );
}
