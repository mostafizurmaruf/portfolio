import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = {
  title: { default: 'Support', template: '%s | Support' },
};

// Customer support area: its own plain, helpdesk-style shell, separate from
// the portfolio site (no site navbar, footer, smooth scrolling or motion).
export default function SupportLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="auto-dark flex min-h-screen flex-col bg-page-muted text-ink-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-surface">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/logo.png" alt="" width={32} height={32} className="rounded-lg" />
            <span className="font-display text-base font-semibold tracking-tight">
              mostafizur<span className="text-accent-600">maruf</span>
            </span>
          </Link>
          <Link href="/" className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-ink-500 hover:text-ink-900">
            Main website <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
    </div>
  );
}
