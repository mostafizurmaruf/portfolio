'use client';
import { useState } from 'react';
import type { ContactData } from '@/lib/types';
import { PdfUpload } from './PdfUpload';
import { Field, RowsInput, SaveBar, Section, TextInput, useSubmit } from './fields';

export function ContactForm({ initial }: { initial: ContactData }) {
  const [d, setD] = useState(initial);
  const { submit, saving, saved, error, fieldErrors: fe } = useSubmit<ContactData>('/api/contact', 'PUT');
  const set = <K extends keyof ContactData>(k: K, v: ContactData[K]) => setD((p) => ({ ...p, [k]: v }));

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        submit(d);
      }}
    >
      <Section title="Contact details" description="Leave a field empty to hide its button.">
        <Field label="Email" error={fe.email}>
          <TextInput type="email" value={d.email} onChange={(e) => set('email', e.target.value)} />
        </Field>
        <Field label="WhatsApp number" hint="Digits only, with country code (e.g. 8801XXXXXXXXX)" error={fe.whatsapp}>
          <TextInput inputMode="numeric" value={d.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} />
        </Field>
        <Field label="Location">
          <TextInput value={d.location} onChange={(e) => set('location', e.target.value)} />
        </Field>
        <Field label="Resume (PDF)" hint="Linked from the Resume button. Remove it to hide the button." error={fe.resumeUrl} full group>
          <PdfUpload value={d.resumeUrl} onChange={(v) => set('resumeUrl', v)} />
        </Field>
      </Section>

      <Section title="Social links">
        <Field label="Links" full error={fe.socials}>
          <RowsInput
            value={d.socials}
            onChange={(v) => set('socials', v)}
            empty={{ label: '', href: '', icon: 'Link' }}
            columns={[
              { key: 'label', label: 'Label', placeholder: 'GitHub' },
              { key: 'href', label: 'URL', placeholder: 'https://github.com/…' },
              { key: 'icon', label: 'Icon', type: 'icon' },
            ]}
            addLabel="Add link"
          />
        </Field>
      </Section>

      <SaveBar saving={saving} saved={saved} error={error} />
    </form>
  );
}
