import { useState, useEffect } from 'react';

export default function OfflineBadge() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#121212] border border-neutral-800 text-xs font-medium text-white shrink-0"
    >
      <span
        className={`w-2.5 h-2.5 rounded-full shrink-0 ${
          isOnline
            ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]'
            : 'bg-[#F97316] shadow-[0_0_8px_rgba(249,115,22,0.8)] animate-pulse'
        }`}
      />
      <span className="leading-none tracking-tight">
        {isOnline ? 'Çevrimiçi - Veriler Cihazda' : 'Çevrimdışı Mod Aktif'}
      </span>
    </div>
  );
}