import { getTheme } from '@/lib/data';
import { PageHeader } from '@/components/settings/PageHeader';
import { ThemeForm } from '@/components/settings/ThemeForm';

export default async function ThemeSettingsPage() {
  return (
    <>
      <PageHeader title="Theme" description="The brand color used across the whole website." />
      <ThemeForm initial={await getTheme()} />
    </>
  );
}
