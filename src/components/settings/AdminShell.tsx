'use client';
import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Briefcase,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  KeyRound,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Mail,
  Menu,
  Palette,
  UserRound,
  X,
  type LucideIcon,
} from 'lucide-react';
import { ToastProvider } from './Toaster';

type NavItem = { href: string; label: string; icon: LucideIcon };

const groups: { title: string; items: NavItem[] }[] = [
  {
    title: 'Overview',
    items: [{ href: '/settings', label: 'Dashboard', icon: LayoutDashboard }],
  },
  {
    title: 'Content',
    items: [
      { href: '/settings/projects', label: 'Projects', icon: FolderGit2 },
      { href: '/settings/experience', label: 'Experience', icon: Briefcase },
      { href: '/settings/about', label: 'About', icon: UserRound },
      { href: '/settings/contact', label: 'Contact', icon: Mail },
    ],
  },
  {
    title: 'Customers',
    items: [{ href: '/settings/support', label: 'Support', icon: LifeBuoy }],
  },
  {
    title: 'Settings',
    items: [
      { href: '/settings/theme', label: 'Theme', icon: Palette },
      { href: '/settings/account', label: 'Account', icon: KeyRound },
    ],
  },
];

const allItems = groups.flatMap((g) => g.items);

const isActive = (pathname: string, href: string) =>
  href === '/settings' ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

function breadcrumb(pathname: string) {
  const item = [...allItems].reverse().find((i) => isActive(pathname, i.href)) ?? allItems[0];
  const rest = pathname.slice(item.href.length).split('/').filter(Boolean);
  const sub = rest[0] === 'new' ? 'New' : rest.length ? (item.href === '/settings/support' ? 'Conversation' : 'Edit') : null;
  return { section: item, sub };
}

export function AdminShell({ email, children }: { email: string; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  // The mobile drawer remembers the path it was opened on, so navigating closes it
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (v: boolean) => setOpenOn(v ? pathname : null);
  const { section, sub } = breadcrumb(pathname);
  const unread = useSupportUnread(pathname);

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/settings/login');
    router.refresh();
  }

  const initial = email.charAt(0).toUpperCase() || 'A';

  return (
    <ToastProvider>
    <div className="min-h-screen bg-slate-100/70 text-ink-900">
      {/* Mobile backdrop */}
      {open && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 bg-ink-900/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white ${
          open ? 'flex' : 'hidden'
        } lg:flex`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 px-5">
          <Link href="/settings" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 font-display text-sm font-bold text-white">
              M
            </span>
            <span className="font-display text-base font-semibold">Admin Panel</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="rounded-md p-1.5 text-ink-500 hover:bg-slate-100 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
          {groups.map((group) => (
            <div key={group.title}>
              <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-ink-400">
                {group.title}
              </p>
              <ul className="space-y-0.5">
                {group.items.map(({ href, label, icon: Icon }) => {
                  const active = isActive(pathname, href);
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={active ? 'page' : undefined}
                        className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
                          active
                            ? 'bg-violet-50 text-violet-700'
                            : 'text-ink-700 hover:bg-slate-100 hover:text-ink-900'
                        }`}
                      >
                        <Icon className={`h-[18px] w-[18px] ${active ? 'text-violet-600' : 'text-ink-400'}`} />
                        {label}
                        {href === '/settings/support' && unread > 0 && (
                          <span className="ml-auto rounded-full bg-rose-500 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-white">
                            {unread > 99 ? '99+' : unread}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="shrink-0 border-t border-slate-200 p-3">
          <div className="flex items-center gap-3 rounded-lg px-2 py-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-ink-700">
              {initial}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-ink-400">Signed in as</p>
              <p className="truncate text-sm font-medium" title={email}>
                {email}
              </p>
            </div>
            <button
              type="button"
              onClick={logout}
              title="Log out"
              aria-label="Log out"
              className="rounded-md p-2 text-ink-400 hover:bg-red-50 hover:text-red-600"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main column */}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-white px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="-ml-1 rounded-md p-2 text-ink-700 hover:bg-slate-100 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-sm">
            <Link href="/settings" className="text-ink-500 hover:text-ink-900">
              Admin
            </Link>
            <ChevronRight className="h-4 w-4 shrink-0 text-ink-300" />
            {sub ? (
              <>
                <Link href={section.href} className="truncate text-ink-500 hover:text-ink-900">
                  {section.label}
                </Link>
                <ChevronRight className="h-4 w-4 shrink-0 text-ink-300" />
                <span className="truncate font-medium">{sub}</span>
              </>
            ) : (
              <span className="truncate font-medium">{section.label}</span>
            )}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-ink-700 hover:bg-slate-50"
            >
              <ExternalLink className="h-4 w-4" />
              <span className="hidden sm:inline">View site</span>
            </a>
            <button
              type="button"
              onClick={logout}
              className="hidden items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-ink-500 hover:bg-slate-100 hover:text-ink-900 sm:inline-flex"
            >
              <LogOut className="h-4 w-4" />
              Log out
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
    </ToastProvider>
  );
}

/** Unread support inbox count for the sidebar badge; refreshed every 30s and on navigation. */
function useSupportUnread(pathname: string) {
  const [unread, setUnread] = useState(0);
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      if (document.visibilityState !== 'visible') return;
      try {
        const res = await fetch('/api/support/admin/unread', { cache: 'no-store' });
        if (res.ok && !cancelled) setUnread((await res.json()).unread);
      } catch {
        // ignore; next tick retries
      }
    };
    load();
    const timer = setInterval(load, 30000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [pathname]);
  return unread;
}
