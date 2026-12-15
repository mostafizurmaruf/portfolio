'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Loader2, Mail, RotateCcw } from 'lucide-react';
import type { SupportInboxDTO, SupportMessageDTO } from '@/lib/support/types';
import { useThread } from './useThread';
import { Composer, type ComposerPayload } from './Composer';
import { LicenseCard, StatusPill, TicketMessages, useMounted } from './Ticket';

/**
 * Admin view of one customer's inbox, laid out like a helpdesk ticket:
 * customer on top; reply box + messages (newest first) beside a purchases panel.
 */
export function AdminThread({
  inbox,
  initialMessages,
  initialHasMore,
}: {
  inbox: SupportInboxDTO;
  initialMessages: SupportMessageDTO[];
  initialHasMore: boolean;
}) {
  const url = `/api/support/admin/inboxes/${inbox.id}`;
  const { messages, status, setStatus, append } = useThread(url, initialMessages, inbox.status);
  const [busy, setBusy] = useState(false);
  const mounted = useMounted();
  const items = inbox.licenses.map((l) => ({ id: l.id, name: l.itemName }));

  async function send(payload: ComposerPayload) {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return data.error || 'Could not send';
    append([data as SupportMessageDTO]);
    return null;
  }

  async function toggleStatus() {
    const next = status === 'solved' ? 'open' : 'solved';
    setBusy(true);
    const res = await fetch(url, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: next }) });
    setBusy(false);
    if (!res.ok) return;
    const data = (await res.json()) as { message: SupportMessageDTO | null };
    setStatus(next);
    if (data.message) append([data.message]);
  }

  return (
    <div className="space-y-6">
      {/* Customer header */}
      <section className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-surface px-5 py-4 sm:px-6">
        <Link href="/settings/support" className="rounded-md p-1.5 text-ink-500 hover:bg-slate-100" aria-label="Back to inboxes">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-tint-100 font-display text-lg font-bold text-accent-700">
          {inbox.username.charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-xl font-bold text-ink-900">{inbox.username}</h1>
            <StatusPill status={status} />
            {!inbox.canMessage && (
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">Support expired</span>
            )}
          </div>
          {inbox.email ? (
            <a href={`mailto:${inbox.email}`} className="mt-0.5 inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-accent-600">
              <Mail className="h-3.5 w-3.5" /> {inbox.email}
            </a>
          ) : (
            <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm text-ink-400">
              <Mail className="h-3.5 w-3.5" /> No e-mail given · replies are not e-mailed
            </p>
          )}
        </div>
        <button
          onClick={toggleStatus}
          disabled={busy}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold disabled:opacity-60 ${
            status === 'solved'
              ? 'border border-slate-200 bg-surface text-ink-700 hover:bg-slate-50'
              : 'bg-emerald-600 text-white hover:bg-emerald-700'
          }`}
        >
          {busy ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : status === 'solved' ? (
            <RotateCcw className="h-4 w-4" />
          ) : (
            <CheckCircle2 className="h-4 w-4" />
          )}
          {status === 'solved' ? 'Reopen' : 'Mark as solved'}
        </button>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-6">
          <section className="rounded-xl border border-slate-200 bg-surface p-5 sm:p-6">
            <h2 className="mb-3 font-display text-base font-semibold text-ink-900">Reply to {inbox.username}</h2>
            <Composer items={items} uploadUrl="/api/uploads" onSend={send} placeholder={`Write your reply to ${inbox.username}…`} />
            <p className="mt-3 text-xs text-ink-400">
              {inbox.email ? 'The customer gets an e-mail with a link back to their inbox.' : 'The customer has no e-mail on file, so they will see your reply next time they open their inbox.'}
              {status === 'solved' && ' Replying keeps the conversation solved; it reopens when the customer writes back.'}
            </p>
          </section>

          <TicketMessages
            url={url}
            messages={messages}
            append={append}
            initialHasMore={initialHasMore}
            nameFor={(m) => (m.sender === 'admin' ? 'You' : inbox.username)}
            emptyText="No messages yet."
          />
        </div>

        <aside className="order-first space-y-3 rounded-xl border border-slate-200 bg-surface p-5 lg:sticky lg:top-24 lg:order-none">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">Purchases ({inbox.licenses.length})</p>
          {inbox.licenses.map((l) => (
            <LicenseCard key={l.id} l={l} mounted={mounted} showCode />
          ))}
        </aside>
      </div>
    </div>
  );
}
