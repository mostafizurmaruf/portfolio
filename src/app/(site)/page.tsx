import { AmbientBackground } from '@/components/AmbientBackground';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { ToolsMarquee } from '@/components/ToolsMarquee';
import { Experience } from '@/components/Experience';
import { About } from '@/components/About';
import { Footer } from '@/components/Footer';
import { getAbout, getContact, getExperiences, getProjects } from '@/lib/data';
import { owner } from '@/data/site';

// Content is edited from /settings, so render from the database on each request.
export const dynamic = 'force-dynamic';

export default async function Home() {
  const [projects, experiences, about, contact] = await Promise.all([
    getProjects(),
    getExperiences(),
    getAbout(),
    getContact(),
  ]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white">
      <AmbientBackground />
      <Navbar />
      <main>
        <Hero />
        <Projects projects={projects} />
        <ToolsMarquee />
        <Experience experiences={experiences} />
        <About about={about} name={owner.name} role={owner.role} />
      </main>
      <Footer contact={contact} name={owner.name} />
    </div>
  );
}
