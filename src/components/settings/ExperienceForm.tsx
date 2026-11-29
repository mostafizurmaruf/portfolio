'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { ExperienceItem } from '@/lib/types';
import { ImageUpload } from './ImageUpload';
import { Field, LinesInput, SaveBar, Section, TextInput, useSubmit } from './fields';

const emptyExperience: ExperienceItem = {
  role: '',
  company: '',
  location: '',
  period: '',
  current: false,
  logo: '',
  highlights: [],
  tech: [],
  sortOrder: 0,
};

export function ExperienceForm({ initial }: { initial?: ExperienceItem }) {
  const router = useRouter();
  const isNew = !initial?.id;
  const [d, setD] = useState<ExperienceItem>(initial ?? emptyExperience);
  const { submit, saving, saved, error, fieldErrors: fe } = useSubmit<ExperienceItem>(
    isNew ? '/api/experiences' : `/api/experiences/${initial!.id}`,
    isNew ? 'POST' : 'PUT',
  );
  const set = <K extends keyof ExperienceItem>(k: K, v: ExperienceItem[K]) => setD((p) => ({ ...p, [k]: v }));

  return (
    <form
      className="space-y-6"
      onSubmit={async (e) => {
        e.preventDefault();
        const res = await submit(d);
        if (res && isNew) router.push('/settings/experience');
      }}
    >
      <Section title="Position">
        <Field label="Role" error={fe.role}>
          <TextInput value={d.role} onChange={(e) => set('role', e.target.value)} />
        </Field>
        <Field label="Company" error={fe.company}>
          <TextInput value={d.company} onChange={(e) => set('company', e.target.value)} />
        </Field>
        <Field label="Location">
          <TextInput value={d.location} onChange={(e) => set('location', e.target.value)} />
        </Field>
        <Field label="Period" hint="e.g. Sep 2025 – Present">
          <TextInput value={d.period} onChange={(e) => set('period', e.target.value)} />
        </Field>
        <Field label="Sort order" hint="Lower numbers appear first">
          <TextInput type="number" value={d.sortOrder ?? 0} onChange={(e) => set('sortOrder', Number(e.target.value))} />
        </Field>
        <label className="flex items-center gap-2.5 self-end pb-2.5 text-sm font-medium text-ink-700">
          <input
            type="checkbox"
            checked={!!d.current}
            onChange={(e) => set('current', e.target.checked)}
            className="h-4 w-4 accent-violet-600"
          />
          I currently work here
        </label>
        <Field
          label="Company logo"
          hint="Optional. Wide or square both work — transparent PNG or SVG looks best"
          error={fe.logo}
          full
          group
        >
          <div className="max-w-sm">
            <ImageUpload value={d.logo ?? ''} onChange={(v) => set('logo', v)} aspect="aspect-[2/1]" fit="contain" label="logo" />
          </div>
        </Field>
        <Field label="Highlights" hint="One per line" full>
          <LinesInput rows={6} value={d.highlights} onChange={(v) => set('highlights', v)} />
        </Field>
        <Field label="Tech" hint="One per line" full>
          <LinesInput value={d.tech} onChange={(v) => set('tech', v)} />
        </Field>
      </Section>

      <SaveBar saving={saving} saved={saved} error={error} label={isNew ? 'Add experience' : 'Save changes'} />
    </form>
  );
}
