import { prisma } from '@/lib/prisma';
import { HttpError, handle, parseBody } from '@/lib/api';
import { getDummyHash, startSession, verifyPassword } from '@/lib/auth';
import { loginSchema } from '@/lib/validation';

export const POST = handle(async (req: Request) => {
  const { email, password } = await parseBody(req, loginSchema);
  const admin = await prisma.admin.findUnique({ where: { email } });

  // Always run a hash comparison so timing doesn't reveal unknown emails
  const ok = await verifyPassword(password, admin?.passwordHash ?? (await getDummyHash()));
  if (!admin || !ok) throw new HttpError(401, 'Wrong email or password');

  await startSession(admin.id);
  return Response.json({ ok: true });
});
