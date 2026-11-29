'use client';
import { useState } from 'react';
import { Field, SaveBar, Section, TextInput, useSubmit } from './fields';

type Payload = { email: string; currentPassword: string; newPassword: string };

export function AccountForm({ email: initialEmail }: { email: string }) {
  const [email, setEmail] = useState(initialEmail);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [mismatch, setMismatch] = useState(false);
  const { submit, saving, saved, error, fieldErrors: fe } = useSubmit<Payload>('/api/account', 'PUT');

  return (
    <form
      className="space-y-6"
      onSubmit={async (e) => {
        e.preventDefault();
        if (newPassword !== confirm) {
          setMismatch(true);
          return;
        }
        setMismatch(false);
        if (await submit({ email, currentPassword, newPassword })) {
          setCurrentPassword('');
          setNewPassword('');
          setConfirm('');
        }
      }}
    >
      <Section title="Login email">
        <Field label="Email" error={fe.email} full>
          <TextInput type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
      </Section>

      <Section title="Change password" description="Leave blank to keep your current password. Changing it signs out other devices.">
        <Field label="New password" hint="At least 8 characters" error={fe.newPassword}>
          <TextInput type="password" autoComplete="new-password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
        </Field>
        <Field label="Confirm new password" error={mismatch ? ["Passwords don't match"] : undefined}>
          <TextInput type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        </Field>
      </Section>

      <Section title="Confirm it's you">
        <Field label="Current password" hint="Required to save any change" error={fe.currentPassword} full>
          <TextInput
            type="password"
            autoComplete="current-password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
        </Field>
      </Section>

      <SaveBar saving={saving} saved={saved} error={mismatch ? null : error} />
    </form>
  );
}
