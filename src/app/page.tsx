import { AmbientBackground } from '@/components/AmbientBackground';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { ToolsMarquee } from '@/components/ToolsMarquee';
import { Experience } from '@/components/Experience';
import { About } from '@/components/About';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white">
      <AmbientBackground />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <ToolsMarquee />
        <Experience />
        <About />
      </main>
      <Footer />
    </div>
  );
}