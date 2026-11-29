'use client';
import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ExternalLink, FileText, FileUp, RefreshCw, Trash2 } from 'lucide-react';
import { UPLOAD_RULES, formatMB } from '@/lib/uploads';

const rules = UPLOAD_RULES.pdf;

/** PDF picker (e.g. resume) that uploads to /api/uploads and stores the returned URL. */
export function PdfUpload({ value, onChange }: { value: string; onChange: (url: string) => void }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  async function upload(file: File | undefined) {
    if (!file) return;
    setError(null);
    if (file.size > rules.maxBytes) {
      setError(`PDF must be ${formatMB(rules.maxBytes)} or smaller`);
      return;
    }
    setUploading(true);
    try {
      const form = new FormData();
      form.append('kind', 'pdf');
      form.append('file', file);
      const res = await fetch('/api/uploads', { method: 'POST', body: form });
      const body = await res.json().catch(() => ({}));
      if (res.status === 401) {
        router.push('/settings/login');
        return;
      }
      if (!res.ok) {
        setError(body.error ?? 'Upload failed');
        return;
      }
      setFileName(file.name);
      onChange(body.url);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  const pick = () => inputRef.current?.click();
  const shownName = fileName ?? value.split('/').pop() ?? value;

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept={rules.accept}
        className="hidden"
        onChange={(e) => upload(e.target.files?.[0])}
      />

      {value ? (
        <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-3 sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
              <FileText className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-ink-900">{shownName}</p>
              <p className="text-xs text-ink-500">{uploading ? 'Uploading…' : 'PDF'}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={value}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-ink-700 hover:bg-slate-50"
            >
              <ExternalLink className="h-4 w-4" />
              Open
            </a>
            <button
              type="button"
              onClick={pick}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-ink-700 hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw className="h-4 w-4" />
              Replace
            </button>
            <button
              type="button"
              onClick={() => {
                setFileName(null);
                onChange('');
              }}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-red-600 hover:border-red-200 hover:bg-red-50 disabled:opacity-50"
            >
              <Trash2 className="h-4 w-4" />
              Remove
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={pick}
          disabled={uploading}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            upload(e.dataTransfer.files?.[0]);
          }}
          className={`flex w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-4 py-8 text-center ${
            dragging ? 'border-violet-500 bg-violet-50' : 'border-slate-300 bg-slate-50 hover:bg-slate-100'
          }`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-violet-600 ring-1 ring-slate-200">
            <FileUp className="h-5 w-5" />
          </span>
          <span className="text-sm font-medium text-ink-700">
            {uploading ? (
              'Uploading…'
            ) : (
              <>
                <span className="text-violet-700">Click to upload</span> or drag &amp; drop
              </>
            )}
          </span>
          <span className="text-xs text-ink-400">PDF · max {formatMB(rules.maxBytes)}</span>
        </button>
      )}

      {error && <p className="mt-2 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}
