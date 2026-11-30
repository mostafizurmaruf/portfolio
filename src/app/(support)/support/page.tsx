import type { Metadata } from 'next';
import { SupportLogin } from '@/components/support/SupportLogin';
import { SupportInbox } from '@/components/support/SupportInbox';
import { getSupportCustomerId } from '@/lib/support/auth';
import { getInbox, getMessagePage } from '@/lib/support/service';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: { absolute: 'Support' },
  description: 'Support for CodeCanyon customers. Sign in with your Envato purchase code.',
  alternates: { canonical: '/support' },
};

export default async function SupportPage({ searchParams }: PageProps<'/support'>) {
  const { link } = await searchParams;
  const customerId = await getSupportCustomerId();
  const [inbox, page] = customerId
    ? await Promise.all([getInbox(customerId), getMessagePage(customerId)])
    : [null, null];

  if (!inbox || !page) return <SupportLogin linkExpired={link === 'expired'} />;
  return <SupportInbox inbox={inbox} initialMessages={page.messages} initialHasMore={page.hasMore} />;
}
