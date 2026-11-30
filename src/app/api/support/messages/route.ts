import { handle, parseBody } from '@/lib/api';
import { requireSupportCustomer } from '@/lib/support/auth';
import { rateLimit } from '@/lib/support/rate-limit';
import { getMessagePage, messageSchema, poll, postCustomerMessage } from '@/lib/support/service';

const afterParam = (req: Request) => Math.max(0, Number(new URL(req.url).searchParams.get('after')) || 0);

/**
 * ?after=<id>: polled by the inbox for newer messages, plus the status.
 * ?before=<id>: older history for infinite scroll, 20 at a time.
 */
export const GET = handle(async (req: Request) => {
  const customerId = await requireSupportCustomer();
  const before = Number(new URL(req.url).searchParams.get('before')) || 0;
  if (before > 0) return Response.json(await getMessagePage(customerId, before));
  return Response.json(await poll(customerId, afterParam(req), 'customer'));
});

export const POST = handle(async (req: Request) => {
  const customerId = await requireSupportCustomer();
  rateLimit(`support-msg:${customerId}`, 30, 10 * 60_000);
  const input = await parseBody(req, messageSchema);
  return Response.json(await postCustomerMessage(customerId, input), { status: 201 });
});
