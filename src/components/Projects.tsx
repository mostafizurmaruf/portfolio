"use client";
import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Monitor, Smartphone } from 'lucide-react';
import { projects, type Project } from '@/data/projects';
import { SectionHeading } from '@/components/SectionHeading';

type Filter = 'all' | 'desktop' | 'mobile';

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'desktop', label: 'Web Apps' },
  { id: 'mobile', label: 'Mobile Apps' },
];

export function Projects() {
  const [filter, setFilter] = useState<Filter>('all');

  const filtered =
    filter === 'all' ? projects : projects.filter((p) => p.device === filter);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      {/* Subtle ambient accents */}
      <div className="pointer-events-none absolute -right-32 top-1/4 -z-10 h-96 w-96 rounded-full bg-violet-100/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-1/4 -z-10 h-80 w-80 rounded-full bg-violet-50/50 blur-3xl" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title="Projects I'm proud to ship"
            description="A curated selection of web platforms, mobile apps, and real-time systems engineered from concept to production."
            align="left"
          />

          {/* Minimal filter tabs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="inline-flex shrink-0 items-center gap-1 rounded-2xl border border-slate-200/80 bg-white/80 p-1.5 shadow-soft backdrop-blur"
            role="tablist"
            aria-label="Filter projects by platform"
          >
            {filters.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                    active ? 'text-violet-700' : 'text-ink-500 hover:text-ink-900'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-violet-100/80"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Minimal 2-column editorial grid */}
        <motion.div
          layout
          className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isMobile = project.device === 'mobile';
  const visibleTech = project.tech.slice(0, 4);
  const extraCount = project.tech.length - visibleTech.length;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1] as const,
      }}
      className="group"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-3 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:border-violet-300 hover:shadow-card-hover"
      >
        {/* Visual container */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-100">
          <img
            src={project.cover}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/55 via-ink-900/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-90" />

          {/* Top badges */}
          <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink-900 shadow-sm backdrop-blur-md">
              {isMobile ? (
                <Smartphone className="h-3.5 w-3.5 text-violet-600" />
              ) : (
                <Monitor className="h-3.5 w-3.5 text-violet-600" />
              )}
              {project.category}
            </span>
            <span className="rounded-full bg-ink-900/60 px-2.5 py-1 font-mono text-xs font-medium text-white backdrop-blur-md">
              {project.year}
            </span>
          </div>

          {/* Bottom-right hover CTA */}
          <div className="absolute bottom-4 right-4 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-violet-700 shadow-lg">
              Case Study
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>

          {/* Bottom-left key metric */}
          {project.metrics[0] && (
            <div className="absolute bottom-4 left-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {project.metrics[0].label}:{' '}
                <strong className="font-semibold">{project.metrics[0].value}</strong>
              </span>
            </div>
          )}
        </div>

        {/* Card body */}
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-semibold text-violet-500">
                  0{index + 1}
                </span>
                <h3 className="font-display text-2xl font-bold tracking-tight text-ink-900 transition-colors group-hover:text-violet-700">
                  {project.title}
                </h3>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 text-ink-500 transition-all duration-300 group-hover:border-violet-300 group-hover:bg-violet-600 group-hover:text-white">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>

            <p className="mt-2 text-[15px] leading-relaxed text-ink-700">
              {project.tagline}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-4">
            {visibleTech.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-slate-200/80 bg-slate-50/80 px-2.5 py-1 text-xs font-medium text-ink-700 transition-colors group-hover:border-violet-200 group-hover:bg-violet-50/70 group-hover:text-violet-700"
              >
                {t}
              </span>
            ))}
            {extraCount > 0 && (
              <span className="rounded-lg px-2 py-1 text-xs font-medium text-ink-400">
                +{extraCount}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
