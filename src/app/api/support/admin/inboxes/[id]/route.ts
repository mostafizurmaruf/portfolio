import { z } from 'zod';
import { handle, parseBody, parseId, requireAdmin } from '@/lib/api';
import { getMessagePage, messageSchema, poll, postAdminMessage, setStatus } from '@/lib/support/service';

type Ctx = RouteContext<'/api/support/admin/inboxes/[id]'>;

/**
 * ?after=<id>: polled by the admin thread for newer messages (marks the inbox read).
 * ?before=<id>: older history for infinite scroll, 20 at a time.
 */
export const GET = handle(async (req: Request, ctx: Ctx) => {
  await requireAdmin();
  const id = parseId((await ctx.params).id);
  const params = new URL(req.url).searchParams;
  const before = Number(params.get('before')) || 0;
  if (before > 0) return Response.json(await getMessagePage(id, before));
  const after = Math.max(0, Number(params.get('after')) || 0);
  return Response.json(await poll(id, after, 'admin'));
});

/** Admin reply. */
export const POST = handle(async (req: Request, ctx: Ctx) => {
  await requireAdmin();
  const id = parseId((await ctx.params).id);
  const input = await parseBody(req, messageSchema);
  return Response.json(await postAdminMessage(id, input), { status: 201 });
});

/** Mark solved / reopen. Returns the system message it added (or null). */
export const PATCH = handle(async (req: Request, ctx: Ctx) => {
  await requireAdmin();
  const id = parseId((await ctx.params).id);
  const { status } = await parseBody(req, z.object({ status: z.enum(['open', 'solved']) }));
  return Response.json({ message: await setStatus(id, status) });
});
