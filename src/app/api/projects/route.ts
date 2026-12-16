import { prisma } from '@/lib/prisma';
import { handle, parseBody, requireAdmin, revalidateSite } from '@/lib/api';
import type { NextRequest } from 'next/server';
import { getProjects, getProjectsPage, toProject } from '@/lib/data';
import { projectSchema } from '@/lib/validation';

const MAX_PAGE = 24;

// Without `limit`: every project (used by /settings). With `limit` (and optional
// `offset`): one page as { projects, total, nextOffset } for the /projects page.
// `seed` shuffles the list, in the same order for the same seed.
export const GET = handle(async (req: NextRequest) => {
  const params = req.nextUrl.searchParams;
  if (!params.has('limit')) return Response.json(await getProjects());

  const limit = Math.min(Math.max(Number.parseInt(params.get('limit') ?? '', 10) || 8, 1), MAX_PAGE);
  const offset = Math.max(Number.parseInt(params.get('offset') ?? '', 10) || 0, 0);
  const seed = Number.parseInt(params.get('seed') ?? '', 10);
  return Response.json(await getProjectsPage(offset, limit, Number.isNaN(seed) ? undefined : seed));
});

export const POST = handle(async (req: Request) => {
  await requireAdmin();
  const data = await parseBody(req, projectSchema);
  const row = await prisma.project.create({ data });
  revalidateSite();
  return Response.json(toProject(row), { status: 201 });
});
