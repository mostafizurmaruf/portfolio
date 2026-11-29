'use client';
import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ImagePlus, RefreshCw, Trash2 } from 'lucide-react';
import { UPLOAD_RULES } from '@/lib/uploads';

const rules = UPLOAD_RULES.image;

/** Image picker that uploads to /api/uploads and stores the returned URL. */
export function ImageUpload({
  value,
  onChange,
  aspect = 'aspect-video',
  label = 'image',
  fit = 'cover',
}: {
  value: string;
  onChange: (url: string) => void;
  /** Tailwind aspect class for the preview box */
  aspect?: string;
  label?: string;
  /** 'contain' shows the whole image (logos); 'cover' fills the box (photos) */
  fit?: 'cover' | 'contain';
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function upload(file: File | undefined) {
    if (!file) return;
    setError(null);
    if (file.size > rules.maxBytes) {
      setError('Image must be 5 MB or smaller');
      return;
    }
    setUploading(true);
    try {
      const form = new FormData();
      form.append('kind', 'image');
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
      onChange(body.url);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  const pick = () => inputRef.current?.click();

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept={rules.accept}
        className="hidden"
        onChange={(e) => upload(e.target.files?.[0])}
      />

      <div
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
        className={`relative overflow-hidden rounded-lg border-2 border-dashed ${aspect} ${
          dragging ? 'border-violet-500 bg-violet-50' : 'border-slate-300 bg-slate-50'
        }`}
      >
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={value}
            alt=""
            className={`absolute inset-0 h-full w-full ${fit === 'contain' ? 'bg-white object-contain p-4' : 'object-cover'}`}
          />
        ) : (
          <button
            type="button"
            onClick={pick}
            disabled={uploading}
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center hover:bg-slate-100"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-violet-600 ring-1 ring-slate-200">
              <ImagePlus className="h-5 w-5" />
            </span>
            <span className="text-sm font-medium text-ink-700">
              <span className="text-violet-700">Click to upload</span> or drag &amp; drop
            </span>
            <span className="text-xs text-ink-400">{fit === 'contain' ? 'PNG, SVG, JPG or WEBP' : 'PNG, JPG, WEBP, GIF or AVIF'} · max 5 MB</span>
          </button>
        )}

        {uploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 text-sm font-medium text-ink-700">
            Uploading…
          </div>
        )}
      </div>

      {value && (
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={pick}
            disabled={uploading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-ink-700 hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw className="h-4 w-4" />
            Replace {label}
          </button>
          <button
            type="button"
            onClick={() => onChange('')}
            disabled={uploading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-red-600 hover:border-red-200 hover:bg-red-50 disabled:opacity-50"
          >
            <Trash2 className="h-4 w-4" />
            Remove
          </button>
        </div>
      )}

      {error && <p className="mt-2 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}
