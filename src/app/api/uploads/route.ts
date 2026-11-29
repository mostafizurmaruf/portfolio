import { randomBytes } from 'node:crypto';
import { prisma } from '@/lib/prisma';
import { HttpError, handle, requireAdmin } from '@/lib/api';
import { UPLOAD_RULES, formatMB, sniffFile, type UploadKind } from '@/lib/uploads';

/**
 * Upload one file (multipart field "file"). Optional field "kind" is "image"
 * (default) or "pdf" and limits what the field accepts. Returns `{ url }`.
 */
export const POST = handle(async (req: Request) => {
  await requireAdmin();

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    throw new HttpError(400, 'Expected multipart form data');
  }

  const kindRaw = form.get('kind') ?? 'image';
  if (kindRaw !== 'image' && kindRaw !== 'pdf') throw new HttpError(400, 'kind must be "image" or "pdf"');
  const kind: UploadKind = kindRaw;
  const rules = UPLOAD_RULES[kind];

  const file = form.get('file');
  if (!(file instanceof File) || file.size === 0) throw new HttpError(400, 'No file uploaded');
  if (file.size > rules.maxBytes) {
    throw new HttpError(413, `File must be ${formatMB(rules.maxBytes)} or smaller`);
  }

  const data = new Uint8Array(await file.arrayBuffer());
  const type = sniffFile(data);
  if (!type || type.kind !== kind) throw new HttpError(415, `Only a ${rules.label} is allowed here`);

  const id = `${randomBytes(12).toString('base64url')}.${type.ext}`;
  await prisma.upload.create({ data: { id, mime: type.mime, size: data.length, data } });

  return Response.json({ url: `/uploads/${id}` }, { status: 201 });
});
