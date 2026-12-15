'use client';
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { AlertTriangle, Bell, Loader2, LogOut, Pencil, Plus } from 'lucide-react';
import type { SupportInboxDTO, SupportLicenseDTO, SupportMessageDTO } from '@/lib/support/types';
import { useThread } from './useThread';
import { Composer, type ComposerPayload } from './Composer';
import { LicenseCard, StatusPill, TicketMessages, useMounted } from './Ticket';

const URL = '/api/support/messages';

/**
 * The customer's inbox, laid out like the admin helpdesk view: account bar on
 * top; new-message box + messages (newest first) beside their purchases.
 */
export function SupportInbox({
  inbox,
  initialMessages,
  initialHasMore,
}: {
  inbox: SupportInboxDTO;
  initialMessages: SupportMessageDTO[];
  initialHasMore: boolean;
}) {
  const router = useRouter();
  const mounted = useMounted();
  const { messages, status, append, expired } = useThread(URL, initialMessages, inbox.status);
  const [licenses, setLicenses] = useState(inbox.licenses);
  const canMessage = licenses.some((l) => l.supportActive);
  const items = licenses.filter((l) => l.supportActive).map((l) => ({ id: l.id, name: l.itemName }));

  async function send(payload: ComposerPayload) {
    const res = await fetch(URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return data.error || 'Could not send your message';
    append([data as SupportMessageDTO]);
    return null;
  }

  async function logout() {
    await fetch('/api/support/session', { method: 'DELETE' });
    router.refresh();
  }

  if (expired) {
    return (
      <div className="mx-auto mt-16 max-w-md rounded-xl border border-slate-200 bg-surface p-8 text-center">
        <p className="text-ink-700">Your session has expired.</p>
        <button onClick={() => router.refresh()} className="mt-4 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white">
          Sign in again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Account bar */}
      <section className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-surface px-5 py-4 sm:px-6">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-tint-100 font-display text-lg font-bold text-accent-700">
          {inbox.username.charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-xl font-bold text-ink-900">{inbox.username}</h1>
            <StatusPill status={status} />
          </div>
          <NotifyEmail initial={inbox.email} />
        </div>
        <button
          onClick={logout}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-surface px-4 py-2 text-sm font-medium text-ink-700 hover:bg-slate-50"
        >
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-6">
          {canMessage ? (
            <section className="rounded-xl border border-slate-200 bg-surface p-5 sm:p-6">
              <h2 className="font-display text-base font-semibold text-ink-900">New message</h2>
              <p className="mb-3 mt-0.5 text-sm text-ink-500">We usually reply within one business day.</p>
              <Composer
                items={items}
                uploadUrl="/api/support/uploads"
                onSend={send}
                placeholder="Describe your issue: what you did, what you expected, and what happened instead…"
                submitLabel="Send message"
              />
            </section>
          ) : (
            <section className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
              <p>
                Support for your items has ended, so new messages are paused. You can still read past conversations below.{' '}
                <a href="https://codecanyon.net/downloads" target="_blank" rel="noreferrer" className="font-semibold underline">
                  Renew support on Envato
                </a>{' '}
                and sign in again to continue.
              </p>
            </section>
          )}

          <TicketMessages
            url={URL}
            messages={messages}
            append={append}
            initialHasMore={initialHasMore}
            nameFor={(m) => (m.sender === 'admin' ? 'Support' : 'You')}
            emptyText="No messages yet. Describe your issue above and we will get back to you."
          />
        </div>

        <aside className="space-y-3 rounded-xl border border-slate-200 bg-surface p-5 lg:sticky lg:top-24">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">Your items ({licenses.length})</p>
          {licenses.map((l) => (
            <LicenseCard key={l.id} l={l} mounted={mounted} />
          ))}
          <AddCode
            onAdded={(l) => setLicenses((prev) => (prev.some((p) => p.id === l.id) ? prev.map((p) => (p.id === l.id ? l : p)) : [l, ...prev]))}
          />
        </aside>
      </div>
    </div>
  );
}

function AddCode({ onAdded }: { onAdded: (l: SupportLicenseDTO) => void }) {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const res = await fetch('/api/support/licenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ purchaseCode: code }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) {
      const field = data.details && (Object.values(data.details)[0] as string[] | undefined)?.[0];
      return setError(field || data.error || 'Could not add this code');
    }
    onAdded(data);
    setCode('');
    setOpen(false);
  }

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 pt-1 text-sm font-medium text-accent-600 hover:text-accent-700">
        <Plus className="h-4 w-4" /> Add another purchase code
      </button>
    );
  }
  return (
    <form onSubmit={submit} className="space-y-2 pt-1">
      <input
        value={code}
        onChange={(e) => setCode(e.target.value)}
        autoFocus
        required
        spellCheck={false}
        placeholder="Purchase code"
        aria-label="Purchase code"
        className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-xs focus:border-violet-400 focus:outline-none"
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
      <div className="flex gap-2">
        <button disabled={busy} className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-60">
          {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />} Add
        </button>
        <button type="button" onClick={() => setOpen(false)} className="rounded-lg px-3 py-1.5 text-xs text-ink-500 hover:bg-slate-100">
          Cancel
        </button>
      </div>
    </form>
  );
}

/** Optional e-mail for reply notifications, editable in place. */
function NotifyEmail({ initial }: { initial: string }) {
  const [email, setEmail] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function save(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const res = await fetch('/api/support/account', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: draft.trim() }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) {
      const field = data.details && (Object.values(data.details)[0] as string[] | undefined)?.[0];
      return setError(field || data.error || 'Could not save');
    }
    setEmail(data.email);
    setEditing(false);
  }

  if (editing) {
    return (
      <form onSubmit={save} className="mt-1.5 flex flex-wrap items-center gap-2">
        <input
          type="email"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          autoFocus
          autoComplete="email"
          placeholder="you@example.com"
          aria-label="E-mail for reply notifications"
          className="w-full max-w-64 rounded-lg border border-slate-200 px-3 py-1.5 text-sm focus:border-violet-400 focus:outline-none"
        />
        <button disabled={busy} className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-60">
          {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />} Save
        </button>
        <button type="button" onClick={() => setEditing(false)} className="rounded-lg px-2 py-1.5 text-xs text-ink-500 hover:bg-slate-100">
          Cancel
        </button>
        {error && <p className="w-full text-xs text-red-600">{error}</p>}
      </form>
    );
  }

  return (
    <button
      onClick={() => {
        setDraft(email);
        setEditing(true);
      }}
      className="group mt-0.5 inline-flex max-w-full items-center gap-1.5 text-left text-sm text-ink-500 hover:text-accent-600"
    >
      <Bell className="h-3.5 w-3.5 shrink-0" />
      <span className="truncate">{email ? `Reply notifications to ${email}` : 'Add an e-mail to get notified when we reply'}</span>
      <Pencil className="h-3 w-3 shrink-0 opacity-0 group-hover:opacity-100" />
    </button>
  );
}
