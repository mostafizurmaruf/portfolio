import { handle, parseBody } from '@/lib/api';
import { endSupportSession, startSupportSession } from '@/lib/support/auth';
import { clientIp, rateLimit } from '@/lib/support/rate-limit';
import { loginSchema, verifyPurchaseCode } from '@/lib/support/service';

/** Sign in to the support inbox with a purchase code. */
export const POST = handle(async (req: Request) => {
  rateLimit(`support-login:${await clientIp()}`, 10, 15 * 60_000);
  const { purchaseCode } = await parseBody(req, loginSchema);
  const license = await verifyPurchaseCode(purchaseCode);
  await startSupportSession(license.customerId);
  return Response.json({ ok: true });
});

export const DELETE = handle(async () => {
  await endSupportSession();
  return Response.json({ ok: true });
});
