import { ExperienceForm } from '@/components/settings/ExperienceForm';
import { PageHeader } from '@/components/settings/PageHeader';

export default function NewExperiencePage() {
  return (
    <>
      <PageHeader title="Add experience" />
      <ExperienceForm />
    </>
  );
}
