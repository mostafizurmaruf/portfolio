'use client';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { CheckCircle2, CircleDot, Loader2, Package, RotateCcw } from 'lucide-react';
import type { SupportLicenseDTO, SupportMessageDTO, SupportStatusType } from '@/lib/support/types';

/**
 * Helpdesk-style building blocks shared by the customer inbox (/support)
 * and the admin conversation view (/settings/support/[id]).
 */

// Dates depend on the viewer's timezone, which the server doesn't know, so
// they render only in the browser (after hydration).
const noopSubscribe = () => () => {};
export const useMounted = () => useSyncExternalStore(noopSubscribe, () => true, () => false);

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
export const fmtDateTime = (iso: string) =>
  `${fmtDate(iso)}, ${new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}`;

/** Full-width message card. Support replies get a violet accent in both views. */
export function MessageCard({ m, name, mounted }: { m: SupportMessageDTO; name: string; mounted: boolean }) {
  const fromSupport = m.sender === 'admin';
  return (
    <article
      className={`overflow-hidden rounded-xl border bg-white ${
        fromSupport ? 'border-violet-200 shadow-[inset_4px_0_0_0_var(--color-violet-500)]' : 'border-slate-200'
      }`}
    >
      <header
        className={`flex flex-wrap items-center gap-x-3 gap-y-1 border-b px-5 py-3 sm:px-6 ${
          fromSupport ? 'border-violet-100 bg-violet-50/60' : 'border-slate-100 bg-slate-50/70'
        }`}
      >
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
            fromSupport ? 'bg-violet-600 text-white' : 'bg-slate-200 text-ink-700'
          }`}
        >
          {name.charAt(0).toUpperCase()}
        </span>
        <span className="font-semibold text-ink-900">{name}</span>
        <span
          className={`rounded px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
            fromSupport ? 'bg-violet-100 text-violet-700' : 'bg-slate-200/70 text-ink-500'
          }`}
        >
          {fromSupport ? 'Support' : 'Customer'}
        </span>
        {m.item && (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-500">
            <Package className="h-3.5 w-3.5" /> {m.item.name}
          </span>
        )}
        <time dateTime={m.createdAt} className="ml-auto text-sm text-ink-400">
          {mounted ? fmtDateTime(m.createdAt) : ''}
        </time>
      </header>
      <div className="px-5 py-4 sm:px-6 sm:py-5">
        {m.body && <p className="whitespace-pre-wrap break-words text-base leading-7 text-ink-700">{m.body}</p>}
        {m.attachmentUrl && (
          <a href={m.attachmentUrl} target="_blank" rel="noreferrer" className={`inline-block ${m.body ? 'mt-4' : ''}`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- user uploads of unknown size */}
            <img src={m.attachmentUrl} alt="Attached screenshot" className="max-h-80 rounded-lg border border-slate-200 object-contain" />
          </a>
        )}
      </div>
    </article>
  );
}

/** "Issue marked as solved" / "Conversation reopened" line between issues. */
export function SystemDivider({ m, mounted }: { m: SupportMessageDTO; mounted: boolean }) {
  const solved = /solved/i.test(m.body);
  const Icon = solved ? CheckCircle2 : RotateCcw;
  return (
    <div className="flex items-center gap-4 py-2" role="separator">
      <span className={`h-px flex-1 ${solved ? 'bg-emerald-300' : 'bg-slate-300'}`} />
      <span
        className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold ${
          solved ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-ink-500'
        }`}
      >
        <Icon className="h-4 w-4" />
        {m.body}
        {mounted && <span className="font-normal opacity-80">· {fmtDateTime(m.createdAt)}</span>}
      </span>
      <span className={`h-px flex-1 ${solved ? 'bg-emerald-300' : 'bg-slate-300'}`} />
    </div>
  );
}

export function StatusPill({ status }: { status: SupportStatusType }) {
  return status === 'solved' ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
      <CheckCircle2 className="h-3.5 w-3.5" /> Solved
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2.5 py-0.5 text-xs font-semibold text-violet-700">
      <CircleDot className="h-3.5 w-3.5" /> Open
    </span>
  );
}

/** One purchase in the side panel. `showCode` adds the last 4 digits (admin only). */
export function LicenseCard({ l, mounted, showCode = false }: { l: SupportLicenseDTO; mounted: boolean; showCode?: boolean }) {
  return (
    <div className="flex gap-3 rounded-lg border border-slate-200 px-3.5 py-3">
      <Package className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" />
      <div className="min-w-0 text-sm">
        <p className="font-semibold leading-snug text-ink-900">{l.itemName}</p>
        <p className="mt-0.5 text-xs text-ink-500">
          {l.license}
          {showCode && ` · ••••${l.codeLast4}`}
          {mounted && ` · bought ${fmtDate(l.soldAt)}`}
        </p>
        <span
          className={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${
            l.supportActive ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
          }`}
        >
          {!l.supportedUntil
            ? 'Supported'
            : `${l.supportActive ? 'Support until' : 'Support ended'}${mounted ? ` ${fmtDate(l.supportedUntil)}` : ''}`}
        </span>
      </div>
    </div>
  );
}

/**
 * Messages newest first, with infinite scroll: the latest page comes with
 * the HTML, older pages load from `${url}?before=<id>` as the end of the
 * list scrolls into view.
 */
export function TicketMessages({
  url,
  messages,
  append,
  initialHasMore,
  nameFor,
  emptyText,
}: {
  url: string;
  messages: SupportMessageDTO[];
  append: (m: SupportMessageDTO[]) => void;
  initialHasMore: boolean;
  nameFor: (m: SupportMessageDTO) => string;
  emptyText: string;
}) {
  const mounted = useMounted();
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const busy = useRef(false);
  const sentinel = useRef<HTMLDivElement>(null);
  const oldestId = messages[0]?.id ?? 0;

  const loadOlder = useCallback(async () => {
    if (busy.current || !oldestId) return;
    busy.current = true;
    setLoading(true);
    setFailed(false);
    try {
      const res = await fetch(`${url}?before=${oldestId}`, { cache: 'no-store' });
      if (!res.ok) throw new Error();
      const data = (await res.json()) as { messages: SupportMessageDTO[]; hasMore: boolean };
      append(data.messages);
      setHasMore(data.hasMore);
    } catch {
      setFailed(true);
    } finally {
      busy.current = false;
      setLoading(false);
    }
  }, [url, oldestId, append]);

  useEffect(() => {
    const el = sentinel.current;
    if (!el || !hasMore || failed) return;
    const observer = new IntersectionObserver((entries) => entries[0].isIntersecting && loadOlder(), {
      rootMargin: '400px 0px',
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, failed, loadOlder]);

  const newestFirst = [...messages].reverse();

  return (
    <section className="space-y-4" aria-label="Conversation, newest first" aria-live="polite">
      {messages.length === 0 && (
        <p className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center text-ink-500">{emptyText}</p>
      )}
      {newestFirst.map((m) =>
        m.sender === 'system' ? (
          <SystemDivider key={m.id} m={m} mounted={mounted} />
        ) : (
          <MessageCard key={m.id} m={m} name={nameFor(m)} mounted={mounted} />
        ),
      )}
      {messages.length > 0 && (
        <div ref={sentinel} className="flex justify-center py-4 text-sm text-ink-400">
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" /> Loading older messages…
            </span>
          ) : failed ? (
            <button onClick={loadOlder} className="font-medium text-violet-600 hover:underline">
              Could not load older messages. Try again
            </button>
          ) : hasMore ? (
            <button onClick={loadOlder} className="font-medium text-violet-600 hover:underline">
              Load older messages
            </button>
          ) : (
            <span>Beginning of conversation</span>
          )}
        </div>
      )}
    </section>
  );
}
