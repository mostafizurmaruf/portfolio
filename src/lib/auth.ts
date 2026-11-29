import { createHash, randomBytes, scrypt as scryptCb, timingSafeEqual, type BinaryLike } from 'node:crypto';
import { cookies } from 'next/headers';
import { prisma } from './prisma';

/**
 * Admin auth backed by the database: credentials live in `Admin`
 * (scrypt-hashed password) and logins in `Session`. The cookie holds a
 * random token; only its SHA-256 is stored, so no app secret is needed.
 */
import { SESSION_COOKIE } from './auth-cookie';
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

const KEY_LEN = 64;

function scrypt(password: BinaryLike, salt: BinaryLike) {
  return new Promise<Buffer>((resolve, reject) =>
    scryptCb(password, salt, KEY_LEN, (err, key) => (err ? reject(err) : resolve(key))),
  );
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const key = await scrypt(password, salt);
  return `scrypt$${salt.toString('hex')}$${key.toString('hex')}`;
}

export async function verifyPassword(password: string, stored: string) {
  const [scheme, saltHex, keyHex] = stored.split('$');
  if (scheme !== 'scrypt' || !saltHex || !keyHex) return false;
  const expected = Buffer.from(keyHex, 'hex');
  const actual = await scrypt(password, Buffer.from(saltHex, 'hex'));
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

// A valid hash to compare against when the email is unknown, so response
// time doesn't reveal whether an account exists.
let dummyHash: Promise<string> | undefined;
export function getDummyHash() {
  return (dummyHash ??= hashPassword(randomBytes(16).toString('hex')));
}

const hashToken = (token: string) => createHash('sha256').update(token).digest('hex');

/** Creates a session row and sets the cookie. */
export async function startSession(adminId: number) {
  const token = randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE * 1000);

  await prisma.session.deleteMany({ where: { expiresAt: { lt: new Date() } } });
  await prisma.session.create({ data: { id: hashToken(token), adminId, expiresAt } });

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    expires: expiresAt,
  });
}

/** Returns the signed-in admin (without the password hash), or null. */
export async function getCurrentAdmin() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const session = await prisma.session.findUnique({
    where: { id: hashToken(token) },
    include: { admin: { select: { id: true, email: true } } },
  });
  if (!session || session.expiresAt < new Date()) return null;
  return { ...session.admin, sessionId: session.id };
}

export async function endSession() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) await prisma.session.deleteMany({ where: { id: hashToken(token) } });
  store.delete(SESSION_COOKIE);
}
