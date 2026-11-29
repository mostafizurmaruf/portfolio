import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { toExperience } from '@/lib/data';
import { ExperienceForm } from '@/components/settings/ExperienceForm';
import { PageHeader } from '@/components/settings/PageHeader';

export default async function EditExperiencePage({ params }: PageProps<'/settings/experience/[id]'>) {
  const id = Number((await params).id);
  const row = Number.isInteger(id) ? await prisma.experience.findUnique({ where: { id } }) : null;
  if (!row) notFound();

  return (
    <>
      <PageHeader title={`Edit: ${row.role}`} />
      <ExperienceForm initial={toExperience(row)} />
    </>
  );
}
