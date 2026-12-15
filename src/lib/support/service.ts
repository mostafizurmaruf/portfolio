import { after } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { HttpError } from '@/lib/api';
import { siteUrl } from '@/data/site';
import type { SupportCustomer, SupportLicense, SupportMessage } from '@/generated/prisma/client';
import { EnvatoUnavailableError, PURCHASE_CODE_RE, envatoConfigured, lookupSale, normalizePurchaseCode } from './envato';
import { createLinkToken, sha256 } from './auth';
import { renderMail, sendMail } from './mail';
import {
  ATTACHMENT_URL_RE,
  MAX_MESSAGE_LENGTH,
  type SupportInboxDTO,
  type SupportLicenseDTO,
  type SupportMessageDTO,
  type SupportPollDTO,
  type SupportSenderType,
} from './types';

// ─── Validation ───────────────────────────────────────────────────────────────

export const purchaseCodeField = z
  .string()
  .transform(normalizePurchaseCode)
  .refine((c) => PURCHASE_CODE_RE.test(c), 'That does not look like an Envato purchase code (xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx)');

export const loginSchema = z.object({ purchaseCode: purchaseCodeField });

/** Optional e-mail for reply notifications; empty string turns them off. */
export const notifyEmailSchema = z.object({
  email: z.union([z.literal(''), z.string().trim().toLowerCase().email('Enter a valid e-mail address').max(191)]),
});

export const messageSchema = z
  .object({
    body: z.string().trim().max(MAX_MESSAGE_LENGTH, `Keep messages under ${MAX_MESSAGE_LENGTH} characters`),
    licenseId: z.number().int().positive().nullable().optional(),
    attachmentUrl: z
      .string()
      .refine((u) => u === '' || ATTACHMENT_URL_RE.test(u), 'Invalid attachment')
      .optional()
      .default(''),
  })
  .refine((m) => m.body.length > 0 || m.attachmentUrl.length > 0, { message: 'Write a message or attach an image', path: ['body'] });

// ─── Serialisation ────────────────────────────────────────────────────────────

export const isSupportActive = (l: Pick<SupportLicense, 'supportedUntil'>) =>
  // Old Envato sales have no support end date; treat them as supported.
  !l.supportedUntil || l.supportedUntil > new Date();

export function toLicenseDTO(l: SupportLicense): SupportLicenseDTO {
  return {
    id: l.id,
    itemId: l.itemId,
    itemName: l.itemName,
    license: l.license,
    codeLast4: l.codeLast4,
    soldAt: l.soldAt.toISOString(),
    supportedUntil: l.supportedUntil?.toISOString() ?? null,
    supportActive: isSupportActive(l),
  };
}

type MessageRow = SupportMessage & { license: Pick<SupportLicense, 'id' | 'itemName'> | null };

export function toMessageDTO(m: MessageRow): SupportMessageDTO {
  return {
    id: m.id,
    sender: m.sender,
    body: m.body,
    attachmentUrl: m.attachmentUrl,
    createdAt: m.createdAt.toISOString(),
    item: m.license ? { id: m.license.id, name: m.license.itemName } : null,
  };
}

const messageInclude = { license: { select: { id: true, itemName: true } } } as const;

export async function getInbox(customerId: number): Promise<SupportInboxDTO | null> {
  const c = await prisma.supportCustomer.findUnique({
    where: { id: customerId },
    include: { licenses: { orderBy: { soldAt: 'desc' } } },
  });
  if (!c) return null;
  const licenses = c.licenses.map(toLicenseDTO);
  return {
    id: c.id,
    username: c.envatoUsername,
    email: c.email,
    status: c.status,
    canMessage: licenses.some((l) => l.supportActive),
    licenses,
  };
}

export const MESSAGE_PAGE_SIZE = 20;

/**
 * One page of history, newest page first: the latest `limit` messages, or
 * the `limit` before message `beforeId`. Returned oldest first.
 */
export async function getMessagePage(customerId: number, beforeId?: number, limit = MESSAGE_PAGE_SIZE) {
  const rows = await prisma.supportMessage.findMany({
    where: { customerId, ...(beforeId ? { id: { lt: beforeId } } : {}) },
    orderBy: { id: 'desc' },
    take: limit + 1,
    include: messageInclude,
  });
  const hasMore = rows.length > limit;
  return { messages: rows.slice(0, limit).reverse().map(toMessageDTO), hasMore };
}

/** Messages after `afterId` (all when 0), oldest first. */
export async function getMessages(customerId: number, afterId = 0): Promise<SupportMessageDTO[]> {
  const rows = await prisma.supportMessage.findMany({
    where: { customerId, id: { gt: afterId } },
    orderBy: { id: 'asc' },
    include: messageInclude,
  });
  return rows.map(toMessageDTO);
}

export async function poll(customerId: number, afterId: number, reader: 'customer' | 'admin'): Promise<SupportPollDTO> {
  const [customer, messages] = await Promise.all([
    prisma.supportCustomer.findUnique({ where: { id: customerId }, select: { status: true } }),
    getMessages(customerId, afterId),
  ]);
  if (!customer) throw new HttpError(404, 'Not found');
  // Reading the thread marks it read. Admin polls also signal "admin is
  // viewing", which holds back admin e-mails while a chat is live.
  await prisma.supportCustomer.update({
    where: { id: customerId },
    data: reader === 'admin' ? { adminReadAt: new Date() } : { customerReadAt: new Date() },
  });
  return { status: customer.status, messages };
}

// ─── Purchase verification ────────────────────────────────────────────────────

const REFRESH_AFTER_MS = 24 * 3600_000;

/**
 * Finds or verifies a purchase code and returns its license (with the
 * buyer's inbox). Known codes are re-checked with Envato at most once a day,
 * or sooner once support has run out (the buyer may have renewed). If
 * Envato can't be reached, a code we already know keeps working.
 */
export async function verifyPurchaseCode(code: string) {
  const codeHash = sha256(code);
  const existing = await prisma.supportLicense.findUnique({ where: { codeHash }, include: { customer: true } });

  const stale =
    !existing ||
    Date.now() - existing.verifiedAt.getTime() > REFRESH_AFTER_MS ||
    !isSupportActive(existing);

  if (existing && (!stale || !envatoConfigured())) return existing;
  if (!envatoConfigured()) {
    throw new HttpError(503, 'Purchase verification is not set up yet. Please contact us by e-mail.');
  }

  let sale;
  try {
    sale = await lookupSale(code);
  } catch (err) {
    if (err instanceof EnvatoUnavailableError) {
      console.error('[support] Envato lookup failed:', err.message);
      if (existing) return existing;
      throw new HttpError(503, 'We could not reach Envato to check your code. Please try again in a minute.');
    }
    throw err;
  }

  if (!sale) {
    if (existing) return existing;
    throw new HttpError(404, 'This purchase code was not found for any of our items. Check it and try again.');
  }

  const customer = await prisma.supportCustomer.upsert({
    where: { envatoUsername: sale.buyer },
    create: { envatoUsername: sale.buyer, email: '' },
    update: {},
  });

  const data = {
    itemId: sale.itemId,
    itemName: sale.itemName,
    license: sale.license,
    soldAt: sale.soldAt,
    supportedUntil: sale.supportedUntil,
    verifiedAt: new Date(),
  };
  return prisma.supportLicense.upsert({
    where: { codeHash },
    create: { codeHash, codeLast4: code.slice(-4), customerId: customer.id, ...data },
    update: data,
    include: { customer: true },
  });
}

// ─── Posting ──────────────────────────────────────────────────────────────────

type NewMessage = z.infer<typeof messageSchema>;

export async function postCustomerMessage(customerId: number, input: NewMessage) {
  const customer = await prisma.supportCustomer.findUnique({
    where: { id: customerId },
    include: { licenses: true },
  });
  if (!customer) throw new HttpError(401, 'Your session has expired. Please enter your purchase code again.');
  if (!customer.licenses.some(isSupportActive)) {
    throw new HttpError(403, 'Your support period has ended. Renew support on Envato to send new messages.');
  }
  if (input.licenseId && !customer.licenses.some((l) => l.id === input.licenseId)) {
    throw new HttpError(422, 'Unknown item');
  }

  const now = new Date();
  const [message] = await prisma.$transaction([
    prisma.supportMessage.create({
      data: {
        customerId,
        sender: 'customer',
        body: input.body,
        licenseId: input.licenseId ?? null,
        attachmentUrl: input.attachmentUrl,
      },
      include: messageInclude,
    }),
    // A new message from the customer always reopens the conversation
    prisma.supportCustomer.update({
      where: { id: customerId },
      data: { status: 'open', lastMessageAt: now, customerReadAt: now },
    }),
  ]);

  after(() => notifyAdmin(customer, message));
  return toMessageDTO(message);
}

export async function postAdminMessage(customerId: number, input: NewMessage) {
  const customer = await prisma.supportCustomer.findUnique({ where: { id: customerId }, include: { licenses: true } });
  if (!customer) throw new HttpError(404, 'Not found');
  if (input.licenseId && !customer.licenses.some((l) => l.id === input.licenseId)) {
    throw new HttpError(422, 'Unknown item');
  }

  const now = new Date();
  const [message] = await prisma.$transaction([
    prisma.supportMessage.create({
      data: { customerId, sender: 'admin', body: input.body, licenseId: input.licenseId ?? null, attachmentUrl: input.attachmentUrl },
      include: messageInclude,
    }),
    prisma.supportCustomer.update({ where: { id: customerId }, data: { lastMessageAt: now, adminReadAt: now } }),
  ]);

  after(() => notifyCustomer(customer, message));
  return toMessageDTO(message);
}

export async function setStatus(customerId: number, status: 'open' | 'solved') {
  const customer = await prisma.supportCustomer.findUnique({ where: { id: customerId } });
  if (!customer) throw new HttpError(404, 'Not found');
  if (customer.status === status) return null;

  const now = new Date();
  const body = status === 'solved' ? 'Issue marked as solved' : 'Conversation reopened';
  const [message] = await prisma.$transaction([
    prisma.supportMessage.create({ data: { customerId, sender: 'system', body }, include: messageInclude }),
    prisma.supportCustomer.update({ where: { id: customerId }, data: { status, lastMessageAt: now, adminReadAt: now } }),
  ]);
  return toMessageDTO(message);
}

// ─── E-mail notifications ─────────────────────────────────────────────────────

/** At most one e-mail per inbox in this window, so a burst of messages sends one mail. */
const EMAIL_COOLDOWN_MS = 10 * 60_000;
/** An admin poll in this window means the admin is looking at the thread right now. */
const ADMIN_VIEWING_MS = 30_000;

const excerpt = (m: SupportMessage) => {
  const text = m.body || '(image attached)';
  return text.length > 400 ? `${text.slice(0, 397)}…` : text;
};

const recently = (d: Date | null, ms: number) => Boolean(d && Date.now() - d.getTime() < ms);

async function notifyAdmin(customer: SupportCustomer, message: SupportMessage) {
  const to = process.env.SUPPORT_ADMIN_EMAIL;
  if (!to) {
    console.warn('[support] SUPPORT_ADMIN_EMAIL is not set; skipping admin notification');
    return;
  }
  if (recently(customer.adminReadAt, ADMIN_VIEWING_MS) || recently(customer.adminEmailedAt, EMAIL_COOLDOWN_MS)) return;

  await prisma.supportCustomer.update({ where: { id: customer.id }, data: { adminEmailedAt: new Date() } });
  const { text, html } = await renderMail({
    heading: `New message from ${customer.envatoUsername}`,
    intro: `${customer.envatoUsername}${customer.email ? ` (${customer.email})` : ''} wrote in the support inbox:`,
    quote: excerpt(message),
    buttonLabel: 'Open conversation',
    buttonUrl: `${siteUrl}/settings/support/${customer.id}`,
    footer: 'Further messages in the next 10 minutes will not send another e-mail.',
  });
  await sendMail({ to, subject: `Support: new message from ${customer.envatoUsername}`, text, html });
}

async function notifyCustomer(customer: SupportCustomer, message: SupportMessage) {
  if (!customer.email) return;
  if (recently(customer.customerEmailedAt, EMAIL_COOLDOWN_MS)) return;

  await prisma.supportCustomer.update({ where: { id: customer.id }, data: { customerEmailedAt: new Date() } });
  const token = await createLinkToken(customer.id);
  const { text, html } = await renderMail({
    heading: 'You have a new reply',
    intro: `Hi ${customer.envatoUsername}, support replied to your message:`,
    quote: excerpt(message),
    buttonLabel: 'View reply',
    buttonUrl: `${siteUrl}/support/access?token=${token}`,
    footer: 'This link signs you in to your support inbox and is valid for 14 days. Do not forward this e-mail.',
  });
  await sendMail({ to: customer.email, subject: 'New reply to your support message', text, html });
}

// ─── Admin listing ────────────────────────────────────────────────────────────

export type InboxFilter = 'all' | 'open' | 'solved' | 'unread';

export const isUnreadForAdmin = (c: Pick<SupportCustomer, 'lastMessageAt' | 'adminReadAt'>) =>
  Boolean(c.lastMessageAt && (!c.adminReadAt || c.lastMessageAt > c.adminReadAt));

export async function listInboxes(filter: InboxFilter, q: string) {
  const search = q.trim();
  const rows = await prisma.supportCustomer.findMany({
    where: {
      lastMessageAt: { not: null },
      ...(filter === 'open' || filter === 'solved' ? { status: filter } : {}),
      ...(search
        ? { OR: [{ envatoUsername: { contains: search } }, { email: { contains: search } }] }
        : {}),
    },
    orderBy: { lastMessageAt: 'desc' },
    include: {
      licenses: { select: { itemName: true, supportedUntil: true } },
      messages: { orderBy: { id: 'desc' }, take: 1, select: { body: true, sender: true, attachmentUrl: true } },
    },
    take: 200,
  });
  const list = rows.map((c) => ({
    id: c.id,
    username: c.envatoUsername,
    email: c.email,
    status: c.status,
    lastMessageAt: c.lastMessageAt!.toISOString(),
    unread: isUnreadForAdmin(c),
    items: [...new Set(c.licenses.map((l) => l.itemName))],
    supportActive: c.licenses.some(isSupportActive),
    last: c.messages[0]
      ? { sender: c.messages[0].sender as SupportSenderType, body: c.messages[0].body || '📎 Image' }
      : null,
  }));
  return filter === 'unread' ? list.filter((c) => c.unread) : list;
}

export async function countUnreadForAdmin() {
  const rows = await prisma.supportCustomer.findMany({
    where: { lastMessageAt: { not: null } },
    select: { lastMessageAt: true, adminReadAt: true },
  });
  return rows.filter(isUnreadForAdmin).length;
}
