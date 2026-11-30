import type { NextRequest } from 'next/server';
import { redirect } from 'next/navigation';
import { signInWithLinkToken } from '@/lib/support/auth';

/** Landing for the link in reply e-mails: signs the browser in, then opens the inbox. */
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('token') ?? '';
  const ok = /^[A-Za-z0-9_-]{43}$/.test(token) && (await signInWithLinkToken(token));
  redirect(ok ? '/support' : '/support?link=expired');
}
