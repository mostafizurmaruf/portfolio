'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { POLL_INTERVAL_MS, type SupportMessageDTO, type SupportPollDTO, type SupportStatusType } from '@/lib/support/types';

/**
 * Holds a thread's messages and keeps it fresh by polling `pollUrl?after=<lastId>`
 * every few seconds while the tab is visible. Polling stops in a background
 * tab and catches up as soon as the tab is shown again.
 */
export function useThread(pollUrl: string, initial: SupportMessageDTO[], initialStatus: SupportStatusType) {
  const [messages, setMessages] = useState(initial);
  const [status, setStatus] = useState(initialStatus);
  const [expired, setExpired] = useState(false);
  const lastId = useRef(initial.at(-1)?.id ?? 0);
  const inFlight = useRef(false);

  const append = useCallback((incoming: SupportMessageDTO[]) => {
    if (incoming.length === 0) return;
    setMessages((prev) => {
      const seen = new Set(prev.map((m) => m.id));
      const fresh = incoming.filter((m) => !seen.has(m.id));
      if (fresh.length === 0) return prev;
      const next = [...prev, ...fresh].sort((a, b) => a.id - b.id);
      lastId.current = next.at(-1)!.id;
      return next;
    });
  }, []);

  const refresh = useCallback(async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    try {
      const res = await fetch(`${pollUrl}?after=${lastId.current}`, { cache: 'no-store' });
      if (res.status === 401) return setExpired(true);
      if (!res.ok) return;
      const data = (await res.json()) as SupportPollDTO;
      setStatus(data.status);
      append(data.messages);
    } catch {
      // Offline or server restarting; the next tick retries.
    } finally {
      inFlight.current = false;
    }
  }, [pollUrl, append]);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = () => {
      clearInterval(timer);
      timer = setInterval(refresh, POLL_INTERVAL_MS);
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        refresh();
        start();
      } else {
        clearInterval(timer);
      }
    };
    if (document.visibilityState === 'visible') start();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [refresh]);

  return { messages, status, setStatus, append, expired };
}
