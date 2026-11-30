import { randomBytes } from 'node:crypto';
import { prisma } from '@/lib/prisma';
import { HttpError } from '@/lib/api';
import { UPLOAD_RULES, formatMB, sniffFile, type UploadKind } from '@/lib/uploads';

/**
 * Validates the multipart field "file" and stores it in the Upload table.
 * Returns the public URL (/uploads/<id>).
 */
export async function storeUpload(req: Request, opts: { kind?: UploadKind; allowKindField?: boolean; allowSvg?: boolean } = {}) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    throw new HttpError(400, 'Expected multipart form data');
  }

  let kind: UploadKind = opts.kind ?? 'image';
  if (opts.allowKindField) {
    const kindRaw = form.get('kind') ?? 'image';
    if (kindRaw !== 'image' && kindRaw !== 'pdf') throw new HttpError(400, 'kind must be "image" or "pdf"');
    kind = kindRaw;
  }
  const rules = UPLOAD_RULES[kind];

  const file = form.get('file');
  if (!(file instanceof File) || file.size === 0) throw new HttpError(400, 'No file uploaded');
  if (file.size > rules.maxBytes) {
    throw new HttpError(413, `File must be ${formatMB(rules.maxBytes)} or smaller`);
  }

  const data = new Uint8Array(await file.arrayBuffer());
  const type = sniffFile(data);
  const svgBlocked = type?.ext === 'svg' && opts.allowSvg === false;
  if (!type || type.kind !== kind || svgBlocked) {
    throw new HttpError(415, svgBlocked ? 'Only PNG, JPG, WEBP, GIF or AVIF images are allowed' : `Only a ${rules.label} is allowed here`);
  }

  const id = `${randomBytes(12).toString('base64url')}.${type.ext}`;
  await prisma.upload.create({ data: { id, mime: type.mime, size: data.length, data } });
  return `/uploads/${id}`;
}
