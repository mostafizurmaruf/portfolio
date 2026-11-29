import type { Metadata } from 'next';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getCurrentAdmin } from '@/lib/auth';
import { LoginForm } from '@/components/settings/LoginForm';

export const metadata: Metadata = { title: 'Settings login', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function LoginPage() {
  if (await getCurrentAdmin()) redirect('/settings');
  const needsSetup = (await prisma.admin.count()) === 0;

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100/70 px-4">
      <Suspense>
        <LoginForm setup={needsSetup} />
      </Suspense>
    </div>
  );
}
