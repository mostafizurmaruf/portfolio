import { handle, parseBody } from '@/lib/api';
import { prisma } from '@/lib/prisma';
import { requireSupportCustomer } from '@/lib/support/auth';
import { notifyEmailSchema } from '@/lib/support/service';

/** Set (or clear) the e-mail that reply notifications go to. */
export const PATCH = handle(async (req: Request) => {
  const customerId = await requireSupportCustomer();
  const { email } = await parseBody(req, notifyEmailSchema);
  await prisma.supportCustomer.update({ where: { id: customerId }, data: { email } });
  return Response.json({ email });
});
