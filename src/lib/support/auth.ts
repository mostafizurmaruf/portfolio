import { createHash, randomBytes } from 'node:crypto';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { HttpError } from '@/lib/api';

/**
 * Customer access to the support inbox. Same scheme as admin sessions: the
 * cookie (or e-mailed link) carries a random token, the DB stores its SHA-256.
 */
export const SUPPORT_COOKIE = 'support_session';
const COOKIE_DAYS = 30;
const LINK_DAYS = 14;

export const sha256 = (value: string) => createHash('sha256').update(value).digest('hex');

async function createToken(customerId: number, days: number) {
  const token = randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + days * 86400_000);
  await prisma.supportSession.deleteMany({ where: { expiresAt: { lt: new Date() } } });
  await prisma.supportSession.create({ data: { id: sha256(token), customerId, expiresAt } });
  return { token, expiresAt };
}

async function setCookie(token: string, expiresAt: Date) {
  (await cookies()).set(SUPPORT_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    expires: expiresAt,
  });
}

export async function startSupportSession(customerId: number) {
  const { token, expiresAt } = await createToken(customerId, COOKIE_DAYS);
  await setCookie(token, expiresAt);
}

/** A token for the "open your inbox" link in notification e-mails. */
export async function createLinkToken(customerId: number) {
  return (await createToken(customerId, LINK_DAYS)).token;
}

/** Signs the browser in with an e-mailed link token. Returns false if it is invalid or expired. */
export async function signInWithLinkToken(token: string) {
  const session = await prisma.supportSession.findUnique({ where: { id: sha256(token) } });
  if (!session || session.expiresAt < new Date()) return false;
  await setCookie(token, session.expiresAt);
  return true;
}

export async function getSupportCustomerId() {
  const token = (await cookies()).get(SUPPORT_COOKIE)?.value;
  if (!token) return null;
  const session = await prisma.supportSession.findUnique({ where: { id: sha256(token) } });
  if (!session || session.expiresAt < new Date()) return null;
  return session.customerId;
}

export async function requireSupportCustomer() {
  const id = await getSupportCustomerId();
  if (!id) throw new HttpError(401, 'Your session has expired. Please enter your purchase code again.');
  return id;
}

export async function endSupportSession() {
  const store = await cookies();
  const token = store.get(SUPPORT_COOKIE)?.value;
  if (token) await prisma.supportSession.deleteMany({ where: { id: sha256(token) } });
  store.delete(SUPPORT_COOKIE);
}
