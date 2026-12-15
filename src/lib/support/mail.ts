import nodemailer, { type Transporter } from 'nodemailer';
import { getTheme } from '@/lib/data';
import { buildPalette } from '@/lib/theme';

/**
 * Sends e-mail through SMTP (cPanel mail works). Without SMTP_HOST the
 * message is printed to the server console instead, so local development
 * needs no mail server.
 */
let transporter: Transporter | null | undefined;

function getTransporter() {
  if (transporter !== undefined) return transporter;
  const host = process.env.SMTP_HOST;
  if (!host) return (transporter = null);
  const port = Number(process.env.SMTP_PORT || 465);
  transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
  return transporter;
}

export type Mail = { to: string; subject: string; text: string; html: string };

export async function sendMail(mail: Mail) {
  const t = getTransporter();
  if (!t) {
    console.log(`\n[support mail → ${mail.to}] ${mail.subject}\n${mail.text}\n`);
    return;
  }
  try {
    await t.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      ...mail,
    });
  } catch (err) {
    console.error('[support mail] failed to send', err);
  }
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** A minimal, mail-client-safe layout: heading, quoted message, one button. */
export async function renderMail({ heading, intro, quote, buttonLabel, buttonUrl, footer }: {
  heading: string;
  intro: string;
  quote: string;
  buttonLabel: string;
  buttonUrl: string;
  footer: string;
}): Promise<{ text: string; html: string }> {
  const palette = buildPalette((await getTheme()).brandColor);
  const text = `${heading}\n\n${intro}\n\n> ${quote.split('\n').join('\n> ')}\n\n${buttonLabel}: ${buttonUrl}\n\n${footer}`;
  const html = `<!doctype html><html><body style="margin:0;background:#f4f2fb;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#1e1b2e">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:14px;border:1px solid #e7e3f5">
<tr><td style="padding:28px 28px 8px"><h1 style="margin:0;font-size:20px">${escapeHtml(heading)}</h1>
<p style="margin:12px 0 0;font-size:15px;line-height:1.55;color:#4a4560">${escapeHtml(intro)}</p></td></tr>
<tr><td style="padding:16px 28px"><div style="border-left:3px solid ${palette[600]};background:${palette[50]};padding:12px 14px;border-radius:6px;font-size:14px;line-height:1.55;white-space:pre-wrap">${escapeHtml(quote)}</div></td></tr>
<tr><td style="padding:8px 28px 28px"><a href="${escapeHtml(buttonUrl)}" style="display:inline-block;background:${palette[600]};color:#ffffff;text-decoration:none;font-weight:600;font-size:14px;padding:11px 20px;border-radius:9px">${escapeHtml(buttonLabel)}</a>
<p style="margin:20px 0 0;font-size:12px;color:#8a85a0">${escapeHtml(footer)}</p></td></tr>
</table></td></tr></table></body></html>`;
  return { text, html };
}
