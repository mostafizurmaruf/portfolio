import type { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';

/** Serves an uploaded file. Ids are random and never reused, so cache forever. */
export async function GET(_req: NextRequest, ctx: RouteContext<'/uploads/[id]'>) {
  const { id } = await ctx.params;
  if (!/^[A-Za-z0-9_-]{16}\.(png|jpg|gif|webp|avif|svg|pdf)$/.test(id)) {
    return new Response('Not found', { status: 404 });
  }

  const file = await prisma.upload.findUnique({ where: { id } });
  if (!file) return new Response('Not found', { status: 404 });

  const headers: Record<string, string> = {
    'Content-Type': file.mime,
    'Content-Length': String(file.size),
    'Cache-Control': 'public, max-age=31536000, immutable',
    'X-Content-Type-Options': 'nosniff',
    'Content-Disposition': 'inline',
  };
  if (file.mime === 'application/pdf') {
    // No sandbox CSP here: it stops Chrome's built-in PDF viewer from rendering.
    // PDF scripts run inside the viewer, not in this site's origin.
    headers['Content-Disposition'] = 'inline; filename="resume.pdf"';
  } else {
    // Opened directly, an (SVG) image can't run scripts or load anything
    headers['Content-Security-Policy'] = "default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'; sandbox";
  }

  return new Response(file.data as Uint8Array<ArrayBuffer>, { headers });
}
