import { prisma } from '@/lib/prisma';
import { HttpError, handle, parseBody } from '@/lib/api';
import { hashPassword, startSession } from '@/lib/auth';
import { setupSchema } from '@/lib/validation';

/** First-run only: creates the admin account while none exists. */
export const POST = handle(async (req: Request) => {
  const { email, password } = await parseBody(req, setupSchema);
  const passwordHash = await hashPassword(password);

  const admin = await prisma.$transaction(async (tx) => {
    if ((await tx.admin.count()) > 0) throw new HttpError(403, 'Admin account already exists');
    return tx.admin.create({ data: { email, passwordHash } });
  });

  await startSession(admin.id);
  return Response.json({ ok: true }, { status: 201 });
});
