import type { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { HttpError, handle, parseBody, parseId, requireAdmin, revalidateSite } from '@/lib/api';
import { toExperience } from '@/lib/data';
import { experienceSchema } from '@/lib/validation';

type Ctx = RouteContext<'/api/experiences/[id]'>;

export const GET = handle(async (_req: NextRequest, ctx: Ctx) => {
  const id = parseId((await ctx.params).id);
  const row = await prisma.experience.findUnique({ where: { id } });
  if (!row) throw new HttpError(404, 'Experience not found');
  return Response.json(toExperience(row));
});

export const PUT = handle(async (req: NextRequest, ctx: Ctx) => {
  await requireAdmin();
  const id = parseId((await ctx.params).id);
  const data = await parseBody(req, experienceSchema);
  const row = await prisma.experience.update({ where: { id }, data });
  revalidateSite();
  return Response.json(toExperience(row));
});

export const DELETE = handle(async (_req: NextRequest, ctx: Ctx) => {
  await requireAdmin();
  const id = parseId((await ctx.params).id);
  await prisma.experience.delete({ where: { id } });
  revalidateSite();
  return new Response(null, { status: 204 });
});
