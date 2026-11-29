import { ProjectForm } from '@/components/settings/ProjectForm';
import { PageHeader } from '@/components/settings/PageHeader';

export default function NewProjectPage() {
  return (
    <>
      <PageHeader title="New project" />
      <ProjectForm />
    </>
  );
}
