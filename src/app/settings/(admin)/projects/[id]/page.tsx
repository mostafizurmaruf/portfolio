import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { toProject } from '@/lib/data';
import { ProjectForm } from '@/components/settings/ProjectForm';
import { PageHeader } from '@/components/settings/PageHeader';

export default async function EditProjectPage({ params }: PageProps<'/settings/projects/[id]'>) {
  const id = Number((await params).id);
  const row = Number.isInteger(id) ? await prisma.project.findUnique({ where: { id } }) : null;
  if (!row) notFound();

  return (
    <>
      <PageHeader title={`Edit: ${row.title}`} />
      <ProjectForm initial={toProject(row)} />
    </>
  );
}
