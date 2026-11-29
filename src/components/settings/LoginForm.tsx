'use client';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Lock } from 'lucide-react';

const inputCls =
  'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100';

/** Login form, or first-run "create admin account" form when `setup` is true. */
export function LoginForm({ setup }: { setup: boolean }) {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setError(null);
        if (setup && password !== confirm) {
          setError("Passwords don't match");
          return;
        }
        setBusy(true);
        const res = await fetch(setup ? '/api/auth/setup' : '/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
        setBusy(false);
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          const fieldMsg = body.details && Object.values(body.details as Record<string, string[]>).flat()[0];
          setError(fieldMsg ?? body.error ?? 'Login failed');
          return;
        }
        const next = params.get('next');
        router.push(next && next.startsWith('/settings') ? next : '/settings');
        router.refresh();
      }}
      className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
        <Lock className="h-5 w-5" />
      </span>
      <h1 className="mt-4 font-display text-2xl font-bold text-ink-900">
        {setup ? 'Create admin account' : 'Settings'}
      </h1>
      <p className="mt-1 text-sm text-ink-500">
        {setup
          ? 'No admin exists yet. The account you create here is the only one that can log in.'
          : 'Log in to edit your site.'}
      </p>
      <div className="mt-6 space-y-3">
        <input
          type="email"
          autoFocus
          autoComplete="username"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className={inputCls}
        />
        <input
          type="password"
          autoComplete={setup ? 'new-password' : 'current-password'}
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={setup ? 'Password (min. 8 characters)' : 'Password'}
          className={inputCls}
        />
        {setup && (
          <input
            type="password"
            autoComplete="new-password"
            required
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Confirm password"
            className={inputCls}
          />
        )}
      </div>
      {error && <p className="mt-2 text-sm font-medium text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={busy}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-60"
      >
        {busy ? 'Please wait…' : setup ? 'Create account' : 'Log in'}
      </button>
    </form>
  );
}
