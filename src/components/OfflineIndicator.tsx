import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-nav-toast lg:bottom-5 left-4 right-4 sm:right-auto max-w-[calc(100%-2rem)] z-40 flex items-center gap-2 rounded-lg border border-[#F5D0A9] bg-[#FFFBEB] px-3 py-2 text-xs font-medium text-[#92400E] shadow-[0_8px_24px_rgba(17,17,17,0.12)]"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>Offline — all data saves locally on this device.</span>
    </div>
  );
};
