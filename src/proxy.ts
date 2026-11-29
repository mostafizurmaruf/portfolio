import { NextResponse, type NextRequest } from 'next/server';
import { SESSION_COOKIE } from '@/lib/auth-cookie';

// Optimistic check only (cookie present). The session itself is verified
// against the database in the settings layout and in every write API.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === '/settings/login') return NextResponse.next();

  if (!request.cookies.has(SESSION_COOKIE)) {
    const url = new URL('/settings/login', request.url);
    url.searchParams.set('next', pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/settings', '/settings/:path*'],
};
