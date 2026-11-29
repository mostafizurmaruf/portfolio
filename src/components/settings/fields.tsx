'use client';
import { useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowDown, ArrowUp, Check, Plus, Trash2 } from 'lucide-react';
import { iconNames } from '@/lib/icons';

export type FieldErrors = Record<string, string[] | undefined>;

const inputCls =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-ink-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100';

export function Section({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 className="font-semibold text-ink-900">{title}</h2>
        {description && <p className="mt-0.5 text-sm text-ink-500">{description}</p>}
      </div>
      <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}

export function Field({
  label,
  hint,
  error,
  full,
  group,
  children,
}: {
  label: string;
  hint?: string;
  error?: string[];
  full?: boolean;
  /** Render as a <div> — for controls that contain their own buttons (e.g. uploads) */
  group?: boolean;
  children: ReactNode;
}) {
  const Tag = group ? 'div' : 'label';
  return (
    <Tag className={`block ${full ? 'sm:col-span-2' : ''}`}>
      <span className="mb-1.5 block text-sm font-medium text-ink-700">{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-ink-400">{hint}</span>}
      {error && <span className="mt-1 block text-xs font-medium text-red-600">{error.join(', ')}</span>}
    </Tag>
  );
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={inputCls} />;
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea rows={4} {...props} className={`${inputCls} resize-y leading-relaxed`} />;
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={inputCls} />;
}

/** Edits a string[] as one item per line. */
export function LinesInput({
  value,
  onChange,
  rows = 4,
  placeholder,
}: {
  value: string[];
  onChange: (v: string[]) => void;
  rows?: number;
  placeholder?: string;
}) {
  const [text, setText] = useState(value.join('\n'));
  return (
    <TextArea
      rows={rows}
      value={text}
      placeholder={placeholder}
      onChange={(e) => {
        setText(e.target.value);
        onChange(e.target.value.split('\n').map((l) => l.trim()).filter(Boolean));
      }}
    />
  );
}

export interface RowColumn<T> {
  key: keyof T & string;
  label: string;
  type?: 'text' | 'icon';
  placeholder?: string;
}

/** Repeatable rows of small objects (stats, social links…). */
export function RowsInput<T extends Record<string, string>>({
  value,
  onChange,
  columns,
  empty,
  addLabel = 'Add row',
}: {
  value: T[];
  onChange: (v: T[]) => void;
  columns: RowColumn<T>[];
  empty: T;
  addLabel?: string;
}) {
  const update = (i: number, key: keyof T, v: string) =>
    onChange(value.map((row, idx) => (idx === i ? { ...row, [key]: v } : row)));
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= value.length) return;
    const next = [...value];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  return (
    <div className="space-y-2.5">
      {value.map((row, i) => (
        <div key={i} className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2.5 sm:flex-row sm:items-center">
          <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-[repeat(auto-fit,minmax(0,1fr))]">
            {columns.map((col) =>
              col.type === 'icon' ? (
                <Select key={col.key} aria-label={col.label} value={row[col.key]} onChange={(e) => update(i, col.key, e.target.value)}>
                  {iconNames.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </Select>
              ) : (
                <TextInput
                  key={col.key}
                  aria-label={col.label}
                  placeholder={col.placeholder ?? col.label}
                  value={row[col.key]}
                  onChange={(e) => update(i, col.key, e.target.value)}
                />
              ),
            )}
          </div>
          <div className="flex shrink-0 gap-1">
            <IconBtn label="Move up" onClick={() => move(i, -1)} disabled={i === 0}>
              <ArrowUp className="h-4 w-4" />
            </IconBtn>
            <IconBtn label="Move down" onClick={() => move(i, 1)} disabled={i === value.length - 1}>
              <ArrowDown className="h-4 w-4" />
            </IconBtn>
            <IconBtn label="Remove" danger onClick={() => onChange(value.filter((_, idx) => idx !== i))}>
              <Trash2 className="h-4 w-4" />
            </IconBtn>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...value, { ...empty }])}
        className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-sm font-medium text-violet-700 hover:border-violet-300 hover:bg-violet-50"
      >
        <Plus className="h-4 w-4" />
        {addLabel}
      </button>
    </div>
  );
}

function IconBtn({
  label,
  danger,
  children,
  ...rest
}: { label: string; danger?: boolean; children: ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      {...rest}
      className={`flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-ink-500 hover:text-ink-900 disabled:opacity-30 ${
        danger ? 'hover:border-red-200 hover:bg-red-50 hover:text-red-600' : 'hover:border-violet-200'
      }`}
    >
      {children}
    </button>
  );
}

/** Sends JSON to the API and tracks saving / error / field-error state. */
export function useSubmit<T>(url: string, method: 'POST' | 'PUT') {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function submit(data: T): Promise<unknown | null> {
    setSaving(true);
    setSaved(false);
    setError(null);
    setFieldErrors({});
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (res.status === 401) {
        router.push(`/settings/login?next=${encodeURIComponent(window.location.pathname)}`);
        return null;
      }
      if (!res.ok) {
        setError(body.error ?? 'Something went wrong');
        setFieldErrors(body.details ?? {});
        return null;
      }
      setSaved(true);
      router.refresh();
      return body;
    } catch {
      setError('Network error');
      return null;
    } finally {
      setSaving(false);
    }
  }

  return { submit, saving, saved, error, fieldErrors };
}

export function SaveBar({ saving, saved, error, label = 'Save changes' }: { saving: boolean; saved: boolean; error: string | null; label?: string }) {
  return (
    <div className="sticky bottom-0 z-10 flex flex-wrap items-center justify-end gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3">
      {error && <p className="mr-auto text-sm font-medium text-red-600">{error}</p>}
      {saved && !error && (
        <p className="mr-auto inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600">
          <Check className="h-4 w-4" /> Saved
        </p>
      )}
      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-60"
      >
        {saving ? 'Saving…' : label}
      </button>
    </div>
  );
}
