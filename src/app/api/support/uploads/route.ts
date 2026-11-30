import { handle } from '@/lib/api';
import { storeUpload } from '@/lib/upload-store';
import { requireSupportCustomer } from '@/lib/support/auth';
import { rateLimit } from '@/lib/support/rate-limit';

/** Screenshot upload for a support message (raster images only, 5 MB). */
export const POST = handle(async (req: Request) => {
  const customerId = await requireSupportCustomer();
  rateLimit(`support-upload:${customerId}`, 20, 60 * 60_000);
  const url = await storeUpload(req, { kind: 'image', allowSvg: false });
  return Response.json({ url }, { status: 201 });
});
