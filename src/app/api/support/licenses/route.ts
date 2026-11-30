import { HttpError, handle, parseBody } from '@/lib/api';
import { z } from 'zod';
import { requireSupportCustomer } from '@/lib/support/auth';
import { clientIp, rateLimit } from '@/lib/support/rate-limit';
import { purchaseCodeField, toLicenseDTO, verifyPurchaseCode } from '@/lib/support/service';

/** Link another purchase code to the signed-in buyer's inbox. */
export const POST = handle(async (req: Request) => {
  const customerId = await requireSupportCustomer();
  rateLimit(`support-login:${await clientIp()}`, 10, 15 * 60_000);
  const { purchaseCode } = await parseBody(req, z.object({ purchaseCode: purchaseCodeField }));
  const license = await verifyPurchaseCode(purchaseCode);
  if (license.customerId !== customerId) {
    throw new HttpError(409, 'This purchase code belongs to a different Envato account.');
  }
  return Response.json(toLicenseDTO(license), { status: 201 });
});
