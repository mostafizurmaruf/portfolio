export type UploadKind = 'image' | 'pdf';

export const UPLOAD_RULES: Record<UploadKind, { maxBytes: number; accept: string; label: string }> = {
  image: {
    maxBytes: 5 * 1024 * 1024,
    accept: 'image/png,image/jpeg,image/webp,image/gif,image/avif,image/svg+xml',
    label: 'PNG, JPG, WEBP, GIF, AVIF or SVG image',
  },
  pdf: {
    maxBytes: 10 * 1024 * 1024,
    accept: 'application/pdf',
    label: 'PDF',
  },
};

export const formatMB = (bytes: number) => `${Math.round(bytes / (1024 * 1024))} MB`;

const ascii = (b: Uint8Array, start: number, end: number) => String.fromCharCode(...b.subarray(start, end));

/**
 * Detects the file type from its first bytes rather than trusting the
 * browser-supplied type. SVG is accepted for logos; images are always served
 * with a sandboxing CSP (see /uploads/[id]) so any script inside never runs.
 */
export function sniffFile(b: Uint8Array): { mime: string; ext: string; kind: UploadKind } | null {
  if (b.length < 12) return null;
  if (ascii(b, 0, 5) === '%PDF-') return { mime: 'application/pdf', ext: 'pdf', kind: 'pdf' };
  if (b[0] === 0x89 && ascii(b, 1, 4) === 'PNG') return { mime: 'image/png', ext: 'png', kind: 'image' };
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { mime: 'image/jpeg', ext: 'jpg', kind: 'image' };
  if (ascii(b, 0, 4) === 'GIF8') return { mime: 'image/gif', ext: 'gif', kind: 'image' };
  if (ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 12) === 'WEBP') return { mime: 'image/webp', ext: 'webp', kind: 'image' };
  if (ascii(b, 4, 8) === 'ftyp' && ['avif', 'avis'].includes(ascii(b, 8, 12)))
    return { mime: 'image/avif', ext: 'avif', kind: 'image' };
  if (isSvg(b)) return { mime: 'image/svg+xml', ext: 'svg', kind: 'image' };
  return null;
}

function isSvg(b: Uint8Array) {
  const head = new TextDecoder().decode(b.subarray(0, 1024)).replace(/^﻿/, '').trimStart();
  if (!head.startsWith('<')) return false;
  return /<svg[\s>]/i.test(head);
}
