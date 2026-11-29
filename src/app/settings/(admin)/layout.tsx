import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/settings/AdminShell';
import { getCurrentAdmin } from '@/lib/auth';

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default async function SettingsLayout({ children }: LayoutProps<'/settings'>) {
  const admin = await getCurrentAdmin();
  if (!admin) redirect('/settings/login');

  return <AdminShell email={admin.email}>{children}</AdminShell>;
}
