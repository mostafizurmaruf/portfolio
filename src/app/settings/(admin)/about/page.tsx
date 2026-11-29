import { getAbout } from '@/lib/data';
import { AboutForm } from '@/components/settings/AboutForm';
import { PageHeader } from '@/components/settings/PageHeader';

export default async function AboutSettingsPage() {
  return (
    <>
      <PageHeader title="About" description="The About me section on the home page." />
      <AboutForm initial={await getAbout()} />
    </>
  );
}
