import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getContact, getProjects } from '@/lib/data';
import { owner, siteUrl } from '@/data/site';
import { JsonLd } from '@/lib/json-ld';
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
    return { title: 'Project Not Found', robots: { index: false, follow: false } };
  }

  const title = `${project.title} — Case Study`;
  const full = (project.description || project.tagline).replace(/\s+/g, ' ').trim();
  const description = full.length > 160 ? `${full.slice(0, 157).trimEnd()}…` : full;
  const url = `/projects/${project.slug}`;
  const images = project.cover ? [{ url: project.cover, alt: project.title }] : undefined;

  return {
    title,
    description,
    keywords: [project.title, project.category, ...project.tech],
    alternates: { canonical: url },
    openGraph: { type: 'article', siteName: owner.name, url, title, description, images },
    twitter: { card: 'summary_large_image', title, description, images: images?.map((i) => i.url) },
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

  const projectLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    headline: project.tagline || project.title,
    description: project.description,
    url: `${siteUrl}/projects/${project.slug}`,
    image: project.cover ? new URL(project.cover, siteUrl).toString() : undefined,
    genre: project.category,
    keywords: project.tech.join(', '),
    dateCreated: project.year,
    author: { '@type': 'Person', name: owner.name, url: siteUrl },
  };

  return (
    <div className="auto-dark relative min-h-screen overflow-x-hidden bg-page">
      <JsonLd data={projectLd} />
      <AmbientBackground />
      <Navbar />
      <ProjectDetailView project={project} nextProject={nextProject} />
      <Footer contact={contact} name={owner.name} />
    </div>
  );
}
