import { AmbientBackground } from '@/components/AmbientBackground';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { ToolsMarquee } from '@/components/ToolsMarquee';
import { Experience } from '@/components/Experience';
import { About } from '@/components/About';
import { Footer } from '@/components/Footer';
import { getAbout, getContact, getExperiences, getProjects } from '@/lib/data';
import { newShuffleSeed, shuffleProjects } from '@/lib/shuffle';
import { owner, siteDescription, siteUrl } from '@/data/site';
import { JsonLd } from '@/lib/json-ld';

// Content is edited from /settings, so render from the database on each request.
export const dynamic = 'force-dynamic';

// The home page shows a few projects, picked at random on each visit; the rest live on /projects.
const HOME_PROJECT_COUNT = 4;

export default async function Home() {
  const [projects, experiences, about, contact] = await Promise.all([
    getProjects(),
    getExperiences(),
    getAbout(),
    getContact(),
  ]);

  const personLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: owner.name,
    jobTitle: owner.role,
    description: siteDescription,
    url: siteUrl,
    image: about.avatarUrl ? new URL(about.avatarUrl, siteUrl).toString() : undefined,
    email: contact.email ? `mailto:${contact.email}` : undefined,
    address: contact.location ? { '@type': 'PostalAddress', addressLocality: contact.location } : undefined,
    sameAs: contact.socials.map((s) => s.href).filter((href) => /^https?:\/\//.test(href)),
  };

  return (
    <div className="auto-dark relative min-h-screen overflow-x-hidden bg-page">
      <JsonLd data={personLd} />
      <AmbientBackground />
      <Navbar />
      <main>
        <Hero />
        <Projects projects={shuffleProjects(projects, newShuffleSeed()).slice(0, HOME_PROJECT_COUNT)} total={projects.length} />
        <ToolsMarquee />
        <Experience experiences={experiences} />
        <About about={about} name={owner.name} role={owner.role} />
      </main>
      <Footer contact={contact} name={owner.name} />
    </div>
  );
}
