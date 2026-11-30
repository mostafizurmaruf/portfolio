// Shapes sent to the browser. Safe to import from client components.

export type SupportSenderType = 'customer' | 'admin' | 'system';
export type SupportStatusType = 'open' | 'solved';

export type SupportItemRef = { id: number; name: string };

export type SupportMessageDTO = {
  id: number;
  sender: SupportSenderType;
  body: string;
  attachmentUrl: string;
  createdAt: string;
  item: SupportItemRef | null;
};

export type SupportLicenseDTO = {
  id: number;
  itemId: number;
  itemName: string;
  license: string;
  codeLast4: string;
  soldAt: string;
  supportedUntil: string | null;
  supportActive: boolean;
};

export type SupportInboxDTO = {
  id: number;
  username: string;
  email: string;
  status: SupportStatusType;
  canMessage: boolean;
  licenses: SupportLicenseDTO[];
};

export type SupportPollDTO = {
  status: SupportStatusType;
  messages: SupportMessageDTO[];
};

export const MAX_MESSAGE_LENGTH = 5000;
export const POLL_INTERVAL_MS = 5000;

/** Customer attachments: raster images only, served from /uploads. */
export const ATTACHMENT_URL_RE = /^\/uploads\/[A-Za-z0-9_-]{16}\.(png|jpg|gif|webp|avif)$/;
export const ATTACHMENT_ACCEPT = 'image/png,image/jpeg,image/webp,image/gif,image/avif';
