import { handle, requireAdmin } from '@/lib/api';
import { storeUpload } from '@/lib/upload-store';

/**
 * Upload one file (multipart field "file"). Optional field "kind" is "image"
 * (default) or "pdf" and limits what the field accepts. Returns `{ url }`.
 */
export const POST = handle(async (req: Request) => {
  await requireAdmin();
  const url = await storeUpload(req, { allowKindField: true });
  return Response.json({ url }, { status: 201 });
});
