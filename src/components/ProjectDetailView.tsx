"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  GitBranch,
  Layers,
  Monitor,
  Smartphone,
  Sparkles,
  User,
  Wrench,
} from 'lucide-react';
import type { Project } from '@/data/projects';

interface Props {
  project: Project;
  prevProject: Project;
  nextProject: Project;
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function ProjectDetailView({ project, prevProject, nextProject }: Props) {
  const isMobile = project.device === 'mobile';

  return (
    <main className="relative pt-28 pb-16 sm:pt-36">
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* Back link */}
        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-ink-700 shadow-soft backdrop-blur transition-all hover:border-violet-300 hover:text-violet-700"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            Back to projects
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.08}
          className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-3.5 py-1 text-xs font-semibold text-violet-700">
                {isMobile ? (
                  <Smartphone className="h-3.5 w-3.5" />
                ) : (
                  <Monitor className="h-3.5 w-3.5" />
                )}
                {project.category}
              </span>
              <span className="font-mono text-xs font-medium text-ink-400">
                {project.year} · {project.duration}
              </span>
            </div>

            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-700 sm:text-xl">
              {project.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-violet-600 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-glow-violet transition-transform hover:scale-[1.03] active:scale-95"
            >
              Live Demo
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-ink-700 shadow-soft transition-all hover:border-violet-300 hover:text-violet-700"
            >
              <GitBranch className="h-4 w-4" />
              Source Code
            </a>
          </div>
        </motion.div>

        {/* Hero visual */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] as const }}
          className="relative mt-10"
        >
          <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-violet-200/50 via-violet-100/20 to-transparent blur-2xl" />
          <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-100 shadow-card-hover">
            <div className="aspect-[16/9] w-full overflow-hidden sm:aspect-[21/10]">
              <img
                src={project.cover}
                alt={project.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* Impact metrics */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.24}
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-soft backdrop-blur"
            >
              <div className="font-display text-2xl font-bold text-violet-700 sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-medium text-ink-500">
                {metric.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Metadata strip */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          custom={0.05}
          className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 sm:grid-cols-4 sm:p-5"
        >
          {[
            { icon: User, label: 'Role', value: project.role },
            { icon: Clock, label: 'Timeline', value: project.duration },
            {
              icon: isMobile ? Smartphone : Monitor,
              label: 'Platform',
              value: isMobile ? 'Mobile App' : 'Web Platform',
            },
            { icon: Layers, label: 'Year', value: project.year },
          ].map((meta) => {
            const Icon = meta.icon;
            return (
              <div key={meta.label} className="px-1">
                <div className="flex items-center gap-1.5 text-xs font-medium text-ink-500">
                  <Icon className="h-3.5 w-3.5 text-violet-500" />
                  {meta.label}
                </div>
                <div className="mt-1 text-sm font-semibold text-ink-900">
                  {meta.value}
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Main case study content */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-12 lg:col-span-8">
            {/* Overview */}
            <motion.section
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
            >
              <h2 className="font-display text-2xl font-bold text-ink-900">
                Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-700">
                {project.description}
              </p>
            </motion.section>

            {/* Challenge & Outcome */}
            <motion.section
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2"
            >
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-ink-700">
                  The Challenge
                </span>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">
                  {project.challenge}
                </p>
              </div>
              <div className="rounded-2xl border border-violet-200/80 bg-violet-50/50 p-6 shadow-soft">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
                  <Sparkles className="h-3 w-3" />
                  The Outcome
                </span>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">
                  {project.outcome}
                </p>
              </div>
            </motion.section>

            {/* Core Features */}
            <motion.section
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
            >
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-ink-900">
                <Check className="h-5 w-5 text-violet-600" />
                Core Features
              </h2>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 text-sm leading-relaxed text-ink-700 shadow-soft"
                  >
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700">
                      <Check className="h-3 w-3" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.section>

            {/* Architecture */}
            <motion.section
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
            >
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-ink-900">
                <Wrench className="h-5 w-5 text-violet-600" />
                System Architecture
              </h2>
              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-6">
                <p className="text-[15px] leading-relaxed text-ink-700">
                  {project.architecture}
                </p>
              </div>
            </motion.section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="sticky top-28 space-y-6"
            >
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft">
                <h3 className="font-display text-base font-semibold text-ink-900">
                  Tech Stack
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200/80 bg-violet-50/70 px-3 py-1.5 text-sm font-medium text-violet-700"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-white p-6 shadow-soft">
                <h3 className="font-display text-base font-semibold text-ink-900">
                  Have a similar project?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700">
                  I&apos;m available for freelance builds and full-stack product engineering.
                </p>
                <Link
                  href="/#contact"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-violet-600 to-violet-500 px-4 py-3 text-sm font-semibold text-white shadow-glow-violet transition-transform hover:scale-[1.02] active:scale-95"
                >
                  Start a conversation
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </aside>
        </div>

        {/* Next / Previous Project */}
        <motion.nav
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
          aria-label="More projects"
          className="mt-20 grid grid-cols-1 gap-4 border-t border-slate-200 pt-10 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-card-hover"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-400">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
              Previous Project
            </span>
            <span className="mt-2 font-display text-xl font-bold text-ink-900 transition-colors group-hover:text-violet-700">
              {prevProject.title}
            </span>
            <span className="mt-1 text-sm text-ink-500">
              {prevProject.category}
            </span>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex flex-col items-end justify-between rounded-2xl border border-slate-200/80 bg-white p-6 text-right shadow-soft transition-all hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-card-hover"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-400">
              Next Project
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="mt-2 font-display text-xl font-bold text-ink-900 transition-colors group-hover:text-violet-700">
              {nextProject.title}
            </span>
            <span className="mt-1 text-sm text-ink-500">
              {nextProject.category}
            </span>
          </Link>
        </motion.nav>
      </div>
    </main>
  );
}
