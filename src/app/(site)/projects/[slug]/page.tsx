import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getContact, getProjects } from '@/lib/data';
import { owner } from '@/data/site';
import { AmbientBackground } from '@/components/AmbientBackground';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ProjectDetailView } from '@/components/ProjectDetailView';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: PageProps<'/projects/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: `Project Not Found — ${owner.name}` };
  }

  return {
    title: `${project.title} — Case Study | ${owner.name}`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: PageProps<'/projects/[slug]'>) {
  const { slug } = await params;
  const [projects, contact] = await Promise.all([getProjects(), getContact()]);
  const index = projects.findIndex((p) => p.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white">
      <AmbientBackground />
      <Navbar />
      <ProjectDetailView project={project} nextProject={nextProject} />
      <Footer contact={contact} name={owner.name} />
    </div>
  );
}
