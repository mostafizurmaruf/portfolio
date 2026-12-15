'use client';
import { useRef, useState, type FormEvent } from 'react';
import { ImagePlus, Loader2, SendHorizontal, X } from 'lucide-react';
import { ATTACHMENT_ACCEPT, MAX_MESSAGE_LENGTH } from '@/lib/support/types';

export type ComposerPayload = { body: string; licenseId: number | null; attachmentUrl: string };

/**
 * Helpdesk reply box: large textarea (Ctrl/⌘+Enter sends), optional item
 * picker that tags the message with a product, and image attachments that
 * upload first and are sent as a URL.
 */
export function Composer({
  items,
  uploadUrl,
  onSend,
  placeholder,
  submitLabel = 'Send reply',
}: {
  items: { id: number; name: string }[];
  uploadUrl: string;
  onSend: (payload: ComposerPayload) => Promise<string | null>;
  placeholder: string;
  submitLabel?: string;
}) {
  const [body, setBody] = useState('');
  const [licenseId, setLicenseId] = useState<number | null>(items.length === 1 ? items[0].id : null);
  const [attachment, setAttachment] = useState('');
  const [uploading, setUploading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const fileInput = useRef<HTMLInputElement>(null);
  const textarea = useRef<HTMLTextAreaElement>(null);

  async function upload(file: File) {
    setError('');
    setUploading(true);
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('kind', 'image');
      const res = await fetch(uploadUrl, { method: 'POST', body: form });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      setAttachment(data.url);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploading(false);
      if (fileInput.current) fileInput.current.value = '';
    }
  }

  async function submit(e?: FormEvent) {
    e?.preventDefault();
    if (sending || uploading || (!body.trim() && !attachment)) return;
    setSending(true);
    setError('');
    const err = await onSend({ body: body.trim(), licenseId, attachmentUrl: attachment });
    setSending(false);
    if (err) return setError(err);
    setBody('');
    setAttachment('');
    textarea.current?.focus();
  }

  return (
    <form onSubmit={submit}>
      <textarea
        ref={textarea}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        onKeyDown={(e) => {
          // Ctrl/⌘+Enter sends; plain Enter is a new line in a long message
          if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            submit();
          }
        }}
        rows={6}
        maxLength={MAX_MESSAGE_LENGTH}
        placeholder={placeholder}
        aria-label="Message"
        className="block w-full resize-y rounded-lg border border-slate-200 bg-surface px-4 py-3 text-[15px] leading-7 text-ink-900 placeholder:text-ink-400 focus:border-violet-400 focus:outline-none focus:ring-4 focus:ring-tint-100"
      />

      {attachment && (
        <div className="relative mt-3 inline-block">
          {/* eslint-disable-next-line @next/next/no-img-element -- preview of the just-uploaded file */}
          <img src={attachment} alt="Attachment preview" className="h-24 rounded-lg border border-slate-200 object-cover" />
          <button
            type="button"
            onClick={() => setAttachment('')}
            aria-label="Remove attachment"
            className="absolute -right-2 -top-2 rounded-full bg-ink-900 p-1 text-surface hover:bg-ink-700"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-3">
        {items.length > 1 && (
          <select
            value={licenseId ?? ''}
            onChange={(e) => setLicenseId(e.target.value ? Number(e.target.value) : null)}
            aria-label="Item"
            className="min-w-0 max-w-full rounded-lg border border-slate-200 bg-surface px-3 py-2 text-sm text-ink-700 focus:border-violet-400 focus:outline-none sm:max-w-52"
          >
            <option value="">General</option>
            {items.map((i) => (
              <option key={i.id} value={i.id}>
                {i.name}
              </option>
            ))}
          </select>
        )}
        <button
          type="button"
          onClick={() => fileInput.current?.click()}
          disabled={uploading}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-surface px-3 py-2 text-sm font-medium text-ink-700 hover:bg-slate-50 disabled:opacity-50"
        >
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
          Attach image
        </button>
        <input
          ref={fileInput}
          type="file"
          accept={ATTACHMENT_ACCEPT}
          className="hidden"
          onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
        />
        <span className="hidden text-xs text-ink-400 sm:inline">Ctrl + Enter to send</span>
        <button
          type="submit"
          disabled={sending || uploading || (!body.trim() && !attachment)}
          className="ml-auto inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-40"
        >
          {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <SendHorizontal className="h-4 w-4" />}
          {submitLabel}
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </form>
  );
}
