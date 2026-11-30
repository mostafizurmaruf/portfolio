import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getInbox, getMessagePage } from '@/lib/support/service';
import { AdminThread } from '@/components/support/AdminThread';

export default async function SupportThreadPage({ params }: PageProps<'/settings/support/[id]'>) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();

  const [inbox, page] = await Promise.all([getInbox(id), getMessagePage(id)]);
  if (!inbox) notFound();
  // Opening the conversation marks it read
  await prisma.supportCustomer.update({ where: { id }, data: { adminReadAt: new Date() } });

  return <AdminThread inbox={inbox} initialMessages={page.messages} initialHasMore={page.hasMore} />;
}
