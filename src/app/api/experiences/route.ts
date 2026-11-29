import { prisma } from '@/lib/prisma';
import { handle, parseBody, requireAdmin, revalidateSite } from '@/lib/api';
import { getExperiences, toExperience } from '@/lib/data';
import { experienceSchema } from '@/lib/validation';

export const GET = handle(async () => Response.json(await getExperiences()));

export const POST = handle(async (req: Request) => {
  await requireAdmin();
  const data = await parseBody(req, experienceSchema);
  const row = await prisma.experience.create({ data });
  revalidateSite();
  return Response.json(toExperience(row), { status: 201 });
});
