'use client';
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { HelpCircle, Loader2, LifeBuoy } from 'lucide-react';

const inputCls =
  'mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 focus:border-violet-400 focus:outline-none focus:ring-4 focus:ring-violet-100';

/** Simple sign-in card: just the purchase code. */
export function SupportLogin({ linkExpired }: { linkExpired: boolean }) {
  const router = useRouter();
  const [purchaseCode, setPurchaseCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(linkExpired ? 'That link has expired. Enter your purchase code to open your inbox.' : '');

  async function submit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/support/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ purchaseCode }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const field = data.details && (Object.values(data.details)[0] as string[] | undefined)?.[0];
        throw new Error(field || data.error || 'Something went wrong');
      }
      router.replace('/support');
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-[calc(100dvh-10rem)] items-center justify-center">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
            <LifeBuoy className="h-6 w-6" />
          </span>
          <h1 className="mt-4 font-display text-2xl font-bold text-ink-900">Sign in to support</h1>
          <p className="mt-1.5 text-sm text-ink-500">Use the purchase code of any item you bought on Envato.</p>
        </div>

        <form onSubmit={submit} className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
          <label className="block text-sm font-medium text-ink-700" htmlFor="purchase-code">
            Purchase code
          </label>
          <input
            id="purchase-code"
            value={purchaseCode}
            onChange={(e) => setPurchaseCode(e.target.value)}
            required
            autoComplete="off"
            spellCheck={false}
            placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
            className={`${inputCls} font-mono`}
          />
          <a
            href="https://help.market.envato.com/hc/en-us/articles/202822600-Where-Is-My-Purchase-Code"
            target="_blank"
            rel="noreferrer"
            className="mt-1.5 inline-flex items-center gap-1 text-xs text-violet-600 hover:underline"
          >
            <HelpCircle className="h-3.5 w-3.5" /> Where do I find my purchase code?
          </a>

          {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? 'Checking with Envato…' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  );
}
