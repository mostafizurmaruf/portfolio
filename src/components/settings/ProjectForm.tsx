'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Project } from '@/lib/types';
import { ImageUpload } from './ImageUpload';
import { Field, LinesInput, SaveBar, Section, Select, TextArea, TextInput, useSubmit } from './fields';

export const emptyProject: Project = {
  slug: '',
  title: '',
  category: '',
  tagline: '',
  year: String(new Date().getFullYear()),
  cover: '',
  device: 'desktop',
  tech: [],
  liveUrl: '',
  description: '',
  challenge: '',
  outcome: '',
  features: [],
  architecture: '',
  role: '',
  duration: '',
  sortOrder: 0,
};

const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export function ProjectForm({ initial }: { initial?: Project }) {
  const router = useRouter();
  const isNew = !initial?.id;
  const [d, setD] = useState<Project>(initial ?? emptyProject);
  // Slug follows the title until it's edited by hand (clearing it re-enables auto)
  const [slugTouched, setSlugTouched] = useState(() => {
    const start = initial ?? emptyProject;
    return start.slug !== '' && start.slug !== slugify(start.title);
  });
  const { submit, saving, saved, error, fieldErrors: fe } = useSubmit<Project>(
    isNew ? '/api/projects' : `/api/projects/${initial!.id}`,
    isNew ? 'POST' : 'PUT',
  );
  const set = <K extends keyof Project>(k: K, v: Project[K]) => setD((p) => ({ ...p, [k]: v }));

  return (
    <form
      className="space-y-6"
      onSubmit={async (e) => {
        e.preventDefault();
        const res = await submit(d);
        if (res && isNew) router.push('/settings/projects');
      }}
    >
      <Section title="Basics">
        <Field label="Title" error={fe.title}>
          <TextInput
            value={d.title}
            onChange={(e) => {
              const title = e.target.value;
              setD((p) => ({ ...p, title, slug: slugTouched ? p.slug : slugify(title) }));
            }}
          />
        </Field>
        <Field
          label="Slug"
          hint={slugTouched ? 'Custom slug · clear it to follow the title again' : 'Auto-filled from the title · /projects/<slug>'}
          error={fe.slug}
        >
          <TextInput
            value={d.slug}
            onChange={(e) => {
              const slug = e.target.value;
              setSlugTouched(slug !== '');
              setD((p) => ({ ...p, slug: slug === '' ? slugify(p.title) : slug }));
            }}
            onBlur={() => setD((p) => ({ ...p, slug: slugify(p.slug) }))}
          />
        </Field>
        <Field label="Category">
          <TextInput value={d.category} onChange={(e) => set('category', e.target.value)} />
        </Field>
        <Field label="Year">
          <TextInput value={d.year} onChange={(e) => set('year', e.target.value)} />
        </Field>
        <Field label="Tagline" full>
          <TextInput value={d.tagline} onChange={(e) => set('tagline', e.target.value)} />
        </Field>
        <Field label="Cover image" hint="Landscape image, around 1600×900 works best" error={fe.cover} full group>
          <div className="max-w-md">
            <ImageUpload value={d.cover} onChange={(v) => set('cover', v)} label="cover" />
          </div>
        </Field>
        <Field label="Device frame">
          <Select value={d.device} onChange={(e) => set('device', e.target.value as Project['device'])}>
            <option value="desktop">Desktop (browser)</option>
            <option value="mobile">Mobile (phone)</option>
          </Select>
        </Field>
        <Field label="Live URL">
          <TextInput value={d.liveUrl} onChange={(e) => set('liveUrl', e.target.value)} />
        </Field>
        <Field label="Your role">
          <TextInput value={d.role} onChange={(e) => set('role', e.target.value)} />
        </Field>
        <Field label="Duration">
          <TextInput value={d.duration} onChange={(e) => set('duration', e.target.value)} />
        </Field>
        <Field label="Tech stack" hint="One per line">
          <LinesInput value={d.tech} onChange={(v) => set('tech', v)} />
        </Field>
        <Field label="Sort order" hint="Lower numbers appear first">
          <TextInput type="number" value={d.sortOrder ?? 0} onChange={(e) => set('sortOrder', Number(e.target.value))} />
        </Field>
      </Section>

      <Section title="Case study">
        <Field label="Description" full>
          <TextArea value={d.description} onChange={(e) => set('description', e.target.value)} />
        </Field>
        <Field label="Challenge">
          <TextArea value={d.challenge} onChange={(e) => set('challenge', e.target.value)} />
        </Field>
        <Field label="Outcome">
          <TextArea value={d.outcome} onChange={(e) => set('outcome', e.target.value)} />
        </Field>
        <Field label="Architecture" full>
          <TextArea value={d.architecture} onChange={(e) => set('architecture', e.target.value)} />
        </Field>
        <Field label="Features" hint="One per line" full>
          <LinesInput value={d.features} onChange={(v) => set('features', v)} />
        </Field>
      </Section>

      <SaveBar saving={saving} saved={saved} error={error} label={isNew ? 'Create project' : 'Save changes'} />
    </form>
  );
}
