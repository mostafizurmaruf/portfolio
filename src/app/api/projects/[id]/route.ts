import type { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { HttpError, handle, parseBody, parseId, requireAdmin, revalidateSite } from '@/lib/api';
import { toProject } from '@/lib/data';
import { projectSchema } from '@/lib/validation';

type Ctx = RouteContext<'/api/projects/[id]'>;

export const GET = handle(async (_req: NextRequest, ctx: Ctx) => {
  const id = parseId((await ctx.params).id);
  const row = await prisma.project.findUnique({ where: { id } });
  if (!row) throw new HttpError(404, 'Project not found');
  return Response.json(toProject(row));
});

export const PUT = handle(async (req: NextRequest, ctx: Ctx) => {
  await requireAdmin();
  const id = parseId((await ctx.params).id);
  const data = await parseBody(req, projectSchema);
  const row = await prisma.project.update({ where: { id }, data });
  revalidateSite();
  return Response.json(toProject(row));
});

export const DELETE = handle(async (_req: NextRequest, ctx: Ctx) => {
  await requireAdmin();
  const id = parseId((await ctx.params).id);
  await prisma.project.delete({ where: { id } });
  revalidateSite();
  return new Response(null, { status: 204 });
});
