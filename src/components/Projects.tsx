"use client";
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Monitor, Smartphone } from 'lucide-react';
import { projects, type Project } from '@/data/projects';
import { SectionHeading } from '@/components/SectionHeading';
import { ProjectModal } from '@/components/ProjectModal';

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = (dir: number) => {
    setPaused(true);
    setIndex((i) => (i + dir + projects.length) % projects.length);
  };

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % projects.length);
    }, 6000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section id="projects" className="relative">
      {/* Intro panel */}
      <div className="flex flex-col items-center justify-center px-5 py-24 sm:px-8">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects I'm proud to ship"
          description="A full-screen carousel showcase. It auto-advances — hover any slide to pause, use the arrows or dots to navigate, then hit GO for the full breakdown."
        />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-sm font-medium text-violet-700"
        >
          <Pause className="h-4 w-4" />
          Hover to pause auto-scroll
        </motion.div>
      </div>

      {/* Full-screen carousel */}
      <div className="relative flex items-center overflow-hidden px-5 py-14 sm:px-8 lg:py-20">
        {/* Ambient accents */}
        <div className="pointer-events-none absolute -right-32 top-1/4 -z-10 h-96 w-96 rounded-full bg-violet-100/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 bottom-1/4 -z-10 h-80 w-80 rounded-full bg-violet-50/50 blur-3xl" />

        <div
          className="relative mx-auto w-full max-w-6xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Slide stage */}
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <ProjectSlide
                key={projects[index].slug}
                project={projects[index]}
                index={index}
                total={projects.length}
                onOpen={() => setSelected(projects[index])}
              />
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-between sm:mt-8">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {projects.map((p, i) => (
                <button
                  key={p.slug}
                  onClick={() => {
                    setPaused(true);
                    setIndex(i);
                  }}
                  aria-label={`Go to project ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index
                      ? 'w-8 bg-violet-600'
                      : 'w-2 bg-slate-300 hover:bg-violet-300'
                  }`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => go(-1)}
                aria-label="Previous project"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-ink-700 shadow-soft transition-all hover:border-violet-400 hover:text-violet-700 hover:shadow-glow-violet active:scale-95"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next project"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-violet-500 text-white shadow-glow-violet transition-transform hover:scale-105 active:scale-95"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function ProjectSlide({
  project,
  index,
  total,
  onOpen,
}: {
  project: Project;
  index: number;
  total: number;
  onOpen: () => void;
}) {
  const isMobile = project.device === 'mobile';
  const [previewBlurred, setPreviewBlurred] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -80 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
      className="group flex flex-col gap-5 lg:gap-7"
    >
      {/* Full container image — always visible */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-soft transition-all duration-500 group-hover:border-violet-300 group-hover:shadow-card-hover sm:aspect-[2/1] lg:aspect-[2.4/1]">
        <img
          src={project.cover}
          alt={project.title}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ${
            previewBlurred ? 'scale-100 blur-md' : 'scale-105'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/40 via-transparent to-transparent" />

        {/* GO button — appears on hover, blurs the image on hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <GoButton onClick={onOpen} onHoverChange={setPreviewBlurred} />
        </div>
      </div>

      {/* Content below image */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-ink-500">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
              {isMobile ? (
                <Smartphone className="h-3.5 w-3.5" />
              ) : (
                <Monitor className="h-3.5 w-3.5" />
              )}
              {project.category}
            </span>
            <span>{project.year}</span>
            <span className="text-ink-300">/</span>
            <span className="text-xs font-semibold text-ink-400">
              0{index + 1} / 0{total}
            </span>
          </div>

          <h3 className="mt-3 font-display text-3xl font-bold leading-[1.05] tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
            {project.title}
          </h3>
          <p className="mt-2.5 max-w-md text-base leading-relaxed text-ink-700">
            {project.tagline}
          </p>
        </div>

        <button
          onClick={onOpen}
          className="group/btn inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-violet-200 bg-white px-5 py-3 text-sm font-semibold text-violet-700 shadow-soft transition-all hover:border-violet-500 hover:shadow-glow-violet sm:self-auto"
        >
          View details
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </button>
      </div>
    </motion.div>
  );
}

function GoButton({
  onClick,
  onHoverChange,
}: {
  onClick: () => void;
  onHoverChange: (hovering: boolean) => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
      className="group/go relative flex h-24 w-24 items-center justify-center rounded-full sm:h-28 sm:w-28"
      aria-label="Open project details"
    >
      {/* Rotating conic-gradient ring */}
      <motion.span
        className="absolute inset-0 rounded-full"
        style={{
          background:
            'conic-gradient(from 0deg, #7C3AED, #C4B5FD, #8B5CF6, #7C3AED)',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
      />
      {/* Pulsing outer glow */}
      <motion.span
        className="absolute -inset-3 rounded-full bg-violet-500/30 blur-xl"
        animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Inner solid disc */}
      <span className="relative z-10 flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-white shadow-glow-violet sm:h-20 sm:w-20">
        <span className="flex flex-col items-center leading-none">
          <span className="font-display text-2xl font-extrabold tracking-tight text-violet-700">
            GO
          </span>
          <span className="mt-0.5 text-[8px] font-semibold uppercase tracking-widest text-ink-400">
            View
          </span>
        </span>
      </span>
      {/* Arrow that nudges */}
      <motion.span
        className="absolute -right-1 -top-1 z-20 flex h-6 w-6 items-center justify-center rounded-full bg-violet-600 text-white shadow-lg sm:h-7 sm:w-7"
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
      </motion.span>
    </motion.button>
  );
}
