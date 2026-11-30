'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

/** Re-renders the current server page every `ms` while the tab is visible. */
export function AutoRefresh({ ms = 15000 }: { ms?: number }) {
  const router = useRouter();
  useEffect(() => {
    const tick = () => document.visibilityState === 'visible' && router.refresh();
    const timer = setInterval(tick, ms);
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [router, ms]);
  return null;
}
