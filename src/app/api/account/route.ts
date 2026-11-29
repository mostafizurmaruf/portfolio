import { prisma } from '@/lib/prisma';
import { HttpError, handle, parseBody, requireAdmin } from '@/lib/api';
import { hashPassword, verifyPassword } from '@/lib/auth';
import { accountSchema } from '@/lib/validation';

export const GET = handle(async () => {
  const admin = await requireAdmin();
  return Response.json({ email: admin.email });
});

/** Change login email and/or password. Requires the current password. */
export const PUT = handle(async (req: Request) => {
  const admin = await requireAdmin();
  const { email, currentPassword, newPassword } = await parseBody(req, accountSchema);

  const row = await prisma.admin.findUniqueOrThrow({ where: { id: admin.id } });
  if (!(await verifyPassword(currentPassword, row.passwordHash))) {
    throw new HttpError(422, 'Validation failed', { currentPassword: ['Current password is wrong'] });
  }

  await prisma.admin.update({
    where: { id: admin.id },
    data: { email, ...(newPassword ? { passwordHash: await hashPassword(newPassword) } : {}) },
  });

  // A password change signs out every other device
  if (newPassword) {
    await prisma.session.deleteMany({ where: { adminId: admin.id, id: { not: admin.sessionId } } });
  }

  return Response.json({ email });
});
