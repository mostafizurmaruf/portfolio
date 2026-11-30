import Link from 'next/link';
import { CheckCircle2, Search } from 'lucide-react';
import { PageHeader } from '@/components/settings/PageHeader';
import { listInboxes, type InboxFilter } from '@/lib/support/service';
import { AutoRefresh } from '@/components/support/AutoRefresh';

const filters: { key: InboxFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'unread', label: 'Unread' },
  { key: 'open', label: 'Open' },
  { key: 'solved', label: 'Solved' },
];

const ago = (iso: string) => {
  const s = Math.round((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  if (s < 86400 * 30) return `${Math.floor(s / 86400)}d ago`;
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

export default async function SupportInboxesPage({ searchParams }: PageProps<'/settings/support'>) {
  const sp = await searchParams;
  const filter = (filters.find((f) => f.key === sp.filter)?.key ?? 'all') as InboxFilter;
  const q = typeof sp.q === 'string' ? sp.q : '';
  const inboxes = await listInboxes(filter, q);
  const href = (f: InboxFilter) => `/settings/support?filter=${f}${q ? `&q=${encodeURIComponent(q)}` : ''}`;

  return (
    <>
      <AutoRefresh />
      <PageHeader title="Support" description="One inbox per Envato customer. New messages appear here automatically." />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="flex rounded-lg border border-slate-200 bg-white p-1">
          {filters.map((f) => (
            <Link
              key={f.key}
              href={href(f.key)}
              aria-current={filter === f.key ? 'page' : undefined}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                filter === f.key ? 'bg-violet-600 text-white' : 'text-ink-500 hover:text-ink-900'
              }`}
            >
              {f.label}
            </Link>
          ))}
        </div>
        <form className="relative ml-auto w-full sm:w-64" action="/settings/support">
          <input type="hidden" name="filter" value={filter} />
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            name="q"
            defaultValue={q}
            placeholder="Search username or e-mail"
            aria-label="Search"
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm focus:border-violet-400 focus:outline-none"
          />
        </form>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {inboxes.length === 0 && <p className="px-5 py-12 text-center text-sm text-ink-500">No conversations here.</p>}
        <ul className="divide-y divide-slate-100">
          {inboxes.map((c) => (
            <li key={c.id}>
              <Link href={`/settings/support/${c.id}`} className="flex items-start gap-4 px-5 py-4 hover:bg-slate-50/70">
                <span
                  className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-semibold ${
                    c.unread ? 'bg-violet-600 text-white' : 'bg-slate-100 text-ink-500'
                  }`}
                >
                  {c.username.charAt(0).toUpperCase()}
                  {c.unread && <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-rose-500" />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className={`truncate text-sm ${c.unread ? 'font-bold text-ink-900' : 'font-semibold text-ink-700'}`}>{c.username}</p>
                    {c.status === 'solved' ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                        <CheckCircle2 className="h-3 w-3" /> Solved
                      </span>
                    ) : (
                      <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[11px] font-medium text-violet-700">Open</span>
                    )}
                    {!c.supportActive && (
                      <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">Support expired</span>
                    )}
                    <span className="ml-auto shrink-0 text-xs text-ink-400">{ago(c.lastMessageAt)}</span>
                  </div>
                  <p className={`mt-0.5 truncate text-sm ${c.unread ? 'text-ink-900' : 'text-ink-500'}`}>
                    {c.last && (c.last.sender === 'admin' ? 'You: ' : c.last.sender === 'system' ? '— ' : '')}
                    {c.last?.body}
                  </p>
                  <p className="mt-1 truncate text-xs text-ink-400">{c.items.join(' · ')}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
