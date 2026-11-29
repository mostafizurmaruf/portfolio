import { prisma } from '@/lib/prisma';
import { handle, parseBody, requireAdmin, revalidateSite } from '@/lib/api';
import { getProjects, toProject } from '@/lib/data';
import { projectSchema } from '@/lib/validation';

export const GET = handle(async () => Response.json(await getProjects()));

export const POST = handle(async (req: Request) => {
  await requireAdmin();
  const data = await parseBody(req, projectSchema);
  const row = await prisma.project.create({ data });
  revalidateSite();
  return Response.json(toProject(row), { status: 201 });
});
