import { prisma } from '@/lib/prisma';
import { handle, parseBody, requireAdmin, revalidateSite } from '@/lib/api';
import { getContact, toContact } from '@/lib/data';
import { contactSchema } from '@/lib/validation';

export const GET = handle(async () => Response.json(await getContact()));

export const PUT = handle(async (req: Request) => {
  await requireAdmin();
  const data = await parseBody(req, contactSchema);
  const row = await prisma.contact.upsert({
    where: { id: 1 },
    create: { id: 1, ...data },
    update: data,
  });
  revalidateSite();
  return Response.json(toContact(row));
});
