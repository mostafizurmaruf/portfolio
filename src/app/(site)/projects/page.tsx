import type { Metadata } from 'next';
import { getContact, getProjectsPage } from '@/lib/data';
import { newShuffleSeed } from '@/lib/shuffle';
import { owner } from '@/data/site';
import { AmbientBackground } from '@/components/AmbientBackground';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ProjectsArchive } from '@/components/ProjectsArchive';

// Projects are edited from /settings, so render from the database on each request.
export const dynamic = 'force-dynamic';

const PAGE_SIZE = 8;

export const metadata: Metadata = {
  title: 'Projects',
  description: `Websites, mobile apps and backends built by ${owner.name}.`,
  alternates: { canonical: '/projects' },
};

export default async function ProjectsPage() {
  const seed = newShuffleSeed();
  const [initial, contact] = await Promise.all([getProjectsPage(0, PAGE_SIZE, seed), getContact()]);

  return (
    <div className="auto-dark relative min-h-screen overflow-x-hidden bg-page">
      <AmbientBackground />
      <Navbar />
      <main>
        <ProjectsArchive initial={initial} seed={seed} pageSize={PAGE_SIZE} />
      </main>
      <Footer contact={contact} name={owner.name} />
    </div>
  );
}
