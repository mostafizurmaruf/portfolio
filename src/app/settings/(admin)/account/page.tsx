import { getCurrentAdmin } from '@/lib/auth';
import { AccountForm } from '@/components/settings/AccountForm';
import { PageHeader } from '@/components/settings/PageHeader';

export default async function AccountSettingsPage() {
  const admin = await getCurrentAdmin();
  return (
    <>
      <PageHeader title="Account" description="Admin login email and password." />
      <AccountForm email={admin?.email ?? ''} />
    </>
  );
}
