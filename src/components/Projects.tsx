"use client";
import Link from 'next/link';
import * as motion from 'framer-motion/m';
import { SiteImage } from './SiteImage';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import type { Project } from '@/lib/types';

const marqueeItems = [
  'UI/UX Craft',
  'Full-Stack Systems',
  'Mobile Apps',
  'SaaS Dashboards',
  'Design Systems',
  'Scalable APIs',
];

export function Projects({ projects, total }: { projects: Project[]; total: number }) {
  return (
    <section
      id="projects"
      className="always-dark relative overflow-hidden border-y border-white/10 bg-[#09090E] py-20 text-white sm:py-28"
    >
      {/* Ambient dark-mode violet glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-20 h-[34rem] w-[34rem] rounded-full bg-violet-600/20 blur-[80px] md:blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 bottom-20 h-[30rem] w-[30rem] rounded-full bg-indigo-600/15 blur-[80px] md:blur-[140px]"
      />

      {/* Top bold typographic design marquee */}
      <div className="mb-14 border-b border-white/10 pb-8 mask-fade-x overflow-hidden sm:mb-16">
        <div className="flex w-max animate-marquee items-center gap-8 hover:[animation-play-state:paused]">
          {[...marqueeItems, ...marqueeItems].map((label, i) => (
            <div key={`${label}-${i}`} className="flex items-center gap-8">
              <span className="font-display text-2xl font-bold uppercase tracking-wider text-white/85 sm:text-4xl">
                {label}
              </span>
              <Sparkles className="h-5 w-5 text-violet-400" />
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-10">
        {/* Header & action */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
              className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] lg:leading-[1.05]"
            >
              What I&apos;ve built
            </motion.h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Primary pill button with animated double-arrow swap */}
            {total > projects.length && (
            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 rounded-full bg-white py-2.5 pl-5 pr-2.5 text-sm font-semibold text-ink-900 shadow-lg transition-colors hover:bg-violet-100"
            >
              <span>Check more projects</span>
              <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-ink-900 text-white">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-6 group-hover:translate-x-6" />
                <ArrowUpRight className="absolute h-4 w-4 -translate-x-6 translate-y-6 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
              </span>
            </Link>
            )}
          </div>
        </div>

        {/* 2-column dark showcase grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:mt-14 lg:gap-x-8 lg:gap-y-14">
          {projects.map((project, i) => (
            <WorkCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function WorkCard({ project, index }: { project: Project; index: number }) {
  const platformTag = project.device === 'mobile' ? 'MOBILE APP' : 'WEBSITE';
  const categoryTag = project.category.toUpperCase();

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1] as const,
      }}
      className="group"
    >
      <Link href={`/projects/${project.slug}`} className="block">
        {/* Project cover image */}
        {/* 16:10 matches generated covers; other ratios (e.g. phone shots) are shown whole over a blurred copy. */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#12121A] transition-colors duration-300 group-hover:border-violet-500/40">
          <SiteImage
            src={project.cover}
            alt=""
            aria-hidden
            width={64}
            height={40}
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl"
          />
          <SiteImage
            src={project.cover}
            alt={project.title}
            fill
            sizes="(min-width: 1440px) 670px, (min-width: 768px) 46vw, 92vw"
            className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090E]/60 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-85" />
        </div>

        {/* Category pill tags */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-violet-300 transition-colors group-hover:border-violet-400/50 group-hover:bg-violet-500/15">
            {platformTag}
          </span>
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300 transition-colors group-hover:border-violet-400/40">
            {categoryTag}
          </span>
          <span className="ml-auto font-mono text-xs font-medium text-slate-400">
            {project.year}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-3.5 font-display text-xl font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-violet-300 sm:text-2xl xl:text-[1.65rem]">
          {project.title} — {project.tagline}
        </h3>
      </Link>
    </motion.article>
  );
}
