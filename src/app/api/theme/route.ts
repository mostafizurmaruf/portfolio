import { prisma } from '@/lib/prisma';
import { handle, parseBody, requireAdmin, revalidateSite } from '@/lib/api';
import { getTheme } from '@/lib/data';
import { themeSchema } from '@/lib/validation';

export const GET = handle(async () => Response.json(await getTheme()));

export const PUT = handle(async (req: Request) => {
  await requireAdmin();
  const data = await parseBody(req, themeSchema);
  const row = await prisma.theme.upsert({
    where: { id: 1 },
    create: { id: 1, ...data },
    update: data,
  });
  revalidateSite();
  return Response.json({ brandColor: row.brandColor });
});
