'use client';
import { useState } from 'react';
import type { AboutData } from '@/lib/types';
import { ImageUpload } from './ImageUpload';
import { Field, LinesInput, RowsInput, SaveBar, Section, TextArea, TextInput, useSubmit } from './fields';

export function AboutForm({ initial }: { initial: AboutData }) {
  const [d, setD] = useState(initial);
  const { submit, saving, saved, error, fieldErrors: fe } = useSubmit<AboutData>('/api/about', 'PUT');
  const set = <K extends keyof AboutData>(k: K, v: AboutData[K]) => setD((p) => ({ ...p, [k]: v }));

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        submit(d);
      }}
    >
      <Section title="Heading">
        <Field label="Eyebrow" error={fe.eyebrow}>
          <TextInput value={d.eyebrow} onChange={(e) => set('eyebrow', e.target.value)} />
        </Field>
        <Field label="Title" error={fe.title}>
          <TextInput value={d.title} onChange={(e) => set('title', e.target.value)} />
        </Field>
        <Field label="Description" full>
          <TextArea rows={2} value={d.description} onChange={(e) => set('description', e.target.value)} />
        </Field>
      </Section>

      <Section title="Bio card">
        <Field label="Avatar image" hint="Square image works best" error={fe.avatarUrl} group>
          <div className="max-w-[200px]">
            <ImageUpload value={d.avatarUrl} onChange={(v) => set('avatarUrl', v)} aspect="aspect-square" label="avatar" />
          </div>
        </Field>
        <Field label="Location">
          <TextInput value={d.location} onChange={(e) => set('location', e.target.value)} />
        </Field>
        <Field label="Bio paragraphs" hint="One paragraph per line" full>
          <LinesInput rows={6} value={d.bio} onChange={(v) => set('bio', v)} />
        </Field>
        <Field label="How I work (traits)" hint="One per line">
          <LinesInput value={d.traits} onChange={(v) => set('traits', v)} />
        </Field>
        <Field label="Core focus areas" hint="One per line">
          <LinesInput value={d.focusAreas} onChange={(v) => set('focusAreas', v)} />
        </Field>
      </Section>

      <Section title="Stat cards">
        <Field label="Stats" full>
          <RowsInput
            value={d.stats}
            onChange={(v) => set('stats', v)}
            empty={{ value: '', label: '', sub: '', icon: 'Star' }}
            columns={[
              { key: 'value', label: 'Value', placeholder: '5+' },
              { key: 'label', label: 'Label', placeholder: 'Years of experience' },
              { key: 'sub', label: 'Sub text', placeholder: 'Web & mobile' },
              { key: 'icon', label: 'Icon', type: 'icon' },
            ]}
            addLabel="Add stat"
          />
        </Field>
      </Section>

      <SaveBar saving={saving} saved={saved} error={error} />
    </form>
  );
}
